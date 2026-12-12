import { unzipSync } from 'fflate';

/** Inflates only the entries whose names are listed. */
export function unzipNames(bytes: Uint8Array, names: string[]): Record<string, Uint8Array> {
  const wanted = new Set(names);
  return unzipSync(bytes, { filter: (f) => wanted.has(f.name) });
}

/** Names and declared sizes of a zip's entries, read from its directory without inflating anything. */
export function listZip(bytes: Uint8Array): { name: string; size: number }[] {
  const out: { name: string; size: number }[] = [];
  unzipSync(bytes, {
    filter: (f) => {
      out.push({ name: f.name, size: f.originalSize });
      return false;
    },
  });
  return out;
}
