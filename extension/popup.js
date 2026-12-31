const msg = chrome.i18n.getMessage;
const $ = (id) => document.getElementById(id);
document.documentElement.lang = chrome.i18n.getUILanguage();
document.documentElement.dir = msg('@@bidi_dir');
for (const el of document.querySelectorAll('[data-i18n]')) el.textContent = msg(el.dataset.i18n);

const number = (n) => (n || 0).toLocaleString();
let tab;

function show({ title, text, button, onClick, quiet, photos = false, progress, second, onSecond }) {
  $('title').textContent = title;
  $('text').textContent = text || '';
  $('photos').hidden = !photos;
  $('bar').hidden = progress === undefined;
  if (progress === null) $('bar').removeAttribute('value');
  else if (progress !== undefined) $('bar').value = progress;
  $('main').hidden = !button;
  $('main').textContent = button || '';
  $('main').className = quiet ? 'quiet' : '';
  $('main').onclick = onClick;
  $('second').hidden = !second;
  $('second').textContent = second || '';
  $('second').onclick = onSecond;
}

const tell = (message) => chrome.tabs.sendMessage(tab.id, message);

async function refresh() {
  let status;
  try {
    status = await tell({ type: 'status' });
  } catch {
    // WhatsApp Web was already open when the extension was added.
    return show({ title: msg('reloadTitle'), text: msg('reloadText'), button: msg('reloadButton'), onClick: () => chrome.tabs.reload(tab.id).then(() => window.close()) });
  }
  const { page, job } = status;
  const cancel = { button: msg('cancel'), quiet: true, onClick: () => tell({ type: 'cancel' }) };
  if (job.phase === 'history') {
    const since = job.oldest ? new Date(job.oldest * 1000).toLocaleDateString() : '…';
    return show({ title: msg('readingTitle'), text: msg('readingText', [number(job.loaded), since]), progress: null, ...cancel });
  }
  if (job.phase === 'photos') return show({ title: msg('photosTitle'), text: msg('photosText', [number(job.photosDone), number(job.photosTotal)]), progress: job.photosDone / job.photosTotal, ...cancel });
  if (job.phase === 'packing') return show({ title: msg('packingTitle'), text: '', progress: null });
  if (!page.store) return show({ title: msg('notReadyTitle'), text: msg('notReadyText') });
  if (!page.open) return show({ title: msg('noChatTitle'), text: msg('noChatText') });
  const start = (target) => async () => {
    await tell({ type: 'start', withPhotos: $('withPhotos').checked, target });
    refresh();
  };
  let text = msg('readyText');
  if (job.phase === 'error') text = msg('errorText', job.error);
  if (job.phase === 'saved') text = `${msg('savedText', number(job.report.count))} ${msg(job.report.complete ? 'isComplete' : 'isPartial')}`;
  show({ title: page.title, text, photos: true, button: msg('start'), onClick: start('pdf'), second: msg('startFile'), onSecond: start('file') });
}

/** Chrome Web Store rule: say what is read, and get a yes, before reading anything. */
function agree() {
  return new Promise((resolve) => {
    if (localStorage.getItem('agreed') === '1') return resolve();
    show({
      title: msg('agreeTitle'),
      text: msg('agreeText'),
      button: msg('agreeButton'),
      onClick: () => {
        localStorage.setItem('agreed', '1');
        resolve();
      },
    });
  });
}

(async () => {
  await agree();
  [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.url?.startsWith('https://web.whatsapp.com/'))
    return show({ title: msg('openTitle'), text: msg('openText'), button: msg('openButton'), onClick: () => chrome.tabs.create({ url: 'https://web.whatsapp.com/' }) });
  await refresh();
  setInterval(refresh, 700);
})();
