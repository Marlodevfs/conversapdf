'use client';

/**
 * What has been paid for, kept on this device only, per fingerprint (the
 * SHA-256 of a chat export, or of a set of screenshots). There is no server:
 * Polar's checkout reports the payment to the page, the page marks the file
 * as unlocked here, and a reload or a later visit with the same file does not
 * ask again. Entries written by earlier versions (fingerprint -> checkout id)
 * count as paid too.
 *
 * Every place that builds a full PDF or computes the locked statistics checks
 * `isUnlocked()` itself: hiding the offer is not what unlocks anything.
 */
import { useEffect, useState } from 'react';

export const UNLOCKS = 'cpdf-unlocks';
/** Set while a checkout is open, and when Polar sends the visitor back with ?checkout_id= after a reload. */
export const PENDING = 'cpdf-pending-checkout';

const listeners = new Set<() => void>();

function readUnlocks(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(UNLOCKS) || '{}');
  } catch {
    return {};
  }
}

/** In memory too, for browsers where storage is blocked (private mode): the unlock then lasts for this tab. */
const session = new Set<string>();

export function isUnlocked(sha: string | null | undefined): boolean {
  if (!sha) return false;
  return session.has(sha) || Boolean(readUnlocks()[sha]);
}

export function markUnlocked(sha: string) {
  session.add(sha);
  try {
    localStorage.setItem(UNLOCKS, JSON.stringify({ ...readUnlocks(), [sha]: new Date().toISOString() }));
  } catch {}
  listeners.forEach((l) => l());
}

/** Whether this file is unlocked, kept up to date when another part of the page (or another tab) unlocks it. */
export function useUnlocked(sha: string | null | undefined): boolean {
  const [on, setOn] = useState(() => isUnlocked(sha));
  useEffect(() => {
    const update = () => setOn(isUnlocked(sha));
    update();
    listeners.add(update);
    window.addEventListener('storage', update);
    return () => {
      listeners.delete(update);
      window.removeEventListener('storage', update);
    };
  }, [sha]);
  return on;
}

/** A checkout was going on when the page loaded (the payment page reloaded the tab). */
export function takePendingCheckout(): boolean {
  try {
    const pending = Boolean(sessionStorage.getItem(PENDING));
    sessionStorage.removeItem(PENDING);
    return pending;
  } catch {
    return false;
  }
}

export async function sha256Hex(data: BufferSource | string): Promise<string> {
  const bytes = typeof data === 'string' ? new TextEncoder().encode(data) : data;
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}
