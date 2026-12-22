/**
 * @file Tags, duration and embedded art read straight out of an audio file's own headers (MP3,
 * FLAC, Ogg Vorbis/Opus, M4A, WAV), so a library of thousands of songs needs no process per file.
 * Only the parts a format keeps its tags in are read, through openSync/readSync; every length
 * taken from the file is bounded by the file's size, and a file that is not a format this knows,
 * or is too broken to read, answers null instead of throwing.
 */
import { closeSync, openSync, readSync, statSync } from "node:fs";

export interface AudioTags {
  title: string;
  artist: string;
  albumArtist: string;
  album: string;
  year: number;
  track: number;
  duration: number;
  hasImage: boolean;
}

interface Source {
  fd: number;
  size: number;
}

/** The largest picture read out of a file. */
const MAX_PICTURE = 16 * 1024 * 1024;
/** The largest single metadata block read; an absurd length field stops here as well as at the file's size. */
const MAX_READ = 20 * 1024 * 1024;
/** How far after the ID3 tag an MPEG frame is looked for. */
const MAX_FRAME_SCAN = 1024 * 1024;
/** The largest assembled Ogg comment header (a picture can be base64 inside it). */
const MAX_OGG_COMMENT = 32 * 1024 * 1024;

/** Windows-1252 code points for bytes 0x80-0x9F, which a "Latin-1" tag often really holds. */
const CP1252: number[] = [
  0x20ac, 0x81, 0x201a, 0x0192, 0x201e, 0x2026, 0x2020, 0x2021,
  0x02c6, 0x2030, 0x0160, 0x2039, 0x0152, 0x8d, 0x017d, 0x8f,
  0x90, 0x2018, 0x2019, 0x201c, 0x201d, 0x2022, 0x2013, 0x2014,
  0x02dc, 0x2122, 0x0161, 0x203a, 0x0153, 0x9d, 0x017e, 0x0178,
];

const emptyTags = (): AudioTags => ({
  title: "",
  artist: "",
  albumArtist: "",
  album: "",
  year: 0,
  track: 0,
  duration: 0,
  hasImage: false,
});

const withSource = <T>(path: string, read: (source: Source) => T, fallback: T): T => {
  let fd = -1;
  try {
    const info = statSync(path);
    if (!info.isFile() || info.size <= 0) return fallback;
    const source: Source = { fd: openSync(path, "r"), size: info.size };
    fd = source.fd;
    return read(source);
  } catch {
    return fallback;
  } finally {
    if (fd >= 0) {
      try {
        closeSync(fd);
      } catch {
        // The handle is already gone.
      }
    }
  }
};

/** At most `length` bytes from `offset`, clamped to the file, or an empty array. */
const readAt = (source: Source, offset: number, length: number): Uint8Array => {
  if (!(offset >= 0) || !(length > 0) || offset >= source.size) return new Uint8Array(0);
  const want = Math.min(Math.floor(length), source.size - offset, MAX_READ);
  if (!(want > 0)) return new Uint8Array(0);
  const buffer = Buffer.alloc(want);
  let done = 0;
  while (done < want) {
    let got = 0;
    try {
      got = readSync(source.fd, buffer, done, want - done, offset + done);
    } catch {
      break;
    }
    if (!(got > 0)) break;
    done += got;
  }
  return done === want ? buffer : buffer.subarray(0, done);
};

const u16be = (b: Uint8Array, at: number): number => ((b[at] ?? 0) << 8) | (b[at + 1] ?? 0);
const u16le = (b: Uint8Array, at: number): number => (b[at] ?? 0) | ((b[at + 1] ?? 0) << 8);
const u24be = (b: Uint8Array, at: number): number =>
  (b[at] ?? 0) * 0x10000 + (b[at + 1] ?? 0) * 0x100 + (b[at + 2] ?? 0);
const u32be = (b: Uint8Array, at: number): number =>
  (b[at] ?? 0) * 0x1000000 + (b[at + 1] ?? 0) * 0x10000 + (b[at + 2] ?? 0) * 0x100 + (b[at + 3] ?? 0);
const u32le = (b: Uint8Array, at: number): number =>
  (b[at] ?? 0) + (b[at + 1] ?? 0) * 0x100 + (b[at + 2] ?? 0) * 0x10000 + (b[at + 3] ?? 0) * 0x1000000;
const u64be = (b: Uint8Array, at: number): number => u32be(b, at) * 4294967296 + u32be(b, at + 4);
const synchsafe = (b: Uint8Array, at: number): number =>
  ((b[at] ?? 0) & 0x7f) * 0x200000 + ((b[at + 1] ?? 0) & 0x7f) * 0x4000 + ((b[at + 2] ?? 0) & 0x7f) * 0x80 + ((b[at + 3] ?? 0) & 0x7f);

/** A granule position, or -1 for the all-ones "none". */
const granuleAt = (b: Uint8Array, at: number): number => {
  const high = u32le(b, at + 4);
  const low = u32le(b, at);
  if (high >= 0x80000000) return -1;
  return high * 4294967296 + low;
};

const decodeLatin1 = (bytes: Uint8Array, start: number, end: number): string => {
  let text = "";
  const limit = Math.min(end, bytes.length);
  for (let i = Math.max(0, start); i < limit; i += 1) {
    let code = bytes[i] ?? 0;
    if (code >= 0x80 && code <= 0x9f) code = CP1252[code - 0x80] ?? code;
    text += String.fromCharCode(code);
  }
  return text;
};

const decodeUtf16 = (bytes: Uint8Array, start: number, end: number, little: boolean): string => {
  let text = "";
  const limit = Math.min(end, bytes.length);
  for (let i = Math.max(0, start); i + 1 < limit; i += 2) {
    const unit = little ? u16le(bytes, i) : u16be(bytes, i);
    text += String.fromCharCode(unit);
  }
  return text;
};

const decodeUtf8 = (bytes: Uint8Array, start: number, end: number): string => {
  const from = Math.max(0, start);
  const to = Math.min(end, bytes.length);
  if (to <= from) return "";
  return Buffer.from(bytes.subarray(from, to)).toString("utf8");
};

const clean = (value: string): string => {
  const nul = value.indexOf("\u0000");
  const cut = nul >= 0 ? value.slice(0, nul) : value;
  return cut.replace(/\u0000/g, "").trim();
};

const yearIn = (value: string): number => {
  const match = /^(\d{4})/.exec(clean(value));
  return match === null ? 0 : Number(match[1]);
};

const trackIn = (value: string): number => {
  const match = /^(\d+)/.exec(clean(value));
  return match === null ? 0 : Number(match[1]);
};

const setTitle = (tags: AudioTags, value: string): void => {
  const text = clean(value);
  if (text.length > 0 && tags.title.length === 0) tags.title = text;
};

const setArtist = (tags: AudioTags, value: string): void => {
  const text = clean(value);
  if (text.length > 0 && tags.artist.length === 0) tags.artist = text;
};

const setAlbumArtist = (tags: AudioTags, value: string): void => {
  const text = clean(value);
  if (text.length > 0 && tags.albumArtist.length === 0) tags.albumArtist = text;
};

const setAlbum = (tags: AudioTags, value: string): void => {
  const text = clean(value);
  if (text.length > 0 && tags.album.length === 0) tags.album = text;
};

const setYear = (tags: AudioTags, value: string): void => {
  if (tags.year !== 0) return;
  const year = yearIn(value);
  if (year > 0) tags.year = year;
};

const setTrack = (tags: AudioTags, value: string): void => {
  if (tags.track !== 0) return;
  const track = trackIn(value);
  if (track > 0) tags.track = track;
};

/** A Vorbis comment key, normalized to the tag it sets. */
const setComment = (tags: AudioTags, rawKey: string, value: string): void => {
  const key = rawKey.trim().toUpperCase().replace(/[\s_-]/g, "");
  if (key === "TITLE") setTitle(tags, value);
  else if (key === "ARTIST") setArtist(tags, value);
  else if (key === "ALBUMARTIST" || key === "ALBUMARTISTSORT") {
    if (key === "ALBUMARTIST") setAlbumArtist(tags, value);
  } else if (key === "ALBUM") setAlbum(tags, value);
  else if (key === "DATE" || key === "YEAR") setYear(tags, value);
  else if (key === "TRACKNUMBER" || key === "TRACK") setTrack(tags, value);
};

interface PicturePick {
  front: Uint8Array | null;
  first: Uint8Array | null;
}

const offerPicture = (pick: PicturePick, type: number, bytes: Uint8Array | null): void => {
  if (bytes === null || bytes.length === 0 || bytes.length > MAX_PICTURE) return;
  if (type === 3) {
    if (pick.front === null) pick.front = bytes;
  } else if (pick.first === null) {
    pick.first = bytes;
  }
};

const picked = (pick: PicturePick): Uint8Array | null => pick.front ?? pick.first;

/** A FLAC PICTURE block's type and image bytes from `bytes[start, end)`, or null. */
const parsePictureBlock = (bytes: Uint8Array, start: number, end: number): { type: number; data: Uint8Array } | null => {
  const limit = Math.min(end, bytes.length);
  let at = start;
  if (at + 8 > limit) return null;
  const type = u32be(bytes, at);
  const mimeLength = u32be(bytes, at + 4);
  at += 8;
  if (mimeLength > limit - at) return null;
  at += mimeLength;
  if (at + 4 > limit) return null;
  const descLength = u32be(bytes, at);
  at += 4;
  if (descLength > limit - at) return null;
  at += descLength;
  if (at + 20 > limit) return null;
  const dataLength = u32be(bytes, at + 16);
  at += 20;
  if (dataLength === 0 || dataLength > limit - at || dataLength > MAX_PICTURE) return null;
  return { type, data: bytes.subarray(at, at + dataLength) };
};

/** Parse a Vorbis comment header beginning at `offset` (after the "vorbis"/"OpusTags" magic). */
const parseVorbisComments = (bytes: Uint8Array, offset: number, tags: AudioTags, wantPicture: boolean, pick: PicturePick): void => {
  const length = bytes.length;
  let at = offset;
  if (at + 4 > length) return;
  const vendor = u32le(bytes, at);
  at += 4;
  if (vendor > length - at) return;
  at += vendor;
  if (at + 4 > length) return;
  const count = u32le(bytes, at);
  at += 4;
  let parsed = 0;
  while (parsed < count && at + 4 <= length) {
    const size = u32le(bytes, at);
    at += 4;
    if (size === 0 || size > length - at) break;
    const end = at + size;
    const text = decodeUtf8(bytes, at, end);
    at = end;
    parsed += 1;
    const equals = text.indexOf("=");
    if (equals <= 0) continue;
    const key = text.slice(0, equals).trim().toUpperCase();
    const value = text.slice(equals + 1);
    if (key === "METADATA_BLOCK_PICTURE" || key === "COVERART") {
      if (value.trim().length > 0) tags.hasImage = true;
      if (wantPicture && key === "METADATA_BLOCK_PICTURE" && value.length <= Math.ceil(MAX_PICTURE / 3) * 4 + 65536) {
        try {
          const raw = Buffer.from(value.trim(), "base64");
          const picture = parsePictureBlock(raw, 0, raw.length);
          if (picture !== null) offerPicture(pick, picture.type, picture.data);
        } catch {
          // A malformed picture value is ignored; the tags still stand.
        }
      } else if (wantPicture && key === "COVERART" && value.length <= Math.ceil(MAX_PICTURE / 3) * 4 + 65536) {
        try {
          const raw = Buffer.from(value.trim(), "base64");
          offerPicture(pick, 0, raw);
        } catch {
          // Ignored as above.
        }
      }
      continue;
    }
    setComment(tags, key, value);
  }
};

/** The tags and duration of an MPEG audio file. */
const parseMp3 = (source: Source, wantPicture: boolean): { tags: AudioTags; pick: PicturePick } => {
  const tags = emptyTags();
  const pick: PicturePick = { front: null, first: null };
  let audioStart = 0;
  const header = readAt(source, 0, 10);
  if (header.length >= 10 && header[0] === 0x49 && header[1] === 0x44 && header[2] === 0x33) {
    const version = header[3] ?? 0;
    const flags = header[5] ?? 0;
    const size = synchsafe(header, 6);
    const bodyEnd = Math.min(source.size, 10 + size);
    audioStart = bodyEnd + (version === 4 && (flags & 0x10) !== 0 ? 10 : 0);
    if (audioStart > source.size) audioStart = source.size;
    const v22 = version === 2;
    const frameHeader = v22 ? 6 : 10;
    const unsyncTag = (flags & 0x80) !== 0;
    let offset = 10;
    if ((flags & 0x40) !== 0 && version !== 2) {
      const ext = readAt(source, offset, 4);
      if (ext.length >= 4) {
        const extSize = version === 4 ? synchsafe(ext, 0) : u32be(ext, 0);
        const skip = version === 4 ? Math.max(4, extSize) : 4 + extSize;
        offset += skip;
      }
    }
    let guard = 0;
    while (offset + frameHeader <= bodyEnd && guard < 100000) {
      guard += 1;
      let head = readAt(source, offset, frameHeader);
      let headerRaw = frameHeader;
      if (unsyncTag && version !== 4) {
        const read = readUnsync(source, offset, frameHeader, bodyEnd);
        head = read.data;
        headerRaw = read.rawLength;
        if (head.length < frameHeader) break;
      } else if (head.length < frameHeader) {
        break;
      }
      if (head[0] === 0) break;
      let validId = true;
      for (let i = 0; i < (v22 ? 3 : 4); i += 1) {
        const c = head[i] ?? 0;
        const ok = (c >= 0x30 && c <= 0x39) || (c >= 0x41 && c <= 0x5a);
        if (!ok) validId = false;
      }
      if (!validId) break;
      const frameSize = v22 ? u24be(head, 3) : version === 4 ? synchsafe(head, 4) : u32be(head, 4);
      const dataStart = offset + headerRaw;
      if (frameSize <= 0 || dataStart + frameSize > bodyEnd) break;
      let id = "";
      for (let i = 0; i < (v22 ? 3 : 4); i += 1) id += String.fromCharCode(head[i] ?? 0);
      const pictureFrame = v22 ? id === "PIC" : id === "APIC";
      let kind = "";
      if (v22) {
        if (id === "TT2") kind = "title";
        else if (id === "TP1") kind = "artist";
        else if (id === "TP2") kind = "albumArtist";
        else if (id === "TAL") kind = "album";
        else if (id === "TYE") kind = "year";
        else if (id === "TRK") kind = "track";
      } else {
        if (id === "TIT2") kind = "title";
        else if (id === "TPE1") kind = "artist";
        else if (id === "TPE2") kind = "albumArtist";
        else if (id === "TALB") kind = "album";
        else if (id === "TYER" || id === "TDRC") kind = "year";
        else if (id === "TRCK") kind = "track";
      }
      if (pictureFrame) tags.hasImage = true;
      const textFrame = kind.length > 0 && frameSize <= 1024 * 1024;
      const needsData = textFrame || (pictureFrame && wantPicture);
      let data: Uint8Array = new Uint8Array(0);
      let rawLength = frameSize;
      if (needsData) {
        const frameUnsync = version === 4 ? ((head[9] ?? 0) & 0x02) !== 0 || unsyncTag : unsyncTag;
        if (pictureFrame && frameSize > MAX_PICTURE + 65536) {
          // The picture is over the limit: skip it without reading its bytes.
          if (frameUnsync && version !== 4) {
            const skipped = readUnsync(source, dataStart, frameSize, bodyEnd);
            rawLength = skipped.rawLength;
          } else rawLength = frameSize;
        } else if (frameUnsync && version === 4) {
          data = deUnsync(readAt(source, dataStart, frameSize));
          rawLength = frameSize;
        } else if (frameUnsync) {
          const read = readUnsync(source, dataStart, frameSize, bodyEnd);
          data = read.data;
          rawLength = read.rawLength;
        } else {
          data = readAt(source, dataStart, Math.min(frameSize, bodyEnd - dataStart));
          rawLength = frameSize;
        }
        if (kind.length > 0 && data.length > 0) {
          const text = decodeId3Text(data);
          if (kind === "title") setTitle(tags, text);
          else if (kind === "artist") setArtist(tags, text);
          else if (kind === "albumArtist") setAlbumArtist(tags, text);
          else if (kind === "album") setAlbum(tags, text);
          else if (kind === "year") setYear(tags, text);
          else if (kind === "track") setTrack(tags, text);
        } else if (pictureFrame && wantPicture && data.length > 0) {
          const picture = parseApic(data, v22);
          if (picture !== null) offerPicture(pick, picture.type, picture.data);
        }
      } else if (unsyncTag && version !== 4) {
        const skipped = readUnsync(source, dataStart, frameSize, bodyEnd);
        rawLength = skipped.rawLength;
      }
      offset = dataStart + rawLength;
    }
  }
  // ID3v1 sits in the last 128 bytes as the fallback for whatever ID3v2 did not give.
  let audioEnd = source.size;
  if (source.size >= 128) {
    const v1 = readAt(source, source.size - 128, 128);
    if (v1.length === 128 && v1[0] === 0x54 && v1[1] === 0x41 && v1[2] === 0x47) {
      audioEnd = source.size - 128;
      setTitle(tags, decodeLatin1(v1, 3, 33));
      setArtist(tags, decodeLatin1(v1, 33, 63));
      setAlbum(tags, decodeLatin1(v1, 63, 93));
      setYear(tags, decodeLatin1(v1, 93, 97));
      if (v1[125] === 0 && (v1[126] ?? 0) > 0 && tags.track === 0) tags.track = v1[126] ?? 0;
    }
  }
  const duration = mp3Duration(source, audioStart, audioEnd);
  if (duration > 0) tags.duration = duration;
  return { tags, pick };
};

const readUnsync = (source: Source, start: number, decodedLength: number, limit: number): { data: Uint8Array; rawLength: number } => {
  const maxRaw = Math.min(limit - start, source.size - start, decodedLength * 2 + 2, MAX_READ);
  if (maxRaw <= 0) return { data: new Uint8Array(0), rawLength: 0 };
  const raw = readAt(source, start, maxRaw);
  const out = new Uint8Array(Math.min(decodedLength, raw.length));
  let written = 0;
  let i = 0;
  while (i < raw.length && written < decodedLength) {
    const byte = raw[i] ?? 0;
    i += 1;
    if (byte === 0xff && i < raw.length && raw[i] === 0x00) i += 1;
    out[written] = byte;
    written += 1;
  }
  return { data: out.subarray(0, written), rawLength: i };
};

const deUnsync = (raw: Uint8Array): Uint8Array => {
  const out = new Uint8Array(raw.length);
  let written = 0;
  let i = 0;
  while (i < raw.length) {
    const byte = raw[i] ?? 0;
    i += 1;
    if (byte === 0xff && i < raw.length && raw[i] === 0x00) i += 1;
    out[written] = byte;
    written += 1;
  }
  return out.subarray(0, written);
};

const decodeId3Text = (data: Uint8Array): string => {
  if (data.length === 0) return "";
  const encoding = data[0] ?? 0;
  if (encoding === 0) return decodeLatin1(data, 1, data.length);
  if (encoding === 3) return decodeUtf8(data, 1, data.length);
  if (encoding === 1) {
    if (data.length >= 3 && data[1] === 0xff && data[2] === 0xfe) return decodeUtf16(data, 3, data.length, true);
    if (data.length >= 3 && data[1] === 0xfe && data[2] === 0xff) return decodeUtf16(data, 3, data.length, false);
    return decodeUtf16(data, 1, data.length, true);
  }
  return decodeUtf16(data, 1, data.length, false);
};

const parseApic = (data: Uint8Array, v22: boolean): { type: number; data: Uint8Array } | null => {
  if (data.length < 4) return null;
  const encoding = data[0] ?? 0;
  let at = 1;
  let type = 0;
  if (v22) {
    if (data.length < 6) return null;
    at = 4;
    type = data[4] ?? 0;
    at = 5;
  } else {
    while (at < data.length && data[at] !== 0) at += 1;
    if (at >= data.length) return null;
    at += 1;
    if (at >= data.length) return null;
    type = data[at] ?? 0;
    at += 1;
  }
  if (encoding === 1 || encoding === 2) {
    while (at + 1 < data.length && !(data[at] === 0 && data[at + 1] === 0)) at += 2;
    at += 2;
  } else {
    while (at < data.length && data[at] !== 0) at += 1;
    at += 1;
  }
  if (at >= data.length) return null;
  const image = data.subarray(at);
  if (image.length === 0 || image.length > MAX_PICTURE) return null;
  return { type, data: image };
};

const MPEG1_L1 = [0, 32, 64, 96, 128, 160, 192, 224, 256, 288, 320, 352, 384, 416, 448];
const MPEG1_L2 = [0, 32, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 384];
const MPEG1_L3 = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320];
const MPEG2_L1 = [0, 32, 48, 56, 64, 80, 96, 112, 128, 144, 160, 176, 192, 224, 256];
const MPEG2_L23 = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160];

interface MpegFrame {
  offset: number;
  mpeg1: boolean;
  layer: number;
  bitrate: number;
  sampleRate: number;
  samplesPerFrame: number;
  frameLength: number;
  mono: boolean;
}

const mpegFrameAt = (bytes: Uint8Array, at: number, fileOffset: number, fileSize: number): MpegFrame | null => {
  if (at + 4 > bytes.length) return null;
  if (bytes[at] !== 0xff || ((bytes[at + 1] ?? 0) & 0xe0) !== 0xe0) return null;
  const b1 = bytes[at + 1] ?? 0;
  const b2 = bytes[at + 2] ?? 0;
  const b3 = bytes[at + 3] ?? 0;
  const versionBits = (b1 >> 3) & 3;
  const layerBits = (b1 >> 1) & 3;
  const bitrateIndex = (b2 >> 4) & 15;
  const rateIndex = (b2 >> 2) & 3;
  const padding = (b2 >> 1) & 1;
  if (versionBits === 1 || layerBits === 0 || bitrateIndex === 0 || bitrateIndex === 15 || rateIndex === 3) return null;
  const mpeg1 = versionBits === 3;
  const layer = 4 - layerBits;
  let bitrate = 0;
  if (mpeg1) {
    if (layer === 1) bitrate = MPEG1_L1[bitrateIndex] ?? 0;
    else if (layer === 2) bitrate = MPEG1_L2[bitrateIndex] ?? 0;
    else bitrate = MPEG1_L3[bitrateIndex] ?? 0;
  } else {
    if (layer === 1) bitrate = MPEG2_L1[bitrateIndex] ?? 0;
    else bitrate = MPEG2_L23[bitrateIndex] ?? 0;
  }
  const rateTable = mpeg1 ? [44100, 48000, 32000] : versionBits === 2 ? [22050, 24000, 16000] : [11025, 12000, 8000];
  const sampleRate = rateTable[rateIndex] ?? 0;
  if (bitrate <= 0 || sampleRate <= 0) return null;
  let samplesPerFrame = 1152;
  if (layer === 1) samplesPerFrame = 384;
  else if (layer === 3 && !mpeg1) samplesPerFrame = 576;
  let frameLength = 0;
  if (layer === 1) frameLength = (Math.floor((12 * bitrate * 1000) / sampleRate) + padding) * 4;
  else if (layer === 3 && !mpeg1) frameLength = Math.floor((72 * bitrate * 1000) / sampleRate) + padding;
  else frameLength = Math.floor((144 * bitrate * 1000) / sampleRate) + padding;
  if (frameLength <= 0 || fileOffset + frameLength > fileSize) return null;
  const channelMode = (b3 >> 6) & 3;
  return {
    offset: fileOffset,
    mpeg1,
    layer,
    bitrate: bitrate * 1000,
    sampleRate,
    samplesPerFrame,
    frameLength,
    mono: channelMode === 3,
  };
};

const findMpegFrame = (source: Source, start: number, end: number): MpegFrame | null => {
  const limit = Math.min(end, start + MAX_FRAME_SCAN);
  const chunkSize = 4096;
  let offset = start;
  while (offset + 4 <= limit) {
    const length = Math.min(chunkSize, limit - offset);
    const chunk = readAt(source, offset, length);
    if (chunk.length < 4) return null;
    for (let i = 0; i + 4 <= chunk.length; i += 1) {
      if (chunk[i] !== 0xff) continue;
      const frame = mpegFrameAt(chunk, i, offset + i, source.size);
      if (frame !== null) return frame;
    }
    if (offset + length >= limit || chunk.length < length) break;
    offset += length - 3;
  }
  return null;
};

const mp3Duration = (source: Source, start: number, end: number): number => {
  const frame = findMpegFrame(source, start, end);
  if (frame === null) return 0;
  const side = frame.mpeg1 ? (frame.mono ? 17 : 32) : frame.mono ? 9 : 17;
  const xingAt = frame.offset + 4 + side;
  const xing = readAt(source, xingAt, 16);
  if (xing.length >= 8 && ((xing[0] === 0x58 && xing[1] === 0x69 && xing[2] === 0x6e && xing[3] === 0x67) || (xing[0] === 0x49 && xing[1] === 0x6e && xing[2] === 0x66 && xing[3] === 0x6f))) {
    const flags = u32be(xing, 4);
    if ((flags & 1) !== 0 && xing.length >= 12) {
      const frames = u32be(xing, 8);
      if (frames > 0) return (frames * frame.samplesPerFrame) / frame.sampleRate;
    }
  }
  const vbri = readAt(source, frame.offset + 36, 18);
  if (vbri.length >= 18 && vbri[0] === 0x56 && vbri[1] === 0x42 && vbri[2] === 0x52 && vbri[3] === 0x49) {
    const frames = u32be(vbri, 14);
    if (frames > 0) return (frames * frame.samplesPerFrame) / frame.sampleRate;
  }
  const audioBytes = Math.max(0, end - frame.offset);
  return (audioBytes * 8) / frame.bitrate;
};

/** FLAC metadata: STREAMINFO, VORBIS_COMMENT and PICTURE. */
const parseFlac = (source: Source, wantPicture: boolean): { tags: AudioTags; pick: PicturePick } | null => {
  const magic = readAt(source, 0, 4);
  if (magic.length < 4 || magic[0] !== 0x66 || magic[1] !== 0x4c || magic[2] !== 0x61 || magic[3] !== 0x43) return null;
  const tags = emptyTags();
  const pick: PicturePick = { front: null, first: null };
  let sampleRate = 0;
  let totalSamples = 0;
  let offset = 4;
  let guard = 0;
  while (offset + 4 <= source.size && guard < 100000) {
    guard += 1;
    const head = readAt(source, offset, 4);
    if (head.length < 4) break;
    const last = ((head[0] ?? 0) & 0x80) !== 0;
    const type = (head[0] ?? 0) & 0x7f;
    const length = u24be(head, 1);
    const start = offset + 4;
    const available = Math.max(0, Math.min(length, source.size - start));
    if (type === 0 && available >= 34) {
      const info = readAt(source, start, 34);
      if (info.length >= 18) {
        sampleRate = (info[10] ?? 0) * 0x1000 + (info[11] ?? 0) * 0x10 + ((info[12] ?? 0) >> 4);
        const high = (info[13] ?? 0) & 0x0f;
        totalSamples = high * 4294967296 + u32be(info, 14);
      }
    } else if (type === 4 && available > 0) {
      const block = readAt(source, start, available);
      if (block.length > 0) parseVorbisComments(block, 0, tags, wantPicture, pick);
    } else if (type === 6) {
      if (available > 0) tags.hasImage = true;
      if (wantPicture && available > 0 && available <= MAX_PICTURE + 65536) {
        const block = readAt(source, start, available);
        const picture = parsePictureBlock(block, 0, block.length);
        if (picture !== null) offerPicture(pick, picture.type, picture.data);
      }
    }
    offset = start + length;
    if (last || length === 0 && start >= source.size) break;
    if (length === 0) continue;
  }
  if (sampleRate > 0 && totalSamples > 0) tags.duration = totalSamples / sampleRate;
  return { tags, pick };
};

/** Concatenate packet fragments. */
const joinParts = (parts: Uint8Array[], length: number): Uint8Array => {
  if (parts.length === 1 && parts[0] !== undefined) return parts[0];
  const out = Buffer.alloc(Math.max(0, length));
  let at = 0;
  for (const part of parts) {
    if (at + part.length > out.length) break;
    out.set(part, at);
    at += part.length;
  }
  return out.subarray(0, at);
};

interface OggInfo {
  comments: Uint8Array | null;
  sampleRate: number;
  preSkip: number;
  opus: boolean;
}

const parseOggPackets = (source: Source): OggInfo => {
  const info: OggInfo = { comments: null, sampleRate: 0, preSkip: 0, opus: false };
  let offset = 0;
  let packetIndex = 0;
  let parts: Uint8Array[] = [];
  let partsLength = 0;
  let guard = 0;
  while (offset + 27 <= source.size && packetIndex < 2 && guard < 200000) {
    guard += 1;
    const head = readAt(source, offset, 27);
    if (head.length < 27) break;
    if (!(head[0] === 0x4f && head[1] === 0x67 && head[2] === 0x67 && head[3] === 0x53 && head[4] === 0)) break;
    const segmentCount = head[26] ?? 0;
    if (offset + 27 + segmentCount > source.size) break;
    const table = readAt(source, offset + 27, segmentCount);
    if (table.length < segmentCount) break;
    let payloadLength = 0;
    for (let i = 0; i < segmentCount; i += 1) payloadLength += table[i] ?? 0;
    const payloadStart = offset + 27 + segmentCount;
    const available = Math.max(0, Math.min(payloadLength, source.size - payloadStart));
    const payload = available > 0 ? readAt(source, payloadStart, available) : new Uint8Array(0);
    let at = 0;
    let stop = false;
    for (let i = 0; i < segmentCount; i += 1) {
      const lacing = table[i] ?? 0;
      const take = Math.min(lacing, Math.max(0, payload.length - at));
      if (take > 0) {
        parts.push(payload.subarray(at, at + take));
        partsLength += take;
      }
      at += take;
      if (partsLength > MAX_OGG_COMMENT) {
        stop = true;
        break;
      }
      if (lacing < 255) {
        const packet = joinParts(parts, partsLength);
        parts = [];
        partsLength = 0;
        if (packetIndex === 0) {
          if (packet.length >= 16 && packet[0] === 1 && packet[1] === 0x76 && packet[2] === 0x6f && packet[3] === 0x72) {
            info.sampleRate = u32le(packet, 12);
          } else if (packet.length >= 12 && packet[0] === 0x4f && packet[1] === 0x70 && packet[2] === 0x75 && packet[3] === 0x73 && packet[4] === 0x48 && packet[5] === 0x65 && packet[6] === 0x61 && packet[7] === 0x64) {
            info.opus = true;
            info.preSkip = u16le(packet, 10);
          }
        } else if (packetIndex === 1) {
          info.comments = packet;
        }
        packetIndex += 1;
        if (packetIndex >= 2) break;
      } else if (take < lacing) {
        stop = true;
        break;
      }
    }
    offset = payloadStart + payloadLength;
    if (stop) break;
  }
  return info;
};

const lastOggGranule = (source: Source): number => {
  const windowLength = Math.min(source.size, 131072);
  if (windowLength < 27) return -1;
  const start = source.size - windowLength;
  const tail = readAt(source, start, windowLength);
  for (let i = tail.length - 27; i >= 0; i -= 1) {
    if (!(tail[i] === 0x4f && tail[i + 1] === 0x67 && tail[i + 2] === 0x67 && tail[i + 3] === 0x53 && tail[i + 4] === 0)) continue;
    const segments = tail[i + 26] ?? 0;
    if (i + 27 + segments > tail.length) continue;
    let payload = 0;
    for (let j = 0; j < segments; j += 1) payload += tail[i + 27 + j] ?? 0;
    if (i + 27 + segments + payload !== tail.length) continue;
    return granuleAt(tail, i + 6);
  }
  return -1;
};

const parseOgg = (source: Source, wantPicture: boolean): { tags: AudioTags; pick: PicturePick } | null => {
  const magic = readAt(source, 0, 4);
  if (magic.length < 4 || magic[0] !== 0x4f || magic[1] !== 0x67 || magic[2] !== 0x67 || magic[3] !== 0x53) return null;
  const tags = emptyTags();
  const pick: PicturePick = { front: null, first: null };
  const info = parseOggPackets(source);
  if (info.comments !== null) {
    if (info.opus) {
      if (info.comments.length >= 8 && info.comments[0] === 0x4f && info.comments[1] === 0x70 && info.comments[2] === 0x75 && info.comments[3] === 0x73 && info.comments[4] === 0x54 && info.comments[5] === 0x61 && info.comments[6] === 0x67 && info.comments[7] === 0x73) {
        parseVorbisComments(info.comments, 8, tags, wantPicture, pick);
      }
    } else if (info.comments.length >= 7 && info.comments[0] === 3 && info.comments[1] === 0x76 && info.comments[2] === 0x6f && info.comments[3] === 0x72 && info.comments[4] === 0x62 && info.comments[5] === 0x69 && info.comments[6] === 0x73) {
      parseVorbisComments(info.comments, 7, tags, wantPicture, pick);
    }
  }
  const granule = lastOggGranule(source);
  if (granule >= 0) {
    if (info.opus) tags.duration = Math.max(0, granule - info.preSkip) / 48000;
    else if (info.sampleRate > 0) tags.duration = granule / info.sampleRate;
  }
  return { tags, pick };
};

interface Box {
  type: string;
  bodyStart: number;
  end: number;
  next: number;
}

const boxAt = (source: Source, offset: number, limit: number): Box | null => {
  if (offset + 8 > limit || offset + 8 > source.size) return null;
  const head = readAt(source, offset, 16);
  if (head.length < 8) return null;
  let size = u32be(head, 0);
  const type = decodeLatin1(head, 4, 8);
  let headerLength = 8;
  if (size === 1) {
    if (head.length < 16 || offset + 16 > limit) return null;
    size = u64be(head, 8);
    headerLength = 16;
  } else if (size === 0) {
    size = limit - offset;
  }
  if (!(size >= headerLength) || !Number.isFinite(size)) return null;
  let end = offset + size;
  if (end > limit) end = limit;
  if (end > source.size) end = source.size;
  if (end <= offset) return null;
  return { type, bodyStart: offset + headerLength, end, next: end };
};

interface M4aContext {
  source: Source;
  tags: AudioTags;
  pick: PicturePick;
  wantPicture: boolean;
}

const readMvhd = (ctx: M4aContext, start: number, end: number): void => {
  const body = readAt(ctx.source, start, Math.min(32, end - start));
  if (body.length < 20) return;
  const version = body[0] ?? 0;
  let timescale = 0;
  let duration = 0;
  if (version === 1) {
    if (body.length < 32) return;
    timescale = u32be(body, 20);
    duration = u64be(body, 24);
  } else {
    timescale = u32be(body, 12);
    duration = u32be(body, 16);
  }
  if (timescale > 0 && duration > 0) ctx.tags.duration = duration / timescale;
};

const readIlstItem = (ctx: M4aContext, type: string, start: number, end: number): void => {
  let offset = start;
  while (offset + 8 <= end) {
    const box = boxAt(ctx.source, offset, end);
    if (box === null) break;
    if (box.type === "data") {
      const dataStart = box.bodyStart + 8;
      if (dataStart > box.end) break;
      const length = box.end - dataStart;
      const typeIndicator = u32be(readAt(ctx.source, box.bodyStart, 4), 0);
      if (type === "trkn" && length >= 4) {
        const bytes = readAt(ctx.source, dataStart, Math.min(8, length));
        if (bytes.length >= 4 && ctx.tags.track === 0) {
          const track = u16be(bytes, 2);
          if (track > 0) ctx.tags.track = track;
        }
      } else if (type === "covr") {
        if (length > 0) ctx.tags.hasImage = true;
        if (ctx.wantPicture && length > 0 && length <= MAX_PICTURE) {
          const bytes = readAt(ctx.source, dataStart, length);
          offerPicture(ctx.pick, 0, bytes);
        }
      } else if (length > 0 && length <= 65536) {
        const bytes = readAt(ctx.source, dataStart, length);
        const text = typeIndicator === 2 ? decodeUtf16(bytes, 0, bytes.length, false) : decodeUtf8(bytes, 0, bytes.length);
        if (type === "\u00a9nam") setTitle(ctx.tags, text);
        else if (type === "\u00a9ART") setArtist(ctx.tags, text);
        else if (type === "aART") setAlbumArtist(ctx.tags, text);
        else if (type === "\u00a9alb") setAlbum(ctx.tags, text);
        else if (type === "\u00a9day") setYear(ctx.tags, text);
      }
      break;
    }
    if (box.next <= offset) break;
    offset = box.next;
  }
};

const visitM4a = (ctx: M4aContext, start: number, end: number, depth: number): void => {
  if (depth > 8) return;
  let offset = start;
  let guard = 0;
  while (offset + 8 <= end && guard < 100000) {
    guard += 1;
    const box = boxAt(ctx.source, offset, end);
    if (box === null) break;
    if (box.type === "mvhd") readMvhd(ctx, box.bodyStart, box.end);
    else if (box.type === "ilst") {
      let item = box.bodyStart;
      while (item + 8 <= box.end) {
        const entry = boxAt(ctx.source, item, box.end);
        if (entry === null) break;
        readIlstItem(ctx, entry.type, entry.bodyStart, entry.end);
        if (entry.next <= item) break;
        item = entry.next;
      }
    } else if (box.type === "meta") {
      visitM4a(ctx, box.bodyStart + 4, box.end, depth + 1);
    } else if (box.type === "udta" || box.type === "moov") {
      visitM4a(ctx, box.bodyStart, box.end, depth + 1);
    }
    if (box.next <= offset) break;
    offset = box.next;
  }
};

const parseM4a = (source: Source, wantPicture: boolean): { tags: AudioTags; pick: PicturePick } | null => {
  const head = readAt(source, 0, 12);
  if (head.length < 8) return null;
  const first = decodeLatin1(head, 4, 8);
  if (first !== "ftyp" && first !== "moov" && first !== "free" && first !== "wide") {
    if (!(head.length >= 8 && head[4] === 0x66 && head[5] === 0x74 && head[6] === 0x79 && head[7] === 0x70)) return null;
  }
  const ctx: M4aContext = { source, tags: emptyTags(), pick: { front: null, first: null }, wantPicture };
  let offset = 0;
  let guard = 0;
  while (offset + 8 <= source.size && guard < 100000) {
    guard += 1;
    const box = boxAt(source, offset, source.size);
    if (box === null) break;
    if (box.type === "moov") visitM4a(ctx, box.bodyStart, box.end, 0);
    if (box.next <= offset) break;
    offset = box.next;
  }
  return { tags: ctx.tags, pick: ctx.pick };
};

const parseWav = (source: Source): { tags: AudioTags; pick: PicturePick } | null => {
  const head = readAt(source, 0, 12);
  if (head.length < 12) return null;
  if (!(head[0] === 0x52 && head[1] === 0x49 && head[2] === 0x46 && head[3] === 0x46 && head[8] === 0x57 && head[9] === 0x41 && head[10] === 0x56 && head[11] === 0x45)) return null;
  const tags = emptyTags();
  const pick: PicturePick = { front: null, first: null };
  let byteRate = 0;
  let dataSize = 0;
  let offset = 12;
  let guard = 0;
  while (offset + 8 <= source.size && guard < 100000) {
    guard += 1;
    const chunk = readAt(source, offset, 8);
    if (chunk.length < 8) break;
    const id = decodeLatin1(chunk, 0, 4);
    const declared = u32le(chunk, 4);
    const start = offset + 8;
    const size = Math.min(declared, source.size - start);
    if (id === "fmt " && size >= 16) {
      const fmt = readAt(source, start, 16);
      if (fmt.length >= 16) byteRate = u32le(fmt, 8);
    } else if (id === "data") {
      if (dataSize === 0) dataSize = size;
    } else if (id === "LIST" && size >= 4) {
      const listType = readAt(source, start, 4);
      if (listType.length === 4 && listType[0] === 0x49 && listType[1] === 0x4e && listType[2] === 0x46 && listType[3] === 0x4f) {
        let sub = start + 4;
        const listEnd = start + size;
        let subGuard = 0;
        while (sub + 8 <= listEnd && subGuard < 10000) {
          subGuard += 1;
          const subHead = readAt(source, sub, 8);
          if (subHead.length < 8) break;
          const subId = decodeLatin1(subHead, 0, 4);
          const subDeclared = u32le(subHead, 4);
          const subStart = sub + 8;
          const subSize = Math.min(subDeclared, Math.max(0, listEnd - subStart));
          if (subSize > 0 && subSize <= 65536) {
            const raw = readAt(source, subStart, subSize);
            const text = decodeLatin1(raw, 0, raw.length);
            if (subId === "INAM") setTitle(tags, text);
            else if (subId === "IART") setArtist(tags, text);
            else if (subId === "IPRD" || subId === "IALB") setAlbum(tags, text);
            else if (subId === "ICRD") setYear(tags, text);
            else if (subId === "ITRK" || subId === "IPRT") setTrack(tags, text);
          }
          const advance = 8 + subDeclared + (subDeclared & 1);
          if (advance <= 0) break;
          sub += advance;
        }
      }
    }
    const advance = 8 + declared + (declared & 1);
    if (advance <= 0) break;
    offset += advance;
    if (offset <= start) break;
  }
  if (byteRate > 0 && dataSize > 0) tags.duration = dataSize / byteRate;
  return { tags, pick };
};

const formatOf = (source: Source): string => {
  const head = readAt(source, 0, 12);
  if (head.length >= 3 && head[0] === 0x49 && head[1] === 0x44 && head[2] === 0x33) return "mp3";
  if (head.length >= 4 && head[0] === 0x66 && head[1] === 0x4c && head[2] === 0x61 && head[3] === 0x43) return "flac";
  if (head.length >= 4 && head[0] === 0x4f && head[1] === 0x67 && head[2] === 0x67 && head[3] === 0x53) return "ogg";
  if (head.length >= 12 && head[0] === 0x52 && head[1] === 0x49 && head[2] === 0x46 && head[3] === 0x46 && head[8] === 0x57 && head[9] === 0x41 && head[10] === 0x56 && head[11] === 0x45) return "wav";
  if (head.length >= 8 && head[4] === 0x66 && head[5] === 0x74 && head[6] === 0x79 && head[7] === 0x70) return "m4a";
  if (head.length >= 8 && head[4] === 0x6d && head[5] === 0x6f && head[6] === 0x6f && head[7] === 0x76) return "m4a";
  if (head.length >= 2 && head[0] === 0xff && ((head[1] ?? 0) & 0xe0) === 0xe0) return "mp3";
  // Some encoders leave zero padding or junk before the first frame.
  if (head.length >= 2 && findMpegFrame(source, 0, source.size) !== null) return "mp3";
  return "";
};

/** Read the tags and duration of an audio file, or null when its format cannot be read. */
export const readAudioTags = (path: string): AudioTags | null =>
  withSource(
    path,
    (source) => {
      const format = formatOf(source);
      if (format === "mp3") return parseMp3(source, false).tags;
      if (format === "flac") {
        const parsed = parseFlac(source, false);
        return parsed === null ? null : parsed.tags;
      }
      if (format === "ogg") {
        const parsed = parseOgg(source, false);
        return parsed === null ? null : parsed.tags;
      }
      if (format === "m4a") {
        const parsed = parseM4a(source, false);
        return parsed === null ? null : parsed.tags;
      }
      if (format === "wav") {
        const parsed = parseWav(source);
        return parsed === null ? null : parsed.tags;
      }
      return null;
    },
    null,
  );

/** The front cover's bytes, else the first embedded picture, or null; pictures over 16 MB are ignored. */
export const readEmbeddedPicture = (path: string): Uint8Array | null =>
  withSource(
    path,
    (source) => {
      const format = formatOf(source);
      if (format === "mp3") return picked(parseMp3(source, true).pick);
      if (format === "flac") {
        const parsed = parseFlac(source, true);
        return parsed === null ? null : picked(parsed.pick);
      }
      if (format === "ogg") {
        const parsed = parseOgg(source, true);
        return parsed === null ? null : picked(parsed.pick);
      }
      if (format === "m4a") {
        const parsed = parseM4a(source, true);
        return parsed === null ? null : picked(parsed.pick);
      }
      return null;
    },
    null,
  );
