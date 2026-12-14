/**
 * The publish pipeline: one request through Instagram's content-publishing
 * flow. Validate, convert images to JPEG, host every blob at a public URL,
 * create the container (a carousel's children first, each one waited on),
 * wait for it, publish it (retrying while Instagram says it is not ready),
 * read the permalink and release the hosted media. Pure over its inputs: the
 * client, the media host, the JPEG conversion and the poll `sleep` are all
 * passed in, so the whole machine runs in Node with fakes.
 */

import { InstagramError, classifyError } from "./errors.js";
import { ensureJpeg } from "./lib/jpeg.js";
import { JPEG_MIME, extensionFor, jpegName, needsJpeg, planItems } from "./lib/jpeg-plan.js";

/**
 * @import {
 *   ContainerParams, ContainerParamsOptions, HostItemsOptions, HostedMedia, HostedRequest, MediaHost, PublishClient,
 *   PublishItem, PublishKind, PublishMediaOptions, PublishOptions, PublishProgress, PublishRequest, PublishResult,
 *   WaitForContainerOptions,
 * } from "./types.ts"
 */

/** What Instagram publishes. */
export const PUBLISH_KINDS = Object.freeze(/** @type {PublishKind[]} */ (["image", "carousel", "reel", "story"]));

const CAPTION_MAX = 2200;
const HASHTAG_MAX = 30;
const MENTION_MAX = 20;
const CAROUSEL_MIN = 2;
const CAROUSEL_MAX = 10;
const NOT_READY_CODE = 9007;
const NOT_READY_SUBCODE = 2207027;
const PUBLISH_RETRY_MS = 120000;

const HASHTAG = /(?<![\p{L}\p{N}_&#])#[\p{L}\p{N}_]+/gu;
const MENTION = /(?<![A-Za-z0-9_.@])@[A-Za-z0-9_.]+/g;
const VIDEO_URL = /\.(?:mp4|mov|m4v)(?:[?#]|$)/i;

/** @type {Readonly<Record<PublishKind, string>>} */
const SINGLE_LABELS = Object.freeze({
  image: "An image post",
  carousel: "A carousel",
  reel: "A reel",
  story: "A story",
});

/** @param {PublishItem} item @returns {string} */
const mimeOf = (item) => (item.mime || item.blob?.type || "").split(";")[0].trim().toLowerCase();

/** @param {PublishItem} item @returns {boolean} */
const isVideo = (item) => {
  const mime = mimeOf(item);
  return mime ? mime.startsWith("video/") : VIDEO_URL.test(item.url ?? "");
};

/** @param {string | undefined} url @returns {boolean} */
const isHttps = (url) => {
  try {
    return new URL(String(url)).protocol === "https:";
  } catch {
    return false;
  }
};

/** @param {string} mime @returns {boolean} */
const publishable = (mime) => needsJpeg(mime) || extensionFor(mime) !== null;

/** @param {string} mime @returns {boolean} */
const isImage = (mime) => needsJpeg(mime) || extensionFor(mime) === "jpg";

/** @param {Blob} blob @returns {string} */
const fileNameOf = (blob) => {
  const { name } = /** @type {Blob & { name?: unknown }} */ (blob);
  return typeof name === "string" ? name : "";
};

/** @param {Blob} blob @param {string} mime @returns {Blob} */
const typed = (blob, mime) => (!mime || blob.type === mime ? blob : blob.slice(0, blob.size, mime));

/** @param {number} ms @param {AbortSignal} [signal] @returns {Promise<void>} */
const wait = (ms, signal) =>
  new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(signal.reason);
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        reject(signal.reason);
      },
      { once: true },
    );
  });

/** @param {unknown} err @returns {boolean} */
const notReady = (err) => {
  const { code, subcode } = /** @type {{ code?: unknown, subcode?: unknown }} */ (err ?? {});
  return subcode === NOT_READY_SUBCODE || (subcode === undefined && code === NOT_READY_CODE);
};

/** @param {readonly HostedMedia[]} hosted @returns {Promise<void>} */
const releaseAll = async (hosted) => {
  await Promise.all(hosted.map((media) => media.release().catch(() => {})));
};

/**
 * Why Instagram would refuse this request, as a sentence, or `null` when it
 * can go out. Checks the kind, the item count (a carousel takes 2 to 10, every
 * other kind exactly one), that every item has a blob or an `https:` url of a
 * type Instagram publishes, and the caption limits (2200 characters, 30
 * hashtags, 20 mentions). A story carries no caption, so its caption is not
 * checked.
 * @param {PublishRequest} request
 * @returns {string | null}
 */
export const validateRequest = (request) => {
  if (!request || typeof request !== "object") return "There is nothing to publish.";
  const { kind, items, caption } = request;
  if (!PUBLISH_KINDS.includes(kind))
    return `Instagram does not publish "${String(kind)}": use image, carousel, reel or story.`;
  if (!Array.isArray(items) || !items.length) return "Add the media to publish.";
  if (kind === "carousel" && (items.length < CAROUSEL_MIN || items.length > CAROUSEL_MAX))
    return `A carousel takes ${CAROUSEL_MIN} to ${CAROUSEL_MAX} items; this one has ${items.length}.`;
  if (kind !== "carousel" && items.length !== 1)
    return `${SINGLE_LABELS[kind]} takes exactly one item; this one has ${items.length}.`;
  for (const [index, item] of items.entries()) {
    const position = `Item ${index + 1}`;
    if (!item || (!item.blob && !item.url)) return `${position} has no media: give it a file or a URL.`;
    if (!item.blob && !isHttps(item.url)) return `${position} is not at an https: address, and Instagram only fetches media over HTTPS.`;
    const mime = mimeOf(item);
    if (mime && !publishable(mime))
      return `${position} is ${mime}. Instagram publishes JPEG, PNG, WebP, GIF, BMP, AVIF and TIFF images, and MP4 or MOV video.`;
    if (mime && kind === "image" && isVideo(item)) return "An image post takes an image. Publish a video as a reel.";
    if (mime && kind === "reel" && !isVideo(item)) return `${SINGLE_LABELS[kind]} takes a video, not ${mime}.`;
  }
  const cover = request.options?.cover;
  if (cover && !(cover.blob && isImage(cover.mime || cover.blob.type))) return "The cover must be an image file.";
  if (kind === "story" || !caption) return null;
  if (typeof caption !== "string") return "The caption must be text.";
  const length = [...caption].length;
  if (length > CAPTION_MAX) return `The caption is ${length} characters long; Instagram allows ${CAPTION_MAX}.`;
  const hashtags = caption.match(HASHTAG)?.length ?? 0;
  if (hashtags > HASHTAG_MAX) return `The caption has ${hashtags} hashtags; Instagram allows ${HASHTAG_MAX}.`;
  const mentions = caption.match(MENTION)?.length ?? 0;
  if (mentions > MENTION_MAX) return `The caption mentions ${mentions} accounts; Instagram allows ${MENTION_MAX}.`;
  return null;
};

/** @param {PublishOptions} options @returns {ContainerParams} */
const optionalParams = (options) => ({
  ...(typeof options.isAiGenerated === "boolean" ? { is_ai_generated: options.isAiGenerated } : {}),
  ...(typeof options.isPaidPartnership === "boolean" ? { is_paid_partnership: options.isPaidPartnership } : {}),
  ...(options.locationId ? { location_id: options.locationId } : {}),
  ...(options.userTags?.length ? { user_tags: options.userTags } : {}),
});

/**
 * The parameters of one `POST /{ig-user-id}/media` for a hosted item: an
 * image (`image_url`, `caption`, `alt_text`), a carousel child
 * (`is_carousel_item`, `media_type: "VIDEO"` for a video), a carousel parent
 * (`media_type: "CAROUSEL"` and its `children`), a reel
 * (`share_to_feed`, true unless told otherwise), or a story (no caption).
 * `cover_url` and `thumb_offset` ride on reels; the AI-generated
 * and paid-partnership flags, the location and the user tags on every
 * top-level container that has them. The client sends `children` comma-joined
 * and `user_tags` as JSON.
 * @param {PublishKind} kind
 * @param {PublishItem} item
 * @param {ContainerParamsOptions} [options]
 * @returns {ContainerParams}
 */
export const containerParams = (kind, item, { caption, options = {}, isChild = false, childrenIds = [] } = {}) => {
  const video = isVideo(item);
  /** @type {ContainerParams} */
  const media = video ? { video_url: item.url } : { image_url: item.url };
  if (isChild) return { ...media, ...(video ? { media_type: "VIDEO" } : {}), is_carousel_item: true };
  /** @type {ContainerParams} */
  const text = caption ? { caption } : {};
  /** @type {ContainerParams} */
  const cover = {
    ...(item.coverUrl ? { cover_url: item.coverUrl } : {}),
    ...(typeof item.thumbOffset === "number" ? { thumb_offset: item.thumbOffset } : {}),
  };
  /** @type {Record<PublishKind, () => ContainerParams>} */
  const byKind = {
    image: () => ({ image_url: item.url, ...text, ...(item.alt ? { alt_text: item.alt } : {}) }),
    carousel: () => ({ media_type: "CAROUSEL", children: [...childrenIds], ...text }),
    reel: () => ({ media_type: "REELS", video_url: item.url, ...text, share_to_feed: options.shareToFeed ?? true, ...cover }),
    story: () => ({ media_type: "STORIES", ...media }),
  };
  return { ...byKind[kind](), ...optionalParams(options) };
};

/** @param {PublishItem} item @param {string} url @param {string} mime @returns {PublishItem} */
const hostedItem = (item, url, mime) => ({
  url,
  ...(mime ? { mime } : {}),
  ...(item.alt ? { alt: item.alt } : {}),
  ...(item.coverUrl ? { coverUrl: item.coverUrl } : {}),
  ...(typeof item.thumbOffset === "number" ? { thumbOffset: item.thumbOffset } : {}),
});

/**
 * Steps 2 and 3 of a publish: every blob item that is not a JPEG or a video
 * becomes a JPEG through `toJpeg` (at `options.jpegQuality`), then every blob,
 * and the `options.cover` blob, is uploaded to `host`. Answers the request as
 * JSON (each item a `url`, the cover folded into the first item's `coverUrl`)
 * with the hosted handles. A request whose items are all URLs needs no host.
 * When an upload fails, the ones already made are released before the error
 * is thrown on.
 * @param {PublishRequest} request
 * @param {MediaHost | null} host
 * @param {HostItemsOptions} [options]
 * @returns {Promise<HostedRequest>}
 */
export const hostItems = async (request, host, { toJpeg = ensureJpeg, onProgress, signal } = {}) => {
  const { cover, ...options } = request.options ?? {};
  const quality = options.jpegQuality;
  const plan = planItems(request.items);
  const total = plan.length;
  if ((cover || plan.some((item) => item.blob)) && !host)
    throw new InstagramError("There are files to upload and no media host to upload them to.", { kind: "params", retryable: false });
  /** @type {HostedMedia[]} */
  const hosted = [];
  /** @param {Blob} blob @param {string} mime @param {string} name @returns {Promise<string>} */
  const upload = async (blob, mime, name) => {
    const media = await /** @type {MediaHost} */ (host).host(blob, { accountId: request.accountId, mime, name });
    hosted.push(media);
    return media.url;
  };
  try {
    /** @type {Array<{ item: PublishItem, blob: Blob | null, mime: string, name: string }>} */
    const staged = [];
    for (const [index, item] of plan.entries()) {
      signal?.throwIfAborted();
      if (!item.blob) {
        staged.push({ item, blob: null, mime: mimeOf(item), name: "" });
        continue;
      }
      const declared = mimeOf(item);
      const source = typed(item.blob, declared);
      const name = fileNameOf(item.blob) || `${request.kind}-${index + 1}.${extensionFor(item.convert ? JPEG_MIME : declared) ?? "bin"}`;
      if (!item.convert) {
        staged.push({ item, blob: source, mime: declared, name });
        continue;
      }
      onProgress?.({ step: "converting", index, total });
      staged.push({ item, blob: await toJpeg(source, { quality }), mime: JPEG_MIME, name: jpegName(name) });
    }
    let coverBlob = cover ? typed(cover.blob, cover.mime || cover.blob.type) : null;
    const coverName = jpegName((cover && fileNameOf(cover.blob)) || "cover");
    if (coverBlob && needsJpeg(coverBlob.type)) {
      onProgress?.({ step: "converting" });
      coverBlob = await toJpeg(coverBlob, { quality });
    }
    /** @type {PublishItem[]} */
    const items = [];
    for (const [index, { item, blob, mime, name }] of staged.entries()) {
      signal?.throwIfAborted();
      if (!blob) {
        items.push(hostedItem(item, String(item.url), mime));
        continue;
      }
      onProgress?.({ step: "hosting", index, total });
      items.push(hostedItem(item, await upload(blob, mime, name), mime));
    }
    if (coverBlob) {
      onProgress?.({ step: "hosting" });
      items[0] = { ...items[0], coverUrl: await upload(coverBlob, JPEG_MIME, coverName) };
    }
    /** @type {PublishRequest} */
    const hostedRequest = {
      accountId: request.accountId,
      kind: request.kind,
      items,
      ...(request.caption ? { caption: request.caption } : {}),
      ...(Object.keys(options).length ? { options } : {}),
      ...(request.ref ? { ref: request.ref } : {}),
    };
    return { request: hostedRequest, hosted };
  } catch (err) {
    await releaseAll(hosted);
    throw err;
  }
};

/**
 * @param {PublishClient} client
 * @param {string} igUserId
 * @param {PublishRequest} request
 * @param {WaitForContainerOptions} poll
 * @param {(progress: PublishProgress) => void} report
 * @returns {Promise<string>}
 */
const createContainers = async (client, igUserId, { kind, items, caption, options }, poll, report) => {
  if (kind !== "carousel") {
    report({ step: "creating-container" });
    return (await client.createContainer(igUserId, containerParams(kind, items[0], { caption, options }))).id;
  }
  const total = items.length;
  /** @type {string[]} */
  const childrenIds = [];
  for (const [index, item] of items.entries()) {
    poll.signal?.throwIfAborted();
    report({ step: "creating-children", index, total });
    const { id } = await client.createContainer(igUserId, containerParams(kind, item, { isChild: true }));
    report({ step: "waiting-children", index, total, containerId: id });
    await client.waitForContainer(id, poll);
    childrenIds.push(id);
  }
  report({ step: "creating-container" });
  return (await client.createContainer(igUserId, containerParams(kind, items[0], { caption, options, childrenIds }))).id;
};

/**
 * @param {PublishClient} client
 * @param {string} igUserId
 * @param {string} containerId
 * @param {WaitForContainerOptions} poll
 * @returns {Promise<{ id: string }>}
 */
const publishWhenReady = async (client, igUserId, containerId, { intervalMs = 5000, signal, sleep = wait }) => {
  const step = Math.max(intervalMs, 1);
  for (let waited = 0; ; waited += step)
    try {
      return await client.publishContainer(igUserId, containerId);
    } catch (err) {
      if (!notReady(err) || waited + step > PUBLISH_RETRY_MS) throw err;
      await sleep(intervalMs, signal);
    }
};

/**
 * The hosted keys a failed publish kept, so a retry can reuse them or a
 * caller can release them: `[]` when there are none.
 * @param {unknown} err
 * @returns {string[]}
 */
export const hostedKeysOf = (err) => {
  const keys = /** @type {{ hostedKeys?: unknown }} */ (err ?? {}).hostedKeys;
  return Array.isArray(keys) ? keys.filter((key) => typeof key === "string") : [];
};

/**
 * Publish one request. `request.accountId` is the Instagram professional
 * account id the containers are created under. `host` uploads the blob items
 * and may be `null` when every item is already a public URL (the queue path).
 *
 * Progress is reported through `onProgress` as the steps go by. On success
 * the hosted media is released. On a failure, the hosted media is released
 * when `classifyError` says no retry can succeed, and kept when one can, with
 * the keys on the thrown error as `hostedKeys` (read them with
 * `hostedKeysOf`). A permalink that cannot be read is not a failure: the
 * result carries `""`.
 * @param {PublishClient} client
 * @param {MediaHost | null} host
 * @param {PublishRequest} request
 * @param {PublishMediaOptions} [options]
 * @returns {Promise<PublishResult>}
 */
export const publishMedia = async (
  client,
  host,
  request,
  { onProgress, signal, pollIntervalMs = 5000, pollTimeoutMs = 300000, toJpeg = ensureJpeg, sleep = wait } = {},
) => {
  const invalid = validateRequest(request);
  if (invalid) throw new InstagramError(invalid, { kind: "params", retryable: false });
  /** @param {PublishProgress} progress */
  const report = (progress) => onProgress?.(progress);
  const { request: staged, hosted } = await hostItems(request, host, { toJpeg, onProgress, signal });
  /** @type {WaitForContainerOptions} */
  const poll = { intervalMs: pollIntervalMs, timeoutMs: pollTimeoutMs, signal, sleep };
  const igUserId = request.accountId;
  let containerId = "";
  let mediaId = "";
  try {
    containerId = await createContainers(client, igUserId, staged, poll, report);
    report({ step: "waiting-container", containerId });
    await client.waitForContainer(containerId, poll);
    signal?.throwIfAborted();
    report({ step: "publishing", containerId });
    ({ id: mediaId } = await publishWhenReady(client, igUserId, containerId, poll));
  } catch (err) {
    if (err && typeof err === "object" && classifyError(err).retryable)
      Object.assign(err, { hostedKeys: hosted.map((media) => media.key) });
    else if (hosted.length) {
      report({ step: "releasing" });
      await releaseAll(hosted);
    }
    throw err;
  }
  try {
    report({ step: "fetching-permalink", containerId });
    const permalink = await client.permalink(mediaId).catch(() => "");
    return { mediaId, permalink, containerId, hostedUrls: staged.items.map((item) => String(item.url)) };
  } finally {
    if (hosted.length) {
      report({ step: "releasing" });
      await releaseAll(hosted);
    }
    report({ step: "done", containerId });
  }
};
