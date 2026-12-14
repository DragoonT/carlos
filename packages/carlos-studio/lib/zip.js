/**
 * Minimal store-only (no compression) ZIP writer. Packs already-compressed
 * files (PNG/JPG slides) into a single .zip Blob: no dependency. Sufficient
 * for the carousel "download all" (slides upload in order: 01.png, 02.png…).
 */

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    t[n] = c >>> 0;
  }
  return t;
})();

const crc32 = (/** @type {Uint8Array} */ bytes) => {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};

const encodeName = (/** @type {string} */ name) => new TextEncoder().encode(name);

/**
 * @param {Array<{ name: string, blob: Blob }>} files
 * @returns {Promise<Blob>}
 */
export const createZip = async (files) => {
  const entries = [];
  let offset = 0;
  const chunks = [];

  for (const f of files) {
    const data = new Uint8Array(await f.blob.arrayBuffer());
    const nameBytes = encodeName(f.name);
    const crc = crc32(data);
    const size = data.length;

    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true);    local.setUint16(6, 0, true);    local.setUint16(8, 0, true);    local.setUint16(10, 0, true);    local.setUint16(12, 0, true);    local.setUint32(14, crc, true);
    local.setUint32(18, size, true);    local.setUint32(22, size, true);    local.setUint16(26, nameBytes.length, true);
    local.setUint16(28, 0, true);
    chunks.push(new Uint8Array(local.buffer), nameBytes, data);
    entries.push({ nameBytes, crc, size, offset });
    offset += 30 + nameBytes.length + size;
  }

  const centralStart = offset;
  for (const e of entries) {
    const c = new DataView(new ArrayBuffer(46));
    c.setUint32(0, 0x02014b50, true);
    c.setUint16(4, 20, true);    c.setUint16(6, 20, true);    c.setUint16(8, 0, true);
    c.setUint16(10, 0, true);    c.setUint16(12, 0, true);
    c.setUint16(14, 0, true);
    c.setUint32(16, e.crc, true);
    c.setUint32(20, e.size, true);
    c.setUint32(24, e.size, true);
    c.setUint16(28, e.nameBytes.length, true);
    c.setUint16(30, 0, true);    c.setUint16(32, 0, true);    c.setUint16(34, 0, true);    c.setUint16(36, 0, true);    c.setUint32(38, 0, true);    c.setUint32(42, e.offset, true);
    chunks.push(new Uint8Array(c.buffer), e.nameBytes);
    offset += 46 + e.nameBytes.length;
  }

  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, entries.length, true);
  end.setUint16(10, entries.length, true);
  end.setUint32(12, offset - centralStart, true);  end.setUint32(16, centralStart, true);  chunks.push(new Uint8Array(end.buffer));

  return new Blob(chunks, { type: "application/zip" });
};
