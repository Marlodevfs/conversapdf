/** Collects the open chat, packs it like a WhatsApp export and hands it to the background worker. */
(() => {
  const msg = chrome.i18n.getMessage;
  const MAX_BYTES = 400 * 1024 * 1024;
  const TIME_LIMIT = 20 * 60 * 1000;
  const CHUNK = 3 * 1024 * 1024;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  /** What the popup shows. It can be closed and opened again during the export. */
  let job = { phase: 'idle' };
  let cancelled = false;

  const waiting = new Map();
  let seq = 0;
  window.addEventListener('message', (event) => {
    const answer = event.data;
    if (event.source !== window || answer?.cpdf !== 'answer') return;
    const entry = waiting.get(answer.id);
    if (!entry) return;
    waiting.delete(answer.id);
    clearTimeout(entry.timer);
    if (answer.error) entry.reject(new Error(answer.error));
    else entry.resolve(answer.result);
  });
  const ask = (type, arg, ms = 10000) =>
    new Promise((resolve, reject) => {
      const id = `${Date.now()}-${++seq}`;
      const timer = setTimeout(() => {
        waiting.delete(id);
        reject(new Error(`${type}: no answer`));
      }, ms);
      waiting.set(id, { resolve, reject, timer });
      window.postMessage({ cpdf: 'ask', type, arg, id }, location.origin);
    });

  const stopIfCancelled = () => {
    if (cancelled) throw Object.assign(new Error('cancelled'), { cancelled: true });
  };

  /** Goes back to the first message. Says whether WhatsApp confirmed there is nothing before. */
  async function loadHistory(state) {
    const end = Date.now() + TIME_LIMIT;
    let empty = 0;
    let note = '';
    while (!state.atStart && empty < 5 && Date.now() < end) {
      stopIfCancelled();
      const before = state.loaded;
      state = await ask('loadEarlier', null, 240000);
      note = state.note || note;
      job = { ...job, loaded: state.loaded, oldest: state.oldest };
      if (state.loaded > before) empty = 0;
      else if (!state.atStart) await sleep(1000 * ++empty);
    }
    return { complete: state.atStart, note };
  }

  async function fetchPhotos(photos) {
    const files = {};
    let bytes = 0;
    let done = 0;
    let missing = 0;
    const queue = [...photos];
    const worker = async () => {
      for (let photo = queue.shift(); photo; photo = queue.shift()) {
        stopIfCancelled();
        if (bytes > MAX_BYTES) missing++;
        else {
          try {
            const { buffer } = await ask('media', photo.id, 60000);
            files[photo.name] = new Uint8Array(buffer);
            bytes += buffer.byteLength;
          } catch {
            missing++;
          }
        }
        job = { ...job, photosDone: ++done };
      }
    };
    await Promise.all([worker(), worker(), worker()]);
    return { files, missing };
  }

  const base64 = (blob) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result.slice(reader.result.indexOf(',') + 1));
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });

  function save(blob, name) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  }

  async function send(message) {
    const answer = await chrome.runtime.sendMessage(message);
    if (!answer?.ok) throw new Error(answer?.error || 'background worker');
    return answer;
  }

  async function run({ withPhotos, target }) {
    cancelled = false;
    job = { phase: 'history' };
    try {
      const chat = await ask('start');
      job = { ...job, title: chat.title, loaded: chat.loaded, oldest: chat.oldest };
      const history = await loadHistory(chat);
      stopIfCancelled();
      const raw = await ask('messages', null, 120000);
      const labels = Object.fromEntries(['me', 'call', 'videoCall', 'contact', 'location', 'poll', 'unsupported'].map((k) => [k, msg(`text_${k}`)]));
      const out = globalThis.cpdfExport.buildExport(raw, { me: chat.me, labels });
      if (!out.count) throw new Error(msg('errorEmpty'));

      let photos = { files: {}, missing: 0 };
      if (withPhotos && out.photos.length) {
        job = { ...job, phase: 'photos', photosTotal: out.photos.length, photosDone: 0 };
        photos = await fetchPhotos(out.photos);
      }
      stopIfCancelled();
      job = { ...job, phase: 'packing' };
      const safe = chat.title.replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80) || 'WhatsApp';
      // Always in the same order: the same chat gives the same file.
      const files = Object.keys(photos.files).sort().map((name) => [name, photos.files[name]]);
      const zip = globalThis.cpdfZip.makeZip([[`WhatsApp Chat with ${safe}.txt`, new TextEncoder().encode(out.text)], ...files]);
      const chunks = Math.ceil(zip.size / CHUNK);
      const report = {
        name: `WhatsApp Chat with ${safe}.zip`,
        chunks, size: zip.size, me: out.me, count: out.count, first: out.first, last: out.last,
        complete: history.complete, note: history.note, unsupported: out.unsupported,
        photos: out.photos.length, photosMissing: withPhotos ? photos.missing : 0, withPhotos,
      };
      if (target === 'file') {
        save(zip, report.name);
        job = { phase: 'saved', report };
        return;
      }
      await send({ type: 'begin' });
      for (let i = 0; i < chunks; i++) {
        stopIfCancelled();
        await send({ type: 'chunk', index: i, data: await base64(zip.slice(i * CHUNK, (i + 1) * CHUNK)) });
      }
      await send({ type: 'open', report });
      job = { phase: 'idle' };
    } catch (e) {
      job = e.cancelled ? { phase: 'idle' } : { phase: 'error', error: String(e?.message || e) };
      chrome.runtime.sendMessage({ type: 'drop' }).catch(() => {});
    }
  }

  const busy = () => ['history', 'photos', 'packing'].includes(job.phase);
  chrome.runtime.onMessage.addListener((message, sender, reply) => {
    if (sender.id !== chrome.runtime.id) return;
    if (message.type === 'status') {
      ask('status', null, 4000).then(
        (page) => reply({ page, job }),
        () => reply({ page: { store: false }, job })
      );
      return true;
    }
    if (message.type === 'start' && !busy()) run(message);
    if (message.type === 'cancel') cancelled = true;
    reply({});
  });
})();
