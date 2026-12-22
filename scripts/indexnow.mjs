/**
 * Tells Bing (and the other IndexNow engines: Yandex, Seznam, Naver...) that the
 * site's pages changed, so they recrawl them without waiting for their next visit.
 * Bing is the site's first source of visitors.
 *
 * Run by .github/workflows/indexnow.yml after each push to the production branch,
 * once Cloudflare Pages has had time to deploy. Sends the URLs of the live sitemap,
 * after checking that the live site serves the key file (IndexNow refuses the
 * request otherwise). The key is public by design: it only proves the site owns
 * the URLs it submits.
 *
 * Usage: node scripts/indexnow.mjs [--dry-run]
 */
const HOST = 'conversapdf.com';
const SITE = `https://${HOST}`;
const KEY = '4273bdd2728910982bdc793c7314b583';
const KEY_URL = `${SITE}/${KEY}.txt`;
const dryRun = process.argv.includes('--dry-run');

async function text(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'conversapdf-indexnow' } });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return res.text();
}

// The deploy can be slower than the workflow's wait: try the key file for a few more minutes.
for (let attempt = 1; ; attempt++) {
  const served = await text(KEY_URL).then((t) => t.trim()).catch(() => '');
  if (served === KEY) break;
  if (dryRun) {
    console.log('dry run: the live site does not serve the key file yet');
    break;
  }
  if (attempt === 6) throw new Error(`${KEY_URL} does not serve the key (deploy not live?)`);
  await new Promise((r) => setTimeout(r, 60_000));
}

const sitemap = await text(`${SITE}/sitemap.xml`);
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
if (urls.length === 0) throw new Error('no URL in the sitemap');
if (urls.some((u) => !u.startsWith(`${SITE}/`))) throw new Error('a sitemap URL is on another host');

const body = { host: HOST, key: KEY, keyLocation: KEY_URL, urlList: urls.slice(0, 10000) };
if (dryRun) {
  console.log(`dry run: would submit ${body.urlList.length} URLs`);
  process.exit(0);
}
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(body),
});
// 200: accepted. 202: accepted, key check pending. Anything else is a failure.
console.log(`IndexNow: HTTP ${res.status} for ${body.urlList.length} URLs`);
if (res.status !== 200 && res.status !== 202) {
  console.error(await res.text());
  process.exit(1);
}
