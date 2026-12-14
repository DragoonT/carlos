/**
 * @file The in-memory `R2Bucket` the local mode shares: the tool server puts
 * uploaded media into it and the `/_instagram` mount reads it back, both
 * through this one module instance. Keys, byte ranges, metadata and the TTL
 * fields follow the Worker's R2 use, so the handler serves from it unchanged.
 */

/** @import { R2Bucket, R2ListedObject, R2ObjectBody } from "../types.ts" */

/**
 * @param {ReadableStream<Uint8Array> | ArrayBuffer | Uint8Array} value
 * @returns {Promise<Uint8Array>}
 */
const bytesOf = async (value) => {
  if (value instanceof Uint8Array) return value.slice();
  if (value instanceof ArrayBuffer) return new Uint8Array(value.slice(0));
  return new Uint8Array(await new Response(value).arrayBuffer());
};

/** @param {Uint8Array} bytes @returns {Promise<string>} */
const etagOf = async (bytes) =>
  `"${Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", new Uint8Array(bytes))), (byte) => byte.toString(16).padStart(2, "0")).slice(0, 32).join("")}"`;

/** @param {Uint8Array} bytes @param {number} offset @param {number} length */
const streamOf = (bytes, offset, length) =>
  new Blob([bytes.slice(offset, offset + length)]).stream();

/**
 * A fresh, empty bucket. `now` stamps `uploaded` on every write.
 * @param {{ now?: () => number }} [options]
 * @returns {R2Bucket & { keys(): string[]; clear(): void }}
 */
export const createMemoryBucket = ({ now = Date.now } = {}) => {
  /** @type {Map<string, { bytes: Uint8Array, etag: string, uploaded: Date, httpMetadata: { contentType?: string }, customMetadata: Record<string, string> }>} */
  const objects = new Map();

  /** @param {string} key @returns {R2ObjectBody | null} */
  const describe = (key) => {
    const entry = objects.get(key);
    if (!entry) return null;
    return {
      body: null,
      httpMetadata: { ...entry.httpMetadata },
      httpEtag: entry.etag,
      size: entry.bytes.length,
      customMetadata: { ...entry.customMetadata },
    };
  };

  return {
    async put(key, value, options = {}) {
      const bytes = await bytesOf(value);
      objects.set(key, {
        bytes,
        etag: await etagOf(bytes),
        uploaded: new Date(now()),
        httpMetadata: { ...options.httpMetadata },
        customMetadata: { ...options.customMetadata },
      });
      return describe(key);
    },
    async get(key, options = {}) {
      const entry = objects.get(key);
      const meta = describe(key);
      if (!entry || !meta) return null;
      const offset = options.range ? options.range.offset : 0;
      const length = options.range?.length === undefined ? entry.bytes.length - offset : Math.min(options.range.length, entry.bytes.length - offset);
      return { ...meta, body: streamOf(entry.bytes, offset, Math.max(0, length)) };
    },
    async head(key) {
      return describe(key);
    },
    async delete(keys) {
      for (const key of [keys].flat()) objects.delete(key);
    },
    async list(options = {}) {
      const limit = Math.max(1, Math.min(options.limit ?? 1000, 1000));
      const after = options.cursor ?? "";
      const matching = [...objects.keys()]
        .filter((key) => key.startsWith(options.prefix ?? "") && key > after)
        .sort();
      const page = matching.slice(0, limit);
      const include = new Set(options.include ?? []);
      const truncated = matching.length > limit;
      return {
        objects: page.map((key) => {
          const entry = /** @type {NonNullable<ReturnType<typeof objects.get>>} */ (objects.get(key));
          /** @type {R2ListedObject} */
          const listed = { key, uploaded: entry.uploaded };
          if (include.has("customMetadata")) listed.customMetadata = { ...entry.customMetadata };
          return listed;
        }),
        truncated,
        cursor: truncated ? page[page.length - 1] : undefined,
      };
    },
    keys() {
      return [...objects.keys()].sort();
    },
    clear() {
      objects.clear();
    },
  };
};

/** The one bucket both the tool server and the mount import. */
export const mediaBucket = createMemoryBucket();

/** Empty the shared bucket between runs, as a test does. */
export const clearMediaBucket = () => mediaBucket.clear();
