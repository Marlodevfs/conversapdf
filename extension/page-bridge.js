/**
 * Runs in WhatsApp Web's own page. Reads the open chat from WhatsApp's message store:
 * nothing is sent, edited, deleted or marked as read.
 *
 * WhatsApp's module names are not public and can change: every lookup may miss, and a
 * miss is reported instead of giving a wrong chat. The lookups follow
 * whatsapp-chat-export (MIT, see THIRD-PARTY.txt).
 */
(() => {
  if (window.__cpdfBridge) return;
  window.__cpdfBridge = true;

  const MEDIA = new Set(['image', 'video', 'ptv', 'audio', 'ptt', 'document', 'sticker']);
  /** The chat being read: kept for the whole export, even if another one is opened meanwhile. */
  let chat = null;
  let loaderForm = null;

  const req = (name) => {
    try {
      return typeof window.require === 'function' ? window.require(name) : null;
    } catch {
      return null;
    }
  };
  const get = (model, key) => {
    if (!model) return undefined;
    try {
      return model[key] ?? model[`__x_${key}`] ?? model.attributes?.[key];
    } catch {
      return undefined;
    }
  };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const within = (promise, ms) => Promise.race([promise, sleep(ms).then(() => null)]);
  const listOf = (c) => {
    if (!c) return [];
    try {
      return typeof c.getModelsArray === 'function' ? c.getModelsArray() : c.models || c._models || [];
    } catch {
      return [];
    }
  };
  const collections = () => req('WAWebCollections') || {};
  const widOf = (wid) => (typeof wid === 'string' ? wid : wid?._serialized || '');

  function activeChat() {
    const Chat = collections().Chat || req('WAWebChatCollection')?.ChatCollection;
    if (!Chat) return null;
    try {
      const active = Chat.getActive?.();
      if (active) return active;
    } catch {}
    return listOf(Chat).find((c) => get(c, 'active')) || null;
  }

  function nameOf(wid) {
    if (!wid) return '';
    const Contact = collections().Contact || req('WAWebContactCollection')?.ContactCollection;
    let contact = null;
    try {
      contact = Contact?.get?.(wid) || null;
    } catch {}
    const name = get(contact, 'name') || get(contact, 'pushname') || get(contact, 'verifiedName') || get(contact, 'formattedName');
    if (name) return String(name);
    const serialized = widOf(wid);
    const user = serialized.split('@')[0].split(':')[0];
    if (!user) return '';
    // "@lid" ids are private numbers made by WhatsApp, not phone numbers.
    if (/@lid$/.test(serialized)) {
      const phone = widOf(get(contact, 'phoneNumber')).split('@')[0];
      return phone ? `+${phone}` : `Contact ${user.slice(-4)}`;
    }
    return `+${user}`;
  }

  const isGroup = (c) => get(c, 'isGroup') === true || /@g\.us$/.test(widOf(get(c, 'id')));
  const titleOf = (c) => String(get(c, 'formattedTitle') || get(c, 'name') || nameOf(get(c, 'id')) || '');

  function myName() {
    try {
      const me = collections().Contact?.getMeContact?.();
      const name = get(me, 'pushname') || get(req('WAWebConnModel')?.Conn, 'pushname');
      return name ? String(name) : '';
    } catch {
      return '';
    }
  }

  const messagesOf = (c) => listOf(get(c, 'msgs'));
  const idOf = (msg) => widOf(get(msg, 'id')) || String(get(msg, 'id')?.id || '');

  function state() {
    const load = get(get(chat, 'msgs'), 'msgLoadState');
    const times = messagesOf(chat).map((m) => Number(get(m, 't')) || 0).filter(Boolean);
    let oldest = 0;
    for (const t of times) if (!oldest || t < oldest) oldest = t;
    return { loaded: messagesOf(chat).length, oldest, atStart: Boolean(get(load, 'noEarlierMsgs')), loading: Boolean(get(load, 'isLoadingEarlierMsgs')) };
  }

  function serialize(msg) {
    const type = String(get(msg, 'type') || '');
    const id = get(msg, 'id') || {};
    const fromMe = Boolean(id.fromMe);
    const author = fromMe ? null : get(msg, 'author') || get(msg, 'from');
    const group = isGroup(chat);
    let body = type === 'chat' ? String(get(msg, 'body') || '') : '';
    for (const wid of get(msg, 'mentionedJidList') || []) {
      const user = widOf(wid).split('@')[0];
      if (user) body = body.replaceAll(`@${user}`, `@${nameOf(wid)}`);
    }
    return {
      id: idOf(msg),
      t: Number(get(msg, 't')) || 0,
      type,
      fromMe,
      authorId: fromMe ? 'me' : group ? widOf(author) : 'them',
      author: fromMe ? '' : group ? nameOf(author) : titleOf(chat),
      // On media messages the body holds a thumbnail, never text.
      body,
      caption: MEDIA.has(type) ? String(get(msg, 'caption') || '') : '',
      filename: String(get(msg, 'filename') || ''),
      mimetype: String(get(msg, 'mimetype') || ''),
      viewOnce: Boolean(get(msg, 'isViewOnce')),
      videoCall: Boolean(get(msg, 'isVideoCall')),
      contact: type === 'vcard' ? (/(?:^|\n)FN[^:]*:(.*)/.exec(String(get(msg, 'body') || ''))?.[1] || '').trim() : '',
      lat: get(msg, 'lat'),
      lng: get(msg, 'lng'),
      poll: type === 'poll_creation' ? [get(msg, 'pollName'), ...(get(msg, 'pollOptions') || []).map((o) => `• ${o?.name || ''}`)].join('\n') : '',
    };
  }

  /** Asks WhatsApp for the previous page of messages, as scrolling up does. */
  async function loadEarlier() {
    const loader = req('WAWebChatLoadMessages')?.loadEarlierMsgs;
    if (typeof loader !== 'function') return { ...state(), note: 'no loader' };
    const forms = { chat: [chat], both: [chat, get(chat, 'msgs')], msgs: [get(chat, 'msgs')], object: [{ chat }] };
    const before = messagesOf(chat).length;
    let note = '';
    for (const form of loaderForm ? [loaderForm] : Object.keys(forms)) {
      try {
        await within(Promise.resolve(loader(...forms[form])), 45000);
        for (let i = 0; i < 100 && state().loading; i++) await sleep(100);
      } catch (e) {
        note += `${form}: ${String(e?.message || e).slice(0, 60)}; `;
        continue;
      }
      if (messagesOf(chat).length > before || state().atStart) {
        loaderForm = form;
        break;
      }
    }
    return { ...state(), note };
  }

  /** Whatever WhatsApp hands back (a Blob, bytes, its own wrapper) as a Blob. */
  async function toBlob(value, depth = 0) {
    if (value == null || depth > 3) return null;
    try {
      if (typeof value.then === 'function') return toBlob(await within(value, 5000), depth + 1);
      if (typeof value.arrayBuffer === 'function' && typeof value.size === 'number') return value;
      if (value instanceof ArrayBuffer || ArrayBuffer.isView(value)) return new Blob([value]);
      if (typeof value !== 'object' || value.released === true) return null;
      for (const method of ['forceToBlob', 'getBlob']) {
        if (typeof value[method] === 'function') {
          const blob = await toBlob(value[method](), depth + 1);
          if (blob) return blob;
        }
      }
      for (const field of ['mediaBlob', '_blob', 'blob', 'data', 'buffer']) {
        const blob = await toBlob(typeof value[field] === 'function' ? null : value[field], depth + 1);
        if (blob) return blob;
      }
    } catch {}
    return null;
  }

  async function mediaBlob(msg) {
    const object = get(msg, 'mediaObject');
    const details = get(msg, 'mediaData');
    const known = (await toBlob(get(object, 'mediaBlob'))) || (await toBlob(get(details, 'mediaBlob')));
    if (known) return known;
    const hash = get(details, 'filehash') || get(msg, 'filehash');
    try {
      return hash ? await toBlob(req('WAWebMediaStore')?.LruMediaStore?.get?.(hash)) : null;
    } catch {
      return null;
    }
  }

  /** The photo of one message, fetched the way a click on it does. */
  async function media(id) {
    const msg = messagesOf(chat).find((m) => idOf(m) === id);
    if (!msg) throw new Error('message not loaded');
    let blob = await mediaBlob(msg);
    if (!blob) {
      let failed = false;
      const start = msg.forceDownloadMediaEvenIfExpensive
        ? () => msg.forceDownloadMediaEvenIfExpensive()
        : () => msg.downloadMedia({ downloadEvenIfExpensive: true, isUserInitiated: true });
      Promise.resolve().then(start).catch(() => (failed = true));
      const end = Date.now() + 25000;
      while (!blob && !failed && Date.now() < end) {
        await sleep(150);
        // WhatsApp frees the file soon after the download: take it as soon as it lands.
        blob = await mediaBlob(msg);
        if (/ERROR|FAIL/i.test(String(get(get(msg, 'mediaData'), 'mediaStage') || ''))) break;
      }
      blob = blob || (await mediaBlob(msg));
    }
    if (!blob) throw new Error('photo not available');
    return { buffer: await blob.arrayBuffer(), mimetype: blob.type || String(get(msg, 'mimetype') || '') };
  }

  const handlers = {
    status() {
      const open = activeChat();
      return { store: Boolean(req('WAWebCollections')), open: Boolean(open), title: open ? titleOf(open) : '', loaded: open ? messagesOf(open).length : 0 };
    },
    start() {
      chat = activeChat();
      if (!chat) throw new Error('no open chat');
      return { title: titleOf(chat), me: myName(), ...state() };
    },
    loadEarlier,
    messages: () =>
      messagesOf(chat).map((m) => {
        try {
          return serialize(m);
        } catch {
          return { id: '', t: Number(get(m, 't')) || 0, type: 'unreadable' };
        }
      }),
    media,
  };

  window.addEventListener('message', async (event) => {
    const ask = event.data;
    if (event.source !== window || ask?.cpdf !== 'ask' || !Object.hasOwn(handlers, ask.type)) return;
    try {
      const result = await handlers[ask.type](ask.arg);
      window.postMessage({ cpdf: 'answer', id: ask.id, result }, location.origin, result?.buffer ? [result.buffer] : []);
    } catch (e) {
      window.postMessage({ cpdf: 'answer', id: ask.id, error: String(e?.message || e).slice(0, 200) }, location.origin);
    }
  });
})();
