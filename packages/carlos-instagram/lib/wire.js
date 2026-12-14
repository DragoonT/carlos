/**
 * @file The publish request as the page posts it to the tool server: each blob
 * becomes base64 so the request is JSON, and the server turns it back into a
 * Blob before the pipeline hosts it. A `url` item crosses as it is.
 */

/** @import { PublishItem, PublishRequest, WirePublishItem, WirePublishRequest } from "../types.ts" */

const CHUNK = 0x8000;

/** @param {Uint8Array} bytes @returns {string} */
const toBase64 = (bytes) => {
  let binary = "";
  for (let at = 0; at < bytes.length; at += CHUNK) binary += String.fromCharCode(...bytes.subarray(at, at + CHUNK));
  return btoa(binary);
};

/** @param {string} value @param {string} type @returns {Blob} */
const blobFromBase64 = (value, type) => {
  const binary = atob(value);
  const buffer = new ArrayBuffer(binary.length);
  const bytes = new Uint8Array(buffer);
  for (let at = 0; at < binary.length; at += 1) bytes[at] = binary.charCodeAt(at);
  return new Blob([buffer], { type });
};

/** @param {Blob} blob @returns {Promise<string>} */
const blobToBase64 = async (blob) => toBase64(new Uint8Array(await blob.arrayBuffer()));

/** @param {Blob & { name?: unknown }} blob @returns {string} */
const nameOf = (blob) => (typeof blob.name === "string" ? blob.name : "");

/** @param {PublishItem} item @returns {Promise<WirePublishItem>} */
const encodeItem = async (item) => {
  /** @type {WirePublishItem} */
  const wire = {
    ...(item.url ? { url: item.url } : {}),
    ...(item.mime ? { mime: item.mime } : {}),
    ...(item.alt ? { alt: item.alt } : {}),
    ...(item.coverUrl ? { coverUrl: item.coverUrl } : {}),
    ...(typeof item.thumbOffset === "number" ? { thumbOffset: item.thumbOffset } : {}),
  };
  if (item.blob) {
    wire.data = await blobToBase64(item.blob);
    wire.mime = item.mime || item.blob.type;
    const name = nameOf(item.blob);
    if (name) wire.name = name;
  }
  return wire;
};

/**
 * A publish request with its blobs as base64.
 * @param {PublishRequest} request
 * @returns {Promise<WirePublishRequest>}
 */
export const encodeRequest = async (request) => {
  const options = request.options;
  /** @type {WirePublishRequest} */
  const wire = {
    accountId: request.accountId,
    kind: request.kind,
    items: await Promise.all(request.items.map(encodeItem)),
    ...(request.caption ? { caption: request.caption } : {}),
    ...(request.ref ? { ref: request.ref } : {}),
  };
  if (options) {
    const { cover, ...rest } = options;
    wire.options = {
      ...(typeof rest.shareToFeed === "boolean" ? { shareToFeed: rest.shareToFeed } : {}),
      ...(typeof rest.isAiGenerated === "boolean" ? { isAiGenerated: rest.isAiGenerated } : {}),
      ...(typeof rest.isPaidPartnership === "boolean" ? { isPaidPartnership: rest.isPaidPartnership } : {}),
      ...(rest.locationId ? { locationId: rest.locationId } : {}),
      ...(rest.userTags?.length ? { userTags: rest.userTags } : {}),
      ...(typeof rest.jpegQuality === "number" ? { jpegQuality: rest.jpegQuality } : {}),
    };
    if (cover) {
      wire.options.cover = {
        data: await blobToBase64(cover.blob),
        mime: cover.mime || cover.blob.type,
        ...(nameOf(cover.blob) ? { name: nameOf(cover.blob) } : {}),
      };
    }
  }
  return wire;
};

/** @param {WirePublishItem} item @returns {PublishItem} */
const decodeItem = (item) => ({
  ...(typeof item.data === "string" ? { blob: blobFromBase64(item.data, item.mime || "") } : {}),
  ...(item.url ? { url: item.url } : {}),
  ...(item.mime ? { mime: item.mime } : {}),
  ...(item.alt ? { alt: item.alt } : {}),
  ...(item.coverUrl ? { coverUrl: item.coverUrl } : {}),
  ...(typeof item.thumbOffset === "number" ? { thumbOffset: item.thumbOffset } : {}),
});

/**
 * The request the server runs, with each base64 item turned back into a Blob.
 * @param {WirePublishRequest} wire
 * @returns {PublishRequest}
 */
export const decodeRequest = (wire) => {
  const options = wire.options;
  /** @type {PublishRequest} */
  const request = {
    accountId: wire.accountId,
    kind: wire.kind,
    items: wire.items.map(decodeItem),
    ...(wire.caption ? { caption: wire.caption } : {}),
    ...(wire.ref ? { ref: wire.ref } : {}),
  };
  if (options) {
    const { cover, ...rest } = options;
    request.options = {
      ...(typeof rest.shareToFeed === "boolean" ? { shareToFeed: rest.shareToFeed } : {}),
      ...(typeof rest.isAiGenerated === "boolean" ? { isAiGenerated: rest.isAiGenerated } : {}),
      ...(typeof rest.isPaidPartnership === "boolean" ? { isPaidPartnership: rest.isPaidPartnership } : {}),
      ...(rest.locationId ? { locationId: rest.locationId } : {}),
      ...(rest.userTags?.length ? { userTags: rest.userTags } : {}),
      ...(typeof rest.jpegQuality === "number" ? { jpegQuality: rest.jpegQuality } : {}),
    };
    if (cover) request.options.cover = { blob: blobFromBase64(cover.data, cover.mime), mime: cover.mime };
  }
  return request;
};
