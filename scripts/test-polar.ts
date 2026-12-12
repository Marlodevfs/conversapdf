/**
 * Checkout and root-redirect logic (lib/polar-core.ts), with Polar mocked.
 * Run: npm run test:polar
 */
import assert from 'node:assert/strict';
import { handleCheckout, handleConfig, handleRoot, handleVerify, matchLocale } from '../lib/polar-core';

let passed = 0;
async function test(name: string, fn: () => void | Promise<void>) {
  try {
    await fn();
    passed++;
    console.log(`  ok  ${name}`);
  } catch (e) {
    console.error(`  FAIL ${name}\n`, e);
    process.exitCode = 1;
  }
}

const SHA = 'a'.repeat(64);
const env = { POLAR_ACCESS_TOKEN: 't', POLAR_PRODUCT_TEXT: 'prod_text', POLAR_PRODUCT_PHOTOS: 'prod_photos', POLAR_PRODUCT_PROOF: 'prod_proof' };
const realFetch = globalThis.fetch;

async function checkout(body: unknown, origin?: string) {
  let sent: any = null;
  globalThis.fetch = (async (_u: any, init: any) => {
    sent = JSON.parse(init.body);
    return new Response(JSON.stringify({ id: 'co_12345678', url: 'https://polar.test/c' }), { status: 200 });
  }) as typeof fetch;
  const headers: Record<string, string> = origin ? { origin } : {};
  const res = await handleCheckout(new Request('https://conversapdf.com/api/checkout', { method: 'POST', body: JSON.stringify(body), headers }), env);
  globalThis.fetch = realFetch;
  return { res, sent };
}

const root = (al: string) => handleRoot(new Request('https://conversapdf.com/', { headers: { 'accept-language': al } })).headers.get('location');

(async () => {
  await test('checkout keeps a hyphenated locale such as zh-tw in the success URL', async () => {
    const { sent } = await checkout({ edition: 'text', locale: 'zh-tw', sha: SHA });
    assert.ok(sent.success_url.includes('/zh-tw?checkout_id='), sent.success_url);
    assert.equal(sent.metadata.locale, 'zh-tw');
  });

  await test('checkout falls back to en for an unknown locale and rejects bad input', async () => {
    assert.ok((await checkout({ edition: 'text', locale: '../x', sha: SHA })).sent.success_url.includes('/en?'));
    assert.equal((await checkout({ edition: 'text', sha: 'zz' })).res.status, 400);
  });

  await test('checkout sells the one product, whatever version was clicked', async () => {
    for (const edition of ['text', 'photos', 'proof', undefined]) {
      assert.deepEqual((await checkout({ edition, sha: SHA })).sent.products, ['prod_text'], String(edition));
    }
    const one = { ...env, POLAR_PRODUCT: 'prod_all' };
    let sent: any = null;
    globalThis.fetch = (async (_u: any, init: any) => {
      sent = JSON.parse(init.body);
      return new Response(JSON.stringify({ id: 'co_12345678', url: 'https://polar.test/c' }), { status: 200 });
    }) as typeof fetch;
    await handleCheckout(new Request('https://conversapdf.com/api/checkout', { method: 'POST', body: JSON.stringify({ sha: SHA }) }), one);
    globalThis.fetch = realFetch;
    assert.deepEqual(sent.products, ['prod_all']);
    const off = await handleCheckout(new Request('https://conversapdf.com/api/checkout', { method: 'POST', body: JSON.stringify({ sha: SHA }) }), { POLAR_ACCESS_TOKEN: 't' });
    assert.equal(off.status, 503);
  });

  await test('a paid checkout unlocks every version, for the current product and the ones sold before', async () => {
    const one = { ...env, POLAR_PRODUCT: 'prod_all' };
    const verify = async (product: string, sha = SHA) => {
      globalThis.fetch = (async () =>
        new Response(JSON.stringify({ status: 'succeeded', product_id: product, metadata: { sha: SHA } }), { status: 200 })) as typeof fetch;
      const res = await handleVerify(new Request(`https://conversapdf.com/api/verify?checkout_id=f9721126-1bff-4478-871b-f074eb030f98&sha=${sha}`), one);
      globalThis.fetch = realFetch;
      return { status: res.status, body: await res.json() };
    };
    for (const p of ['prod_all', 'prod_text', 'prod_photos', 'prod_proof']) {
      assert.deepEqual((await verify(p)).body, { ok: true, edition: 'proof' }, p);
    }
    assert.equal((await verify('prod_other')).status, 402);
    assert.equal((await verify('prod_all', 'b'.repeat(64))).status, 403);
  });

  await test('verify refuses malformed parameters before calling Polar, and maps Polar errors to codes', async () => {
    const one = { ...env, POLAR_PRODUCT: 'prod_all' };
    let calls = 0;
    const call = async (qs: string, polarStatus = 200) => {
      globalThis.fetch = (async () => {
        calls++;
        return new Response(polarStatus === 200 ? JSON.stringify({ status: 'succeeded', product_id: 'prod_all', metadata: { sha: SHA } }) : 'secret detail', { status: polarStatus });
      }) as typeof fetch;
      const res = await handleVerify(new Request(`https://conversapdf.com/api/verify?${qs}`), one);
      globalThis.fetch = realFetch;
      return { status: res.status, text: await res.text() };
    };
    const ID = 'f9721126-1bff-4478-871b-f074eb030f98';
    for (const qs of [`sha=${SHA}`, `checkout_id=co_12345678&sha=${SHA}`, `checkout_id=../../v1/orders&sha=${SHA}`, `checkout_id=${ID}`, `checkout_id=${ID}&sha=${'g'.repeat(64)}`, `checkout_id=${ID}&sha=${SHA.toUpperCase()}`]) {
      const r = await call(qs);
      assert.equal(r.status, 400, qs);
    }
    assert.equal(calls, 0, 'no Polar call for a malformed request');
    const missing = await call(`checkout_id=${ID}&sha=${SHA}`, 404);
    assert.equal(missing.status, 404);
    assert.deepEqual(JSON.parse(missing.text), { ok: false, error: 'not_found' });
    const down = await call(`checkout_id=${ID}&sha=${SHA}`, 500);
    assert.equal(down.status, 502);
    assert.ok(!down.text.includes('secret') && !down.text.includes('Polar API'), down.text);
  });

  await test('checkout comes back to the page the visitor paid from, and only to a site path', async () => {
    const back = async (path: unknown) => (await checkout({ edition: 'text', locale: 'fr', sha: SHA, path })).sent.success_url;
    assert.equal(await back('/fr/captures-ecran-conversation-pdf'), 'https://conversapdf.com/fr/captures-ecran-conversation-pdf?checkout_id={CHECKOUT_ID}');
    assert.equal(await back('/zh-tw'), 'https://conversapdf.com/zh-tw?checkout_id={CHECKOUT_ID}');
    for (const bad of ['//evil.example', 'https://evil.example/fr', '/xx/page', '/fr/../admin', '/fr/a?b=1', 42, undefined]) {
      assert.equal(await back(bad), 'https://conversapdf.com/fr?checkout_id={CHECKOUT_ID}', String(bad));
    }
  });

  await test('checkout only reflects trusted origins', async () => {
    assert.equal((await checkout({ edition: 'text', sha: SHA }, 'http://localhost:3000')).sent.embed_origin, 'http://localhost:3000');
    assert.equal((await checkout({ edition: 'text', sha: SHA }, 'http://localhost.evil.com')).sent.embed_origin, 'https://conversapdf.com');
    assert.equal((await checkout({ edition: 'text', sha: SHA }, 'https://evil.example')).sent.embed_origin, 'https://conversapdf.com');
  });

  await test('matchLocale maps browser tags to site locales', () => {
    assert.equal(matchLocale('ja-JP'), 'ja');
    assert.equal(matchLocale('zh-TW'), 'zh-tw');
    assert.equal(matchLocale('zh-Hant-HK'), 'zh-tw');
    assert.equal(matchLocale('zh-CN'), null);
    assert.equal(matchLocale('pt-BR'), 'pt');
    assert.equal(matchLocale('xx'), null);
  });

  await test('root redirect honours quality values and every published language', () => {
    assert.ok(root('ko-KR,ko;q=0.9,en;q=0.8')!.endsWith('/ko'));
    assert.ok(root('zh-TW,zh;q=0.9')!.endsWith('/zh-tw'));
    assert.ok(root('fr;q=0.5, tr;q=0.9')!.endsWith('/tr'));
    assert.ok(root('ar')!.endsWith('/ar'));
    assert.ok(root('zh-CN')!.endsWith('/en'));
    assert.ok(root('')!.endsWith('/en'));
  });

  await test('config tells the page whether paid downloads can work, from the Functions environment', async () => {
    const on = await handleConfig(env).json();
    assert.deepEqual(on, { payments: true });
    assert.equal((await handleConfig({ POLAR_ACCESS_TOKEN: 't', POLAR_PRODUCT: 'p' }).json()).payments, true);
    const noToken = await handleConfig({ POLAR_PRODUCT_TEXT: 'p' }).json();
    assert.equal(noToken.payments, false);
    const noProduct = await handleConfig({ POLAR_ACCESS_TOKEN: 't' }).json();
    assert.equal(noProduct.payments, false);
    assert.equal(handleConfig(env).headers.get('cache-control'), 'no-store');
  });

  console.log(`\n${passed} passed`);
})();
