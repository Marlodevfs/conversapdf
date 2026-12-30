/**
 * Checks the static export (out/) the way a crawler sees it: canonical and
 * hreflang tags, sitemap parity, dead internal links, and the pages kept out of
 * Google ("googlebot: noindex"): only the intended ones, and no hreflang on or
 * towards them. Run after a build:
 *   npm run build && npm run audit:seo
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { googleHiddenLocales } from '../config/site';
import { legalSlugs } from '../lib/i18n/legal';

const OUT = join(process.cwd(), 'out');
const BASE = 'https://conversapdf.com';
if (!existsSync(OUT)) {
  console.error('No out/ folder: run "npm run build" first.');
  process.exit(1);
}

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const attr = (tag: string, name: string) => new RegExp(`\\b${name}="([^"]*)"`, 'i').exec(tag)?.[1];
const decode = (s: string) => s.replace(/&amp;/g, '&');

interface Page { title: string; description: string; canonical?: string; alts: Record<string, string>; noindex: boolean; noGoogle: boolean; h1: number; links: string[] }
const pages = new Map<string, Page>();
for (const file of walk(OUT).filter((f) => f.endsWith('.html') && !f.endsWith('404.html'))) {
  let rel = file.slice(OUT.length, -5);
  if (rel.endsWith('/index')) rel = rel.slice(0, -6) || '/';
  const html = readFileSync(file, 'utf8');
  const tags = html.match(/<(meta|link)\b[^>]*>/g) || [];
  const page: Page = {
    title: decode(/<title[^>]*>([^<]*)<\/title>/.exec(html)?.[1] || '').trim(),
    description: '',
    alts: {},
    noindex: false,
    noGoogle: false,
    h1: (html.match(/<h1\b/g) || []).length,
    links: [...html.matchAll(/<a\b[^>]*\shref="([^"]*)"/g)].map((m) => decode(m[1])),
  };
  for (const t of tags) {
    if (t.startsWith('<meta') && attr(t, 'name') === 'description') page.description = decode(attr(t, 'content') || '');
    if (t.startsWith('<meta') && attr(t, 'name') === 'robots' && /noindex/.test(attr(t, 'content') || '')) page.noindex = true;
    if (t.startsWith('<meta') && attr(t, 'name') === 'googlebot' && /noindex/.test(attr(t, 'content') || '')) page.noGoogle = true;
    if (t.startsWith('<link') && attr(t, 'rel') === 'canonical') page.canonical = attr(t, 'href');
    if (t.startsWith('<link') && attr(t, 'rel') === 'alternate' && attr(t, 'hreflang')) page.alts[attr(t, 'hreflang')!] = attr(t, 'href')!;
  }
  pages.set(rel, page);
}

const exists = (p: string) => {
  const path = p.split('#')[0].split('?')[0];
  return path === '/' || pages.has(path) || existsSync(join(OUT, path)) || existsSync(join(OUT, `${path}.html`));
};
const problems: string[] = [];
const bad = (msg: string) => problems.push(msg);

const sitemap = readFileSync(join(OUT, 'sitemap.xml'), 'utf8');
const smUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const smSet = new Set(smUrls);
if (smSet.size !== smUrls.length) bad('sitemap: duplicate URLs');
for (const u of smUrls) if (!u.startsWith(BASE) || !pages.has(u.slice(BASE.length))) bad(`sitemap: URL without a page: ${u}`);

const meantForNoGoogle = (rel: string) => {
  const [, locale, slug] = rel.split('/');
  return (googleHiddenLocales as readonly string[]).includes(locale) || (legalSlugs as readonly string[]).includes(slug);
};
const hidden = new Map<string, number>();

const titles = new Map<string, string[]>();
for (const [rel, p] of pages) {
  if (rel === '/') continue; // the language redirect page
  const url = BASE + rel;
  if (p.noindex) {
    if (smSet.has(url)) bad(`${rel}: noindex but in the sitemap`);
    continue;
  }
  if (!smSet.has(url)) bad(`${rel}: indexable but not in the sitemap`);
  if (p.canonical !== url) bad(`${rel}: canonical is ${p.canonical}`);
  if (!p.title) bad(`${rel}: no title`);
  if (!p.description) bad(`${rel}: no description`);
  if (p.h1 !== 1) bad(`${rel}: ${p.h1} h1`);
  if (p.description.length > 175) bad(`${rel}: description is ${p.description.length} characters`);
  if (p.noGoogle !== meantForNoGoogle(rel)) bad(p.noGoogle ? `${rel}: hidden from Google by mistake` : `${rel}: should be hidden from Google`);
  if (p.noGoogle) {
    hidden.set(rel.split('/')[1], (hidden.get(rel.split('/')[1]) || 0) + 1);
    if (Object.keys(p.alts).length) bad(`${rel}: hreflang on a page hidden from Google`);
  } else if (Object.keys(p.alts).length === 0) bad(`${rel}: no hreflang`);
  else {
    if (!Object.values(p.alts).includes(url)) bad(`${rel}: hreflang set does not include the page itself`);
    if (!p.alts['x-default']) bad(`${rel}: no x-default`);
    for (const [tag, href] of Object.entries(p.alts)) {
      const target = href.startsWith(BASE) ? pages.get(href.slice(BASE.length)) : undefined;
      if (!target) bad(`${rel}: hreflang ${tag} points to a missing page ${href}`);
      else if (target.noGoogle) bad(`${rel}: hreflang ${tag} points to a page hidden from Google ${href}`);
      else if (!Object.values(target.alts).includes(url)) bad(`${rel}: hreflang ${tag} (${href}) does not link back`);
    }
  }
  titles.set(`${p.title}||${rel.split('/')[1]}`, [...(titles.get(`${p.title}||${rel.split('/')[1]}`) || []), rel]);
  for (const href of p.links) {
    if (!href.startsWith('/') || href.startsWith('//') || /^\/(_next|emoji|fonts)\//.test(href)) continue;
    if (!exists(href)) bad(`${rel}: dead link ${href}`);
  }
}
for (const [key, rels] of titles) if (rels.length > 1) bad(`same title twice in one language: ${key.split('||')[0]} (${rels.join(', ')})`);

// The sitemap's own alternates follow the same rule.
for (const [, href] of sitemap.matchAll(/<xhtml:link\b[^>]*\bhref="([^"]*)"/g)) {
  if (pages.get(href.slice(BASE.length))?.noGoogle) bad(`sitemap: hreflang points to a page hidden from Google ${href}`);
}
const total = [...hidden.values()].reduce((a, b) => a + b, 0);
console.log(`hidden from Google (googlebot noindex): ${total} pages (${[...hidden].map(([l, n]) => `${l} ${n}`).join(', ')})`);

if (problems.length) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} problem(s) in ${pages.size} pages, ${smUrls.length} sitemap URLs`);
  process.exit(1);
}
console.log(`audit ok: ${pages.size} pages, ${smUrls.length} sitemap URLs, canonical + hreflang + links consistent`);
