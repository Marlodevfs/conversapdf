'use client';

/**
 * Purchases are remembered on this device per fingerprint (a chat export, or
 * a set of screenshots), so a reload or a second visit does not ask to pay
 * twice. The stored checkout id is checked again with the server before
 * unlocking. Same storage keys as the chat converter.
 */
export const UNLOCKS = 'cpdf-unlocks';
export const PENDING = 'cpdf-pending-checkout';

export function readUnlocks(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(UNLOCKS) || '{}');
  } catch {
    return {};
  }
}

export function rememberUnlock(sha: string, checkoutId: string) {
  try {
    localStorage.setItem(UNLOCKS, JSON.stringify({ ...readUnlocks(), [sha]: checkoutId }));
  } catch {}
}

export async function sha256Hex(data: BufferSource | string): Promise<string> {
  const bytes = typeof data === 'string' ? new TextEncoder().encode(data) : data;
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}
