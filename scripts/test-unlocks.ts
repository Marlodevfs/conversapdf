/** A payment page that reloads the tab must unlock the file that was being paid for, and only that one. */
import assert from 'node:assert/strict';

const store = new Map<string, string>();
(globalThis as any).localStorage = {
  getItem: (k: string) => store.get(k) ?? null,
  setItem: (k: string, v: string) => void store.set(k, v),
  removeItem: (k: string) => void store.delete(k),
};

(async () => {
  const { forgetCheckout, isUnlocked, rememberCheckout, settleCheckout } = await import('../lib/unlocks');

  assert.equal(settleCheckout(), false, 'a bare ?checkout_id= unlocks nothing');

  rememberCheckout('paid-file');
  assert.equal(isUnlocked('paid-file'), false, 'opening the checkout is not paying');
  assert.equal(settleCheckout(), true);
  assert.equal(isUnlocked('paid-file'), true);
  assert.equal(isUnlocked('other-file'), false);
  assert.equal(settleCheckout(), false, 'one payment settles once');

  rememberCheckout('closed-file');
  forgetCheckout(); // the visitor closed the checkout
  assert.equal(settleCheckout(), false);
  assert.equal(isUnlocked('closed-file'), false);

  store.set('cpdf-checkout', JSON.stringify({ sha: 'old-file', at: Date.now() - 25 * 3600 * 1000 }));
  assert.equal(settleCheckout(), false, 'too old');
  assert.equal(isUnlocked('old-file'), false);

  console.log('unlocks ok');
})();
