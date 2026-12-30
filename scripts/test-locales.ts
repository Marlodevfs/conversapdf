/**
 * Consistency of the language setup: what a language declares (config/site.ts)
 * is what exists in the content files, URLs do not collide, hreflang sets are
 * complete. Run: npm run test:locales
 */
import assert from 'node:assert/strict';
import { googleHiddenLocales, defaultLocale, hasFeature, hiddenLocales, localeFeatures, localeInfo, locales, publicLocales, type Feature } from '../config/site';
import sitemap from '../app/sitemap';
import { hreflangMap } from '../lib/alternates';
import { analyzer } from '../lib/analyzer/i18n';
import { guideByKey, guideChrome, guideKeys, guidesFor } from '../lib/guides';
import { importGuideSlug } from '../lib/guides/import-links';
import { intlLocale, pdfStrings } from '../lib/i18n/pdf';
import { legalPage, legalSlugs } from '../lib/i18n/legal';
import { ui } from '../lib/i18n/ui';
import { buy, importHelp, trust } from '../lib/i18n/trust';
import { formatPrice, quotePrice, splitAtPrice, taxSuffix } from '../lib/pricing';
import { checkoutStrings } from '../lib/i18n/checkout-all';
import { analyzerPath, guidePath, screensPath } from '../lib/pages';
import { freeStrings, screenStrings } from '../lib/screens/i18n';

let passed = 0;

function test(name: string, fn: () => void) {
  try {
    fn();
    passed++;
    console.log(`  ok  ${name}`);
  } catch (e) {
    console.error(`  FAIL ${name}\n`, e);
    process.exitCode = 1;
  }
}
const throws = (fn: () => unknown) => {
  try {
    fn();
    return false;
  } catch {
    return true;
  }
};

test('every language has the core content: interface, PDF, legal pages, free tier, date locale', () => {
  for (const l of locales) {
    assert.ok(ui(l).meta.title, `${l}: ui`);
    assert.ok(pdfStrings(l), `${l}: pdf strings`);
    assert.ok(freeStrings(l), `${l}: free strings`);
    assert.ok(intlLocale[l], `${l}: intl locale`);
    for (const s of legalSlugs) assert.ok(legalPage(l, s).sections.length > 0, `${l}: legal ${s}`);
  }
});

test('every quoted price says whether taxes come on top, and the payment screen is complete', () => {
  for (const l of locales) {
    const quoted = ui(l).faqs.map((f) => quotePrice(l, f.a)).join(' ');
    assert.ok(quoted.includes(formatPrice(l) + taxSuffix(l)), `${l}: home FAQ price with taxes`);
    const { english, ...c } = checkoutStrings[l];
    for (const [k, v] of Object.entries(c)) assert.ok(v.trim(), `${l}: checkout ${k}`);
    assert.equal(Boolean(english), l !== 'en', `${l}: note about the window's language`);
    assert.ok(c.taxExample.includes('{t}') && c.guarantee.includes('14') && c.apple.includes('Apple Pay'), `${l}: checkout facts`);
    assert.ok(!/google pay/i.test(JSON.stringify([c, buy[l]])), `${l}: Google Pay is not offered by Polar's window`);
  }
});

test('the price quoted in the FAQs is found, so visitors charged another one read theirs', () => {
  for (const l of locales) {
    assert.ok(ui(l).faqs.some((f) => splitAtPrice(l, f.a)), `${l}: home FAQ price`);
    if (hasFeature(l, 'screens')) assert.ok(screenStrings(l).faqs.some((f) => splitAtPrice(l, f.a)), `${l}: screenshots FAQ price`);
    for (const g of guidesFor(l)) {
      for (const f of g.faqs) if (/4[.,]99/.test(f.a)) assert.ok(splitAtPrice(l, f.a), `${l}: ${g.slug} FAQ price`);
    }
  }
});

test('declared features are the ones that exist', () => {
  for (const l of locales) {
    const has: Record<Feature, boolean> = {
      guides: guidesFor(l).length > 0,
      analyzer: !throws(() => analyzer(l)),
      screens: !throws(() => screenStrings(l)),
    };
    for (const f of ['guides', 'analyzer', 'screens'] as const) {
      assert.equal(hasFeature(l, f), has[f], `${l}: feature "${f}" is ${hasFeature(l, f) ? 'declared but missing' : 'present but not declared'}`);
    }
    if (hasFeature(l, 'guides')) assert.ok(guideChrome(l).guidesTitle, `${l}: guide chrome`);
  }
});

test('the analyzer and screenshots pages need the guide chrome (breadcrumbs, labels)', () => {
  for (const l of locales) {
    if (hasFeature(l, 'analyzer') || hasFeature(l, 'screens')) assert.ok(hasFeature(l, 'guides'), `${l}: analyzer/screens without guides`);
  }
});

test('the default language (x-default) has every page', () => {
  assert.deepEqual([...localeFeatures[defaultLocale]].sort(), ['analyzer', 'guides', 'screens']);
  for (const k of guideKeys) assert.ok(guidePath(defaultLocale, k), `default language lacks guide "${k}"`);
});

test('hreflang tags are unique, well formed and writing direction is set', () => {
  const tags = locales.map((l) => localeInfo[l].hreflang);
  assert.equal(new Set(tags).size, tags.length);
  for (const l of locales) {
    assert.match(localeInfo[l].hreflang, /^[a-z]{2,3}(-[A-Za-z]{2,4})?$/);
    assert.ok(['ltr', 'rtl'].includes(localeInfo[l].dir));
  }
});

test('URLs do not collide inside a language', () => {
  for (const l of locales) {
    const slugs = [...legalSlugs, ...guidesFor(l).map((g) => g.slug)];
    if (hasFeature(l, 'analyzer')) slugs.push(analyzer(l).slug);
    if (hasFeature(l, 'screens')) slugs.push(screenStrings(l).slug);
    assert.equal(new Set(slugs).size, slugs.length, `${l}: duplicate slug`);
  }
});

const inGoogle = publicLocales.filter((l) => !googleHiddenLocales.includes(l));

test('a page lists only the languages that have it, includes itself, and x-default', () => {
  for (const key of guideKeys) {
    for (const l of locales) {
      const here = guidePath(l, key);
      if (!here || hiddenLocales.includes(l) || googleHiddenLocales.includes(l)) continue;
      const map = hreflangMap((x) => guidePath(x, key));
      assert.equal(map[localeInfo[l].hreflang].endsWith(here), true, `${l}/${key}: not in its own set`);
      assert.ok(map['x-default'], `${key}: no x-default`);
      for (const [tag, url] of Object.entries(map)) assert.ok(url.startsWith('https://'), `${tag}: ${url}`);
      assert.equal(Object.keys(map).length, inGoogle.filter((x) => guidePath(x, key)).length + 1);
    }
  }
  const only = hreflangMap((l) => (l === 'fr' ? '/fr/x' : null));
  assert.deepEqual(Object.keys(only), ['fr'], 'a page that exists only in French has no x-default');
  assert.equal(Object.keys(hreflangMap(analyzerPath)).length, inGoogle.filter(analyzerPath).length + 1);
  assert.equal(Object.keys(hreflangMap(screensPath)).length, inGoogle.filter(screensPath).length + 1);
});

test('every language states the free limits, the timestamps and the free download notice with real numbers', () => {
  for (const l of locales) {
    const t = trust[l];
    const limits = t.limits(5, '€4.99', ui(l).plans.proof.name);
    assert.ok(limits.includes('5') && limits.includes('€4.99'), `${l}: limits`);
    assert.ok(t.times.length > 10 && t.otherLanguages.length > 3, `${l}: times / otherLanguages`);
    assert.ok(t.a11y.skip && t.a11y.breadcrumb && t.a11y.mainNav && t.a11y.menu, `${l}: accessibility labels`);
    const over = t.over('1,240');
    assert.ok(over.includes('1,240'), `${l}: over`);
    const b = buy[l];
    assert.ok(b.unlock('€4.99').includes('€4.99') && b.more('1,240').includes('1,240'), `${l}: buy unlock / more`);
    assert.ok(b.title('1,240').includes('1,240') && b.shotsTitle('12').includes('12') && b.bundle && b.unlocked && b.restored && b.reassure.length === 3 && b.reassure.every(Boolean), `${l}: buy panel`);
    const g = guideByKey(l, 'iphone') ?? guideByKey(l, 'line') ?? guideByKey(l, 'kakao');
    assert.equal(importGuideSlug[l], g ? g.slug : null, `${l}: importGuideSlug matches the guides`);
    const h = importHelp[l];
    assert.ok(h.title && h.intro && h.link && h.steps.length === 3 && h.steps.every((x) => x.length > 20), `${l}: import help`);
    assert.ok(b.guarantee.includes('14') && b.noPhotos && b.options && b.previewTitle, `${l}: buy strings`);
  }
});

test('hidden languages stay out of every public list until reviewed', () => {
  assert.ok(!hiddenLocales.includes(defaultLocale), 'the default language cannot be hidden');
  for (const h of hiddenLocales) {
    for (const key of guideKeys) {
      const map = hreflangMap((x) => guidePath(x, key));
      assert.ok(!(localeInfo[h].hreflang in map), `${h}: hreflang leaks`);
    }
    assert.ok(!publicLocales.includes(h));
  }
  for (const e of sitemap()) for (const h of hiddenLocales) assert.ok(!e.url.includes(`/${h}`), `${h}: sitemap leaks ${e.url}`);
});

console.log(`\n${passed} passed`);
