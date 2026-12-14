/**
 * The worker as a media host: a blob goes up with the device key and comes
 * back as a public URL Instagram can fetch, until the worker's TTL runs out or
 * the upload is released. The Instagram token stays on the worker.
 */

import { InstagramError } from "../errors.js";

/** @import { FetchLike, HostedMedia, InstagramErrorKind, MediaHost, MediaHostOptions } from "../types.ts" */

/** @type {ReadonlyMap<number, InstagramErrorKind>} */
const STATUS_KINDS = new Map([
  [413, "media-size"],
  [415, "media-format"],
]);

/** @param {string} serverUrl @returns {string} */
const baseOf = (serverUrl) => {
  const base = String(serverUrl ?? "").trim().replace(/\/+$/, "");
  if (!base)
    throw new InstagramError("No media host is configured: set the Instagram worker URL in Posts.", {
      kind: "params",
      retryable: false,
    });
  return base;
};

/** @param {string} key @returns {string} */
const keyPath = (key) => key.split("/").map(encodeURIComponent).join("/");

/** @param {Response} res @returns {Promise<Record<string, unknown>>} */
const readJson = async (res) => {
  try {
    const body = await res.json();
    return body && typeof body === "object" ? body : {};
  } catch {
    return {};
  }
};

/** @param {FetchLike} fetch @param {string} base @param {string} key @param {string} mediaKey @returns {Promise<void>} */
const release = async (fetch, base, key, mediaKey) => {
  try {
    await fetch(`${base}/media/${keyPath(mediaKey)}`, { method: "DELETE", headers: { Authorization: `Bearer ${key}` } });
  } catch {}
};

/**
 * A `MediaHost` over the worker's `POST /media`.
 * @param {MediaHostOptions} options
 * @returns {MediaHost}
 */
export const createWorkerMediaHost = ({ serverUrl, key, fetch = /** @type {FetchLike} */ (globalThis.fetch) }) => {
  const base = baseOf(serverUrl);
  return {
    async host(blob, { accountId, mime, name }) {
      /** @type {Record<string, string>} */
      const headers = {
        Authorization: `Bearer ${key}`,
        "Content-Type": mime,
        "X-Instagram-Account": accountId,
      };
      if (name) headers["X-File-Name"] = encodeURIComponent(name);
      const res = await fetch(`${base}/media`, { method: "POST", headers, body: blob });
      const body = await readJson(res);
      if (!res.ok) {
        const message = typeof body.error === "string" && body.error ? body.error : `The media upload failed with HTTP ${res.status}.`;
        const kind = STATUS_KINDS.get(res.status);
        throw new InstagramError(message, { status: res.status, ...(kind ? { kind, retryable: false } : {}) });
      }
      const { key: mediaKey, url, expiresAt } = body;
      if (typeof mediaKey !== "string" || typeof url !== "string")
        throw new InstagramError("The media host answered without the uploaded file's key and url.", {
          status: res.status,
          kind: "unknown",
          retryable: false,
        });
      /** @type {HostedMedia} */
      const hosted = {
        url,
        key: mediaKey,
        expiresAt: typeof expiresAt === "string" ? expiresAt : "",
        release: () => release(fetch, base, key, mediaKey),
      };
      return hosted;
    },
    release: (keys) => releaseHosted({ serverUrl, key, fetch }, keys),
  };
};

/**
 * Release uploads by key, for a holder that kept only the keys.
 * @param {MediaHostOptions} options
 * @param {readonly string[]} keys
 * @returns {Promise<void>}
 */
export const releaseHosted = async ({ serverUrl, key, fetch = /** @type {FetchLike} */ (globalThis.fetch) }, keys) => {
  if (!keys.length) return;
  const base = baseOf(serverUrl);
  await Promise.all(keys.map((mediaKey) => release(fetch, base, key, mediaKey)));
};
