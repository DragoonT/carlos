import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";
import { readAudioTags, readEmbeddedPicture, type AudioTags } from "../src/audio-tags.ts";

const b = (...parts: Uint8Array[]): Buffer => Buffer.concat(parts.map((part) => Buffer.from(part)));
const ascii = (text: string): Buffer => Buffer.from(text, "latin1");
const le16 = (value: number): Buffer => Buffer.from([value & 0xff, (value >> 8) & 0xff]);
const be32 = (value: number): Buffer =>
  Buffer.from([(value >>> 24) & 0xff, (value >>> 16) & 0xff, (value >>> 8) & 0xff, value & 0xff]);
const le32 = (value: number): Buffer =>
  Buffer.from([value & 0xff, (value >>> 8) & 0xff, (value >>> 16) & 0xff, (value >>> 24) & 0xff]);
const synchsafe = (value: number): Buffer =>
  Buffer.from([(value >> 21) & 0x7f, (value >> 14) & 0x7f, (value >> 7) & 0x7f, value & 0x7f]);
const u24 = (value: number): Buffer => Buffer.from([(value >> 16) & 0xff, (value >> 8) & 0xff, value & 0xff]);

const inTemp = (name: string, bytes: Uint8Array, check: (path: string) => void): void => {
  const folder = mkdtempSync(join(tmpdir(), "os-audio-tags-"));
  const path = join(folder, name);
  writeFileSync(path, bytes);
  try {
    check(path);
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
};

const close = (actual: number, expected: number, tolerance = 0.001): void => {
  assert.ok(Math.abs(actual - expected) <= tolerance, `expected ${expected}, got ${actual}`);
};

const id3Frame = (version: number, id: string, payload: Buffer, flags = 0): Buffer => {
  if (version === 2) return b(ascii(id), u24(payload.length), payload);
  const size = version === 4 ? synchsafe(payload.length) : be32(payload.length);
  return b(ascii(id), size, Buffer.from([0, flags]), payload);
};

const id3Tag = (version: number, frames: Buffer[], flags = 0): Buffer => {
  const body = b(...frames);
  return b(ascii("ID3"), Buffer.from([version, 0, flags]), synchsafe(body.length), body);
};

const textPayload = (encoding: number, text: string): Buffer => {
  if (encoding === 0) return b(Buffer.from([0]), Buffer.from(text, "latin1"));
  if (encoding === 3) return b(Buffer.from([3]), Buffer.from(text, "utf8"));
  if (encoding === 1) return b(Buffer.from([1, 0xff, 0xfe]), Buffer.from(text, "utf16le"));
  const le = Buffer.from(text, "utf16le");
  for (let i = 0; i + 1 < le.length; i += 2) {
    const first = le[i] ?? 0;
    le[i] = le[i + 1] ?? 0;
    le[i + 1] = first;
  }
  return b(Buffer.from([2]), le);
};

const apicPayload = (type: number, mime: string, image: Buffer): Buffer =>
  b(Buffer.from([3]), ascii(mime), Buffer.from([0, type]), ascii("cover"), Buffer.from([0]), image);

const mp3Frame = (
  versionBits: number,
  bitrateIndex: number,
  rateIndex: number,
  channelMode: number,
  payload?: (frame: Buffer, headerSize: number, length: number) => void,
  padding = 0,
): Buffer => {
  const mpeg1 = versionBits === 3;
  const rate = mpeg1 ? [44100, 48000, 32000][rateIndex] ?? 44100 : versionBits === 2 ? [22050, 24000, 16000][rateIndex] ?? 22050 : [11025, 12000, 8000][rateIndex] ?? 11025;
  const tables = mpeg1
    ? [[0, 32, 64, 96, 128, 160, 192, 224, 256, 288, 320, 352, 384, 416, 448], [0, 32, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 384], [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320]]
    : [[0, 32, 48, 56, 64, 80, 96, 112, 128, 144, 160, 176, 192, 224, 256], [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160], [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160]];
  const bitrate = ((mpeg1 ? tables[2] : tables[2])[bitrateIndex] ?? 128) * 1000;
  const length = mpeg1 ? Math.floor((144 * bitrate) / rate) + padding : Math.floor((72 * bitrate) / rate) + padding;
  const header = Buffer.from([0xff, 0xe0 | (versionBits << 3) | (1 << 1) | 1, (bitrateIndex << 4) | (rateIndex << 2) | (padding << 1), channelMode << 6]);
  const frame = Buffer.alloc(length);
  header.copy(frame, 0);
  if (payload !== undefined) payload(frame, 4, length);
  return frame;
};

const xingFrame = (frames: number | null): Buffer => {
  const frame = mp3Frame(3, 9, 0, 0, (body, headerSize) => {
    const at = headerSize + 32;
    if (frames === null) {
      body.write("VBRI", at, "latin1");
      body.writeUInt32BE(frames ?? 0, at);
      return;
    }
    body.write("Xing", at, "latin1");
    body.writeUInt32BE(1, at + 4);
    body.writeUInt32BE(frames, at + 8);
  });
  return frame;
};

const vbriFrame = (frames: number): Buffer =>
  mp3Frame(3, 9, 0, 0, (body, headerSize) => {
    const at = headerSize + 32;
    body.write("VBRI", at, "latin1");
    body.writeUInt32BE(frames, at + 14);
  });

const mpeg25MonoXingFrame = (frames: number): Buffer =>
  mp3Frame(0, 4, 0, 3, (body, headerSize) => {
    const at = headerSize + 9;
    body.write("Xing", at, "latin1");
    body.writeUInt32BE(1, at + 4);
    body.writeUInt32BE(frames, at + 8);
  });

const pictureBlock = (type: number, mime: string, data: Buffer): Buffer =>
  b(be32(type), be32(mime.length), ascii(mime), be32(0), be32(16), be32(16), be32(24), be32(0), be32(data.length), data);

const flacBlock = (type: number, payload: Buffer, last = false): Buffer =>
  b(Buffer.from([(last ? 0x80 : 0) | type]), u24(payload.length), payload);

const streamInfo = (sampleRate: number, samples: number): Buffer => {
  const info = Buffer.alloc(34);
  info[10] = (sampleRate >> 12) & 0xff;
  info[11] = (sampleRate >> 4) & 0xff;
  info[12] = ((sampleRate & 0x0f) << 4) | (1 << 1);
  info[13] = 0xf0 | ((samples / 4294967296) & 0x0f);
  be32(samples % 4294967296).copy(info, 14);
  return info;
};

const vorbisComments = (comments: Array<[string, string]>): Buffer => {
  const parts: Uint8Array[] = [le32(4), ascii("test"), le32(comments.length)];
  for (const [key, value] of comments) {
    const entry = Buffer.from(key + "=" + value, "utf8");
    parts.push(le32(entry.length), entry);
  }
  return b(...parts);
};

const flacFile = (blocks: Buffer[]): Buffer => b(ascii("fLaC"), ...blocks);

const flacTagsFile = (): Buffer =>
  flacFile([
    flacBlock(0, streamInfo(44100, 88200)),
    flacBlock(4, vorbisComments([
      ["TITLE", "Zé Ramalho"],
      ["ARTIST", "A Terceira Lâmina"],
      ["ALBUMARTIST", "Zé Ramalho"],
      ["ALBUM", "A Terceira Lâmina"],
      ["DATE", "2006-12-30"],
      ["TRACKNUMBER", "3/12"],
    ])),
    flacBlock(6, pictureBlock(3, "image/png", Buffer.from([0x89, 0x50, 0x4e, 0x47])), true),
  ]);

interface OggPageOptions {
  headerType?: number;
  granule?: number;
  sequence: number;
  segments: number[];
  payload: Buffer;
}

const oggPage = (options: OggPageOptions): Buffer => {
  const header = Buffer.alloc(27);
  header.write("OggS", 0, "latin1");
  header[4] = 0;
  header[5] = options.headerType ?? 0;
  const granule = options.granule ?? 0;
  header.writeUInt32LE(granule % 4294967296, 6);
  header.writeUInt32LE(Math.floor(granule / 4294967296), 10);
  header.writeUInt32LE(1, 14);
  header.writeUInt32LE(options.sequence, 18);
  header[26] = options.segments.length;
  return b(header, Buffer.from(options.segments), options.payload);
};

const lacing = (length: number): number[] => {
  const values: number[] = [];
  let left = length;
  while (left >= 255) {
    values.push(255);
    left -= 255;
  }
  values.push(left);
  return values;
};

const vorbisHead = (): Buffer =>
  b(ascii("\u0001vorbis"), le32(0), Buffer.from([2]), le32(44100), le32(0), le32(0), le32(0), Buffer.from([0xb8, 1]));

const opusHead = (preSkip: number): Buffer =>
  b(ascii("OpusHead"), Buffer.from([1, 2]), le16(preSkip), le32(48000), le16(0), Buffer.from([0]));

const oggVorbisFile = (): Buffer => {
  const comment = b(ascii("\u0003vorbis"), vorbisComments([
    ["TITLE", "Zé Ramalho"],
    ["ARTIST", "A Terceira Lâmina"],
    ["ALBUMARTIST", "Zé Ramalho"],
    ["ALBUM", "A Terceira Lâmina"],
    ["DATE", "2006-12-30"],
    ["TRACKNUMBER", "3/12"],
    ["COMMENT", "x".repeat(200)],
  ]));
  const first = comment.subarray(0, 255);
  const rest = comment.subarray(255);
  const setup = ascii("setup");
  return b(
    oggPage({ sequence: 0, segments: lacing(vorbisHead().length), payload: vorbisHead() }),
    oggPage({ sequence: 1, segments: [255], payload: first }),
    oggPage({ sequence: 2, headerType: 1, segments: lacing(rest.length), payload: rest }),
    oggPage({ sequence: 3, headerType: 4, granule: 88200, segments: lacing(setup.length), payload: setup }),
  );
};

const oggOpusFile = (): Buffer => {
  const art = pictureBlock(3, "image/png", Buffer.from([1, 2, 3, 4]));
  const comment = b(ascii("OpusTags"), vorbisComments([
    ["TITLE", "Zé Ramalho"],
    ["ARTIST", "A Terceira Lâmina"],
    ["ALBUMARTIST", "Zé Ramalho"],
    ["ALBUM", "A Terceira Lâmina"],
    ["DATE", "2006-12-30"],
    ["TRACKNUMBER", "3/12"],
    ["METADATA_BLOCK_PICTURE", art.toString("base64")],
  ]));
  const setup = ascii("setup");
  const preSkip = 312;
  return b(
    oggPage({ sequence: 0, segments: lacing(opusHead(preSkip).length), payload: opusHead(preSkip) }),
    oggPage({ sequence: 1, segments: lacing(comment.length), payload: comment }),
    oggPage({ sequence: 2, headerType: 4, granule: 96000 + preSkip, segments: lacing(setup.length), payload: setup }),
  );
};

const box = (type: string, payload: Buffer): Buffer => b(be32(8 + payload.length), Buffer.from(type, "latin1"), payload);

const ilstItem = (type: string, typeIndicator: number, payload: Buffer): Buffer =>
  box(type, box("data", b(be32(typeIndicator), Buffer.from([0, 0, 0, 0]), payload)));

const m4aFile = (): Buffer => {
  const mvhd = Buffer.alloc(100);
  mvhd.writeUInt32BE(1000, 12);
  mvhd.writeUInt32BE(2500, 16);
  const ilst = box(
    "ilst",
    b(
      ilstItem("\u00a9nam", 1, Buffer.from("Zé Ramalho", "utf8")),
      ilstItem("\u00a9ART", 1, Buffer.from("A Terceira Lâmina", "utf8")),
      ilstItem("aART", 1, Buffer.from("Zé Ramalho", "utf8")),
      ilstItem("\u00a9alb", 1, Buffer.from("A Terceira Lâmina", "utf8")),
      ilstItem("\u00a9day", 1, Buffer.from("2006-12-30", "utf8")),
      ilstItem("trkn", 0, Buffer.from([0, 0, 0, 3, 0, 12, 0, 0])),
      ilstItem("covr", 13, Buffer.from([0xff, 0xd8, 0xff, 0xd9])),
    ),
  );
  const meta = box("meta", b(Buffer.from([0, 0, 0, 0]), ilst));
  const moov = box("moov", b(box("mvhd", mvhd), box("udta", meta)));
  const ftyp = box("ftyp", Buffer.from("M4A \u0000\u0000\u0000\u0000M4A isom", "latin1"));
  return b(ftyp, box("mdat", Buffer.alloc(2048)), moov);
};

const wavChunk = (id: string, payload: Buffer): Buffer =>
  b(ascii(id), le32(payload.length), payload, payload.length % 2 === 1 ? Buffer.from([0]) : Buffer.alloc(0));

const wavInfo = (id: string, text: string): Buffer => b(ascii(id), le32(text.length + 1), Buffer.from(text, "latin1"), Buffer.from([0]), text.length % 2 === 0 ? Buffer.from([0]) : Buffer.alloc(0));

const wavFile = (): Buffer => {
  const fmt = b(le16(1), le16(2), le32(8000), le32(16000), le16(4), le16(16));
  const info = b(ascii("INFO"), wavInfo("INAM", "Zé Ramalho"), wavInfo("IART", "A Terceira Lâmina"), wavInfo("IPRD", "A Terceira Lâmina"), wavInfo("ICRD", "2006-12-30"), wavInfo("ITRK", "3/12"));
  const chunks = b(wavChunk("fmt ", fmt), wavChunk("LIST", info), wavChunk("data", Buffer.alloc(32000)));
  return b(ascii("RIFF"), le32(4 + chunks.length), ascii("WAVE"), chunks);
};

const expectCeu = (tags: AudioTags | null): void => {
  assert.ok(tags !== null);
  assert.equal(tags.title, "Zé Ramalho");
  assert.equal(tags.artist, "A Terceira Lâmina");
  assert.equal(tags.albumArtist, "Zé Ramalho");
  assert.equal(tags.album, "A Terceira Lâmina");
  assert.equal(tags.year, 2006);
  assert.equal(tags.track, 3);
};

describe("audio-tags", () => {
  it("reads ID3v2.3 tags in Latin-1, UTF-16 with BOM, UTF-16BE and UTF-8, skips APIC and reads ID3v1 fallback", () => {
    const image = Buffer.from([0xff, 0xd8, 0xff, 0xd9]);
    const frames = [
      id3Frame(3, "TIT2", textPayload(0, "Zé Ramalho")),
      id3Frame(3, "TPE1", textPayload(1, "A Terceira Lâmina")),
      id3Frame(3, "TPE2", textPayload(2, "Zé Ramalho")),
      id3Frame(3, "TALB", textPayload(3, "A Terceira Lâmina")),
      id3Frame(3, "TYER", textPayload(0, "2006-12-30")),
      id3Frame(3, "TRCK", textPayload(0, "3/12")),
      id3Frame(3, "APIC", apicPayload(3, "image/jpeg", image)),
    ];
    const v1 = Buffer.alloc(128);
    v1.write("TAG", 0, "latin1");
    v1.write("Zé Ramalho", 3, "latin1");
    v1.write("A Terceira Lâmina", 33, "latin1");
    v1.write("A Terceira Lâmina", 63, "latin1");
    v1.write("2006", 93, "latin1");
    v1[125] = 0;
    v1[126] = 3;
    const xing = xingFrame(100);
    const bytes = b(id3Tag(3, frames), xing, v1);
    inTemp("song.mp3", bytes, (path) => {
      const tags = readAudioTags(path);
      expectCeu(tags);
      assert.equal(tags?.hasImage, true);
      close(tags?.duration ?? 0, (100 * 1152) / 44100);
      assert.deepEqual([...(readEmbeddedPicture(path) ?? [])], [...image]);
    });
  });

  it("reads ID3v2.2, ID3v2.4 with unsynchronisation and an extended header, and takes the first of several values", () => {
    const v22 = id3Tag(2, [
      id3Frame(2, "TT2", textPayload(0, "  Zé Ramalho\u0000second ")),
      id3Frame(2, "TP1", textPayload(0, "A Terceira Lâmina")),
      id3Frame(2, "TAL", textPayload(0, "A Terceira Lâmina")),
      id3Frame(2, "TYE", textPayload(0, "2006-12-30")),
      id3Frame(2, "TRK", textPayload(0, "3/12")),
      id3Frame(2, "PIC", b(Buffer.from([0]), ascii("JPG"), Buffer.from([3]), ascii("cover"), Buffer.from([0]), Buffer.from([1, 2]))),
    ]);
    const xing = xingFrame(100);
    inTemp("v22.mp3", b(v22, xing), (path) => {
      const tags = readAudioTags(path);
      assert.equal(tags?.title, "Zé Ramalho");
      assert.equal(tags?.artist, "A Terceira Lâmina");
      assert.equal(tags?.hasImage, true);
      assert.equal(tags?.track, 3);
      assert.equal(tags?.year, 2006);
    });

    const unsynced = b(Buffer.from([0]), Buffer.from([0x5a, 0xff, 0x00, 0xe9]));
    const frames = [
      id3Frame(4, "TIT2", unsynced, 0x02),
      id3Frame(4, "TPE1", textPayload(3, "A Terceira Lâmina")),
      id3Frame(4, "TDRC", textPayload(3, "2006-12-30")),
      id3Frame(4, "TRCK", textPayload(3, "3/12")),
    ];
    const body = b(...frames);
    const ext = b(synchsafe(6), Buffer.from([1, 0]));
    const v24 = b(ascii("ID3"), Buffer.from([4, 0, 0x40]), synchsafe(ext.length + body.length), ext, body);
    inTemp("v24.mp3", b(v24, xing), (path) => {
      const tags = readAudioTags(path);
      assert.equal(tags?.title, "Zÿé".replace("ÿ", "\u00ff"));
      assert.equal(tags?.artist, "A Terceira Lâmina");
      assert.equal(tags?.year, 2006);
      assert.equal(tags?.track, 3);
    });
  });

  it("reads MPEG 1 and 2.5 mono/stereo durations from Xing, VBRI and the bit rate", () => {
    inTemp("vbri.mp3", vbriFrame(100), (path) => {
      close(readAudioTags(path)?.duration ?? 0, (100 * 1152) / 44100);
    });
    inTemp("mpeg25.mp3", mpeg25MonoXingFrame(100), (path) => {
      close(readAudioTags(path)?.duration ?? 0, (100 * 576) / 11025);
    });
    const frames: Buffer[] = [];
    for (let i = 0; i < 10; i += 1) frames.push(mp3Frame(3, 9, 0, 0));
    inTemp("cbr.mp3", b(...frames), (path) => {
      close(readAudioTags(path)?.duration ?? 0, (frames[0]?.length ?? 0) * 10 * 8 / 128000);
    });
  });

  it("reads FLAC STREAMINFO, VORBIS_COMMENT and the front PICTURE, with the first as fallback", () => {
    inTemp("tags.flac", flacTagsFile(), (path) => {
      const tags = readAudioTags(path);
      expectCeu(tags);
      close(tags?.duration ?? 0, 2);
      assert.equal(tags?.hasImage, true);
      assert.deepEqual([...(readEmbeddedPicture(path) ?? [])], [0x89, 0x50, 0x4e, 0x47]);
    });
    const other = Buffer.from([9, 9]);
    const front = Buffer.from([7, 7, 7]);
    const bytes = flacFile([
      flacBlock(0, streamInfo(48000, 72000)),
      flacBlock(6, pictureBlock(4, "image/png", other)),
      flacBlock(6, pictureBlock(3, "image/jpeg", front), true),
    ]);
    inTemp("pictures.flac", bytes, (path) => {
      close(readAudioTags(path)?.duration ?? 0, 1.5);
      assert.deepEqual([...(readEmbeddedPicture(path) ?? [])], [...front]);
    });
  });

  it("reads Ogg Vorbis comments across pages and the last granule, and Opus at 48 kHz minus pre-skip", () => {
    inTemp("song.ogg", oggVorbisFile(), (path) => {
      const tags = readAudioTags(path);
      expectCeu(tags);
      close(tags?.duration ?? 0, 2);
    });
    inTemp("song.opus", oggOpusFile(), (path) => {
      const tags = readAudioTags(path);
      expectCeu(tags);
      close(tags?.duration ?? 0, 2);
      assert.equal(tags?.hasImage, true);
      assert.deepEqual([...(readEmbeddedPicture(path) ?? [])], [1, 2, 3, 4]);
    });
  });

  it("reads M4A moov/mvhd and udta/meta/ilst after mdat", () => {
    inTemp("song.m4a", m4aFile(), (path) => {
      const tags = readAudioTags(path);
      expectCeu(tags);
      close(tags?.duration ?? 0, 2.5);
      assert.equal(tags?.hasImage, true);
      assert.deepEqual([...(readEmbeddedPicture(path) ?? [])], [0xff, 0xd8, 0xff, 0xd9]);
    });
  });

  it("reads WAV fmt, data and LIST INFO", () => {
    inTemp("song.wav", wavFile(), (path) => {
      const tags = readAudioTags(path);
      assert.ok(tags !== null);
      assert.equal(tags.title, "Zé Ramalho");
      assert.equal(tags.artist, "A Terceira Lâmina");
      assert.equal(tags.albumArtist, "");
      assert.equal(tags.album, "A Terceira Lâmina");
      assert.equal(tags.year, 2006);
      assert.equal(tags.track, 3);
      close(tags.duration, 2);
      assert.equal(tags.hasImage, false);
    });
  });

  it("decodes Latin-1 bytes in 0x80-0x9F as Windows-1252", () => {
    const title = b(Buffer.from([0]), Buffer.from([0x5a, 0xe9, 0x20, 0x92, 0x20, 0x93, 0x80]));
    inTemp("cp1252.mp3", id3Tag(3, [id3Frame(3, "TIT2", title)]), (path) => {
      assert.equal(readAudioTags(path)?.title, "Zé ’ “€");
    });
  });

  it("never throws on zero files, truncated files or absurd length fields", () => {
    const zeros = Buffer.alloc(4096);
    inTemp("zeros.flac", zeros, (path) => {
      assert.equal(readAudioTags(path), null);
      assert.equal(readEmbeddedPicture(path), null);
    });
    const truncatedId3 = b(ascii("ID3"), Buffer.from([3, 0, 0]), synchsafe(0x0fffffff), Buffer.alloc(32));
    inTemp("truncated.mp3", truncatedId3, (path) => {
      const tags = readAudioTags(path);
      assert.equal(tags === null || tags.duration === 0, true);
      assert.equal(readEmbeddedPicture(path), null);
    });
    const truncatedFlac = b(ascii("fLaC"), Buffer.from([0x04]), u24(0xffffff), Buffer.alloc(16));
    inTemp("truncated.flac", truncatedFlac, (path) => {
      const tags = readAudioTags(path);
      assert.equal(tags === null || tags.duration === 0, true);
    });
    const absurdFrame = id3Tag(3, [b(ascii("TIT2"), be32(0xffffffff), Buffer.from([0, 0]), Buffer.from([0]), ascii("x"))]);
    inTemp("absurd-frame.mp3", absurdFrame, (path) => {
      const tags = readAudioTags(path);
      assert.equal(tags === null || tags.duration === 0, true);
    });
    const absurdWav = b(ascii("RIFF"), le32(0xffffffff), ascii("WAVE"), ascii("data"), le32(0xffffffff), Buffer.alloc(16));
    inTemp("absurd.wav", absurdWav, (path) => {
      readAudioTags(path);
      readEmbeddedPicture(path);
    });
    const truncatedM4a = b(box("ftyp", Buffer.alloc(8)), be32(0xffffffff), ascii("moov"), Buffer.alloc(16));
    inTemp("absurd.m4a", truncatedM4a, (path) => {
      readAudioTags(path);
    });
  });
});
