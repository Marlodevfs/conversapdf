/** Packs files into a .zip without compressing them: photos already are. */
(() => {
  const TABLE = Uint32Array.from({ length: 256 }, (_, n) => {
    for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
    return n;
  });
  const crc32 = (bytes) => {
    let crc = -1;
    for (let i = 0; i < bytes.length; i++) crc = TABLE[(crc ^ bytes[i]) & 255] ^ (crc >>> 8);
    return ~crc >>> 0;
  };
  /** Always 1 January 2020: the same chat gives the same file, so a paid chat stays unlocked. */
  const DATE = ((2020 - 1980) << 9) | (1 << 5) | 1;

  /** @param {[string, Uint8Array][]} files */
  function makeZip(files) {
    const parts = [];
    const directory = [];
    let offset = 0;
    let directorySize = 0;
    for (const [name, bytes] of files) {
      const path = new TextEncoder().encode(name);
      // Fields shared by both headers: version, UTF-8 names, stored, time, date, crc, sizes, name length, extra length.
      const common = new DataView(new ArrayBuffer(26));
      [20, 0x0800, 0, 0, DATE].forEach((v, i) => common.setUint16(i * 2, v, true));
      common.setUint32(10, crc32(bytes), true);
      common.setUint32(14, bytes.length, true);
      common.setUint32(18, bytes.length, true);
      common.setUint16(22, path.length, true);
      const local = [Uint8Array.of(0x50, 0x4b, 3, 4), common.buffer, path, bytes];
      const tail = new DataView(new ArrayBuffer(14));
      tail.setUint32(10, offset, true);
      directory.push(Uint8Array.of(0x50, 0x4b, 1, 2, 20, 0), common.buffer, tail.buffer, path);
      parts.push(...local);
      offset += 30 + path.length + bytes.length;
      directorySize += 46 + path.length;
    }
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true);
    end.setUint16(8, files.length, true);
    end.setUint16(10, files.length, true);
    end.setUint32(12, directorySize, true);
    end.setUint32(16, offset, true);
    return new Blob([...parts, ...directory, end.buffer], { type: 'application/zip' });
  }

  globalThis.cpdfZip = { makeZip };
})();
