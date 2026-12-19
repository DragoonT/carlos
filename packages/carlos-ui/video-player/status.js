/**
 * @file How carlOS's media route says a video is (`?status`) and what the player does about it:
 * the answer's shape, the request for a copy (`?convert`), and the move from one status to the
 * next. Pure: no DOM and no timers; the component asks, waits and loads the video.
 */

/** @typedef {"native" | "ready" | "converting" | "waiting" | "idle" | "failed"} VideoState */

/**
 * The status carlOS's media route answers for a video.
 * @typedef {{
 *   state: VideoState,
 *   progress: number,
 *   streamable: boolean,
 *   codec: string,
 *   reason: string,
 * }} VideoStatus
 */

/** How often the player asks how a copy is coming along, in milliseconds. */
export const STATUS_POLL_MS = 1000;

/** How many status polls a preparing copy may take (an hour) before it is given up. */
export const MAX_STATUS_POLLS = 3600;

/** @type {ReadonlySet<string>} */
const STATES = new Set(["native", "ready", "converting", "waiting", "idle", "failed"]);

/**
 * The media address with a query (`status` or `convert`), keeping a query it already carries.
 * @param {string} src
 * @param {string} ask
 * @returns {string}
 */
export const statusUrl = (src, ask = "status") => src + (src.includes("?") ? "&" : "?") + ask;

/**
 * One status answer as a known shape, or null when it is not carlOS's media route's JSON: not an
 * object, or an unknown state. Progress is clamped to 0..1 and `streamable` is only true when the
 * answer said true.
 * @param {unknown} value
 * @returns {VideoStatus | null}
 */
export const parseStatus = (value) => {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  const record = /** @type {Record<string, unknown>} */ (value);
  const state = record["state"];
  if (typeof state !== "string" || !STATES.has(state)) return null;
  const rawProgress = record["progress"];
  const progress = typeof rawProgress === "number" && Number.isFinite(rawProgress) ? Math.min(1, Math.max(0, rawProgress)) : 0;
  const codec = record["codec"];
  const reason = record["reason"];
  return {
    state: /** @type {VideoState} */ (state),
    progress,
    streamable: record["streamable"] === true,
    codec: typeof codec === "string" ? codec : "",
    reason: typeof reason === "string" ? reason : "",
  };
};

/**
 * Ask the media route for a video's status. Answers null when the request fails or the answer is
 * not JSON of the known shape, which is the signal that this is not carlOS's route.
 * @param {string} src
 * @param {string} [ask]
 * @param {typeof fetch} [fetchImpl]
 * @returns {Promise<VideoStatus | null>}
 */
export const fetchStatus = async (src, ask = "status", fetchImpl = globalThis.fetch) => {
  if (src.length === 0 || typeof fetchImpl !== "function") return null;
  try {
    const response = await fetchImpl(statusUrl(src, ask), { cache: "no-store" });
    if (response === null || typeof response !== "object" || typeof response.json !== "function") return null;
    return parseStatus(await response.json());
  } catch {
    return null;
  }
};

/**
 * Ask carlOS's media route to make the video's playable copy. Any answer is enough; the status
 * polls say how it goes.
 * @param {string} src
 * @param {typeof fetch} [fetchImpl]
 * @returns {Promise<boolean>}
 */
export const requestConvert = async (src, fetchImpl = globalThis.fetch) => {
  if (src.length === 0 || typeof fetchImpl !== "function") return false;
  try {
    await fetchImpl(statusUrl(src, "convert"), { cache: "no-store" });
    return true;
  } catch {
    return false;
  }
};

/**
 * What the player does when the `<video>` fails and the route gives `status`:
 * play the original/copy (`ready` or `streamable`), ask for a copy (`idle` the first time),
 * keep preparing (`converting`/`waiting`, or `idle` after the copy was asked for), or fail.
 * A missing status, `native` (the browser cannot play what it has) or `failed` is a failure.
 * @param {VideoStatus | null} status
 * @param {boolean} [converted]
 * @returns {{ kind: "play" } | { kind: "convert" } | { kind: "wait" } | { kind: "failed", reason: string }}
 */
export const decideStatus = (status, converted = false) => {
  if (status === null) return { kind: "failed", reason: "" };
  if (status.state === "failed") return { kind: "failed", reason: status.reason };
  if (status.state === "native") return { kind: "failed", reason: status.reason };
  if (status.state === "ready" || status.streamable) return { kind: "play" };
  if (status.state === "idle") return converted ? { kind: "wait" } : { kind: "convert" };
  if (status.state === "converting" || status.state === "waiting") return { kind: "wait" };
  return { kind: "failed", reason: status.reason };
};
