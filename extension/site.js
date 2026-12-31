/** On conversapdf.com: puts the chat in the file field, as if it had been chosen by hand. */
(async () => {
  if (location.hash !== '#extension') return;
  history.replaceState(null, '', location.pathname + location.search);
  const msg = chrome.i18n.getMessage;
  const until = async (find, ms) => {
    for (const end = Date.now() + ms; Date.now() < end; await new Promise((r) => setTimeout(r, 100))) {
      const found = find();
      if (found) return found;
    }
    return null;
  };
  const send = async (message) => {
    const answer = await chrome.runtime.sendMessage(message);
    if (!answer?.ok) throw new Error(answer?.error);
    return answer;
  };

  const { report } = await send({ type: 'report' });
  if (!report) return;
  const parts = [];
  for (let index = 0; index < report.chunks; index++) {
    const { data } = await send({ type: 'part', index });
    parts.push(Uint8Array.from(atob(data), (c) => c.charCodeAt(0)));
  }
  const file = new File(parts, report.name, { type: 'application/zip' });
  if (file.size !== report.size) throw new Error('incomplete file');

  const input = await until(() => document.querySelector('input[data-cpdf-ready]'), 30000);
  const lang = document.documentElement.lang || undefined;
  const day = (t) => new Intl.DateTimeFormat(lang, { dateStyle: 'medium' }).format(t * 1000);
  const count = (n) => n.toLocaleString(lang);

  const box = document.createElement('div');
  box.setAttribute('role', 'status');
  box.style.cssText = 'max-width:42rem;margin:0 auto 16px;padding:14px 16px;border:2px solid #161614;background:#f2ede0;color:#161614;font-size:15px;line-height:1.45;text-align:start';
  const line = (text, bold) => {
    const p = document.createElement('p');
    p.textContent = text;
    p.style.cssText = `margin:0 0 4px;${bold ? 'font-weight:700' : ''}`;
    box.append(p);
  };
  line(msg('gotMessages', [count(report.count), day(report.first), day(report.last)]), true);
  line(report.complete ? msg('isComplete') : msg('isPartial'));
  if (report.photosMissing) line(msg('photosMissing', [count(report.photosMissing), count(report.photos)]));
  if (!report.withPhotos && report.photos) line(msg('photosSkipped'));
  if (report.unsupported) line(msg('someUnsupported', count(report.unsupported)));
  if (!report.complete && report.note) line(`(${report.note})`);
  const save = document.createElement('a');
  save.textContent = msg('saveFile');
  save.download = report.name;
  save.href = URL.createObjectURL(file);
  save.style.cssText = 'display:inline-block;padding:8px 0;text-decoration:underline;font-weight:600';
  box.append(save);

  const tool = input?.closest('label')?.parentElement;
  if (!tool) {
    // The page changed: the file can still be saved and chosen by hand.
    line(msg('byHand'));
    document.body.prepend(box);
    return send({ type: 'drop' });
  }
  tool.before(box);
  const transfer = new DataTransfer();
  transfer.items.add(file);
  input.files = transfer.files;
  input.dispatchEvent(new Event('change', { bubbles: true }));
  await send({ type: 'drop' });
  box.scrollIntoView({ block: 'start', behavior: 'smooth' });

  // "Which one is you?" is already known.
  const select = await until(() => [...document.querySelectorAll('select')].find((s) => [...s.options].some((o) => o.value === report.me)), 60000);
  if (select && !select.value) {
    select.value = report.me;
    select.dispatchEvent(new Event('change', { bubbles: true }));
  }
})().catch((e) => console.error('[ConversaPDF]', e));
