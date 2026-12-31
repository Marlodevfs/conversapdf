/**
 * Passes the file from the WhatsApp tab to the conversapdf.com tab. It waits in the
 * extension's own storage on this computer, and is erased as soon as the site has read it.
 */
const SITE = 'https://conversapdf.com';
const SITE_LANGUAGES = ['fr', 'en', 'es', 'pt', 'it', 'de', 'ja', 'ko', 'th', 'ar', 'id', 'tr'];

const database = () =>
  new Promise((resolve, reject) => {
    const open = indexedDB.open('handoff', 1);
    open.onupgradeneeded = () => open.result.createObjectStore('parts');
    open.onsuccess = () => resolve(open.result);
    open.onerror = () => reject(open.error);
  });
async function store(mode, action) {
  const db = await database();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction('parts', mode);
      const request = action(tx.objectStore('parts'));
      tx.oncomplete = () => resolve(request.result);
      tx.onerror = tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}
const drop = () => store('readwrite', (s) => s.clear());

function siteLanguage() {
  const ui = chrome.i18n.getUILanguage().toLowerCase();
  if (/^zh-(tw|hk|mo|hant)/.test(ui)) return 'zh-tw';
  const short = ui.split('-')[0];
  return SITE_LANGUAGES.includes(short) ? short : 'en';
}

const fromWhatsApp = {
  begin: drop,
  drop,
  chunk: ({ index, data }) => store('readwrite', (s) => s.put(data, index)),
  async open({ report }) {
    await store('readwrite', (s) => s.put(report, 'report'));
    await chrome.tabs.create({ url: `${SITE}/${siteLanguage()}#extension` });
  },
};
const fromSite = {
  report: async () => ({ report: await store('readonly', (s) => s.get('report')) }),
  part: async ({ index }) => ({ data: await store('readonly', (s) => s.get(index)) }),
  drop,
};

chrome.runtime.onMessage.addListener((message, sender, reply) => {
  const origin = sender.url ? new URL(sender.url).origin : '';
  const actions = origin === SITE ? fromSite : origin === 'https://web.whatsapp.com' ? fromWhatsApp : {};
  if (sender.id !== chrome.runtime.id || !Object.hasOwn(actions, message.type)) return;
  actions[message.type](message).then(
    (result) => reply({ ok: true, ...result }),
    (e) => reply({ ok: false, error: String(e?.message || e) })
  );
  return true;
});
// A file nobody opened does not stay on the computer.
chrome.runtime.onStartup.addListener(() => drop().catch(() => {}));
