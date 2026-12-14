/**
 * The Graph API client for one Instagram professional account: reads,
 * the content-publishing calls, comments, insights and messages. Every call
 * goes straight from the browser (Graph answers CORS `*`) with the account's
 * user token as `access_token`. Every response passes through
 * `normalizeGraphError`, so a failure is always an `InstagramError`. `fetch`
 * and the poll `sleep` are injectable for tests.
 */

import { InstagramError, classifyError, normalizeGraphError } from "./errors.js";
import { SETUPS } from "./setups.js";

/**
 * @import {
 *   AccountInsightsOptions, ContainerParams, ContainerStatus, ContainerStatusCode, DateInput, FetchLike,
 *   GraphInsight, GraphPage, GraphParams, GraphPageBody, GraphRequestOptions, GraphValue, InsightDay,
 *   InstagramClientOptions, InstagramComment, InstagramConversation, InstagramConversationDetail, InstagramMe, InstagramMedia,
 *   MediaInsightsOptions, MediaPagesOptions, MessageRecipient, PageOptions, PublishingLimit,
 *   SendMessageResult, TokenResponse, WaitForContainerOptions,
 * } from "./types.ts"
 */

/** The Graph API version every versioned call goes to. */
export const GRAPH_VERSION = "v23.0";

/** The fields `media()` and `mediaItem()` ask for by default. */
export const MEDIA_FIELDS =
  "id,caption,media_type,media_product_type,media_url,permalink,thumbnail_url,timestamp,like_count,comments_count,children{id,media_type,media_url,thumbnail_url}";

/** The fields `comments()` asks for by default, replies included. */
export const COMMENT_FIELDS =
  "id,text,timestamp,username,like_count,hidden,parent_id,from,replies{id,text,timestamp,username,like_count,hidden,parent_id,from}";

/** The fields of one direct message, as `conversation()` nests them. */
export const MESSAGE_FIELDS = "id,created_time,from,to,message,attachments";

/** The fields `conversation()` asks for by default: the thread, its participants and its latest messages. */
export const CONVERSATION_FIELDS = `id,updated_time,participants,messages{${MESSAGE_FIELDS}}`;

/** The account metrics `accountInsights()` reads as daily totals. */
export const ACCOUNT_TOTAL_METRICS = Object.freeze([
  "reach",
  "views",
  "accounts_engaged",
  "total_interactions",
  "likes",
  "comments",
  "shares",
  "saves",
  "replies",
  "follows_and_unfollows",
  "profile_links_taps",
]);

const FEED_METRICS = Object.freeze(["reach", "likes", "comments", "saved", "shares", "total_interactions", "views"]);

/** The media metrics `mediaInsights()` reads, per `media_product_type`. */
export const MEDIA_METRICS = Object.freeze({
  FEED: FEED_METRICS,
  REELS: Object.freeze([...FEED_METRICS, "ig_reels_avg_watch_time", "ig_reels_video_view_total_time"]),
  STORY: Object.freeze(["reach", "replies", "navigation", "follows", "profile_visits", "shares", "views"]),
});

const DAY = 86400;

/** @param {GraphValue} value @returns {string} */
const encodeValue = (value) => {
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  if (Array.isArray(value) && value.every((item) => ["string", "number", "boolean"].includes(typeof item)))
    return value.join(",");
  return JSON.stringify(value);
};

/** @param {URLSearchParams} target @param {GraphParams} [params] @returns {URLSearchParams} */
const appendParams = (target, params = {}) => {
  for (const [key, value] of Object.entries(params))
    if (value !== undefined && value !== null) target.append(key, encodeValue(value));
  return target;
};

/** @param {Response} res @returns {Promise<unknown>} */
const readBody = async (res) => {
  try {
    return await res.json();
  } catch {
    return null;
  }
};

/** @param {DateInput} value @returns {number} */
const toUnix = (value) => {
  if (typeof value === "number") return Math.floor(value > 1e11 ? value / 1000 : value);
  const ms = value instanceof Date ? value.getTime() : Date.parse(value);
  if (Number.isNaN(ms)) throw new TypeError(`Not a date: ${String(value)}`);
  return Math.floor(ms / 1000);
};

/** @param {number} seconds @returns {number} */
const startOfUtcDay = (seconds) => Math.floor(seconds / DAY) * DAY;

/** @param {number} seconds @returns {string} */
const dayOf = (seconds) => new Date(seconds * 1000).toISOString().slice(0, 10);

/** @param {string} endTime @returns {string} */
const dayEndingAt = (endTime) => dayOf(toUnix(endTime.replace(/([+-]\d{2})(\d{2})$/, "$1:$2")) - DAY);

/** @param {GraphInsight} entry @returns {number | undefined} */
const insightValue = (entry) => {
  const value = entry.total_value ? entry.total_value.value : entry.values?.[0]?.value;
  return typeof value === "number" ? value : undefined;
};

/** @param {GraphInsight[]} data @param {string} totalsDay @returns {InsightDay[]} */
const insightDays = (data, totalsDay) => {
  /** @type {Map<string, InsightDay>} */
  const days = new Map();
  /** @param {string} day @param {string} metric @param {unknown} value */
  const put = (day, metric, value) => {
    if (typeof value !== "number") return;
    const row = days.get(day) ?? { day };
    row[metric] = value;
    days.set(day, row);
  };
  for (const entry of data) {
    if (entry.total_value) put(totalsDay, entry.name, entry.total_value.value);
    for (const point of entry.values ?? []) if (point.end_time) put(dayEndingAt(point.end_time), entry.name, point.value);
  }
  return [...days.values()].sort((a, b) => a.day.localeCompare(b.day));
};

/**
 * @template T
 * @param {GraphPageBody<T>} body
 * @returns {GraphPage<T>}
 */
const toPage = (body) => ({
  data: body.data ?? [],
  after: body.paging?.next ? (body.paging.cursors?.after ?? null) : null,
});

/** @param {string | undefined} text @returns {number | undefined} */
const subcodeIn = (text) => {
  const match = /\b(2207\d{3})\b/.exec(text ?? "");
  return match ? Number(match[1]) : undefined;
};

/** @param {number} ms @param {AbortSignal} [signal] @returns {Promise<void>} */
const wait = (ms, signal) =>
  new Promise((resolve, reject) => {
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

/**
 * Build a client bound to one token. `userId` is the Instagram professional
 * account id the account-scoped calls default to when their `igUserId`
 * argument is omitted; without it they address `me`.
 * @param {InstagramClientOptions} options
 */
export const createInstagramClient = ({
  setup = SETUPS.instagram,
  token,
  fetch = /** @type {FetchLike} */ (globalThis.fetch),
  version = GRAPH_VERSION,
  userId,
}) => {
  /** @param {string | null | undefined} igUserId @returns {string} */
  const owner = (igUserId) => igUserId || userId || "me";

  /**
   * One Graph call. `params` go in the query string; `body` is the form of a
   * POST. The token rides in the query for GET and DELETE and in the form for
   * POST. `versioned: false` addresses the host root, where the token paths
   * live.
   * @template [R=unknown]
   * @param {string} path
   * @param {GraphRequestOptions} [options]
   * @returns {Promise<R>}
   */
  const request = async (path, { method = "GET", params, body, signal, versioned = true } = {}) => {
    const url = new URL(`${setup.graphHost}${versioned ? `/${version}` : ""}${path}`);
    appendParams(url.searchParams, params);
    /** @type {RequestInit} */
    const init = { method };
    if (signal) init.signal = signal;
    if (method === "POST") {
      const form = appendParams(new URLSearchParams(), body);
      form.set("access_token", token);
      init.headers = { "Content-Type": "application/x-www-form-urlencoded" };
      init.body = form.toString();
    } else url.searchParams.set("access_token", token);
    const res = await fetch(url.toString(), init);
    const data = await readBody(res);
    const error = normalizeGraphError(data, res.status);
    if (error) throw error;
    if (!res.ok) throw new InstagramError(`Instagram request failed with HTTP ${res.status}`, { status: res.status });
    return /** @type {R} */ (data);
  };

  /**
   * @param {string} id
   * @param {{ signal?: AbortSignal }} [options]
   * @returns {Promise<ContainerStatus>}
   */
  const containerStatus = async (id, { signal } = {}) => {
    /** @type {{ id?: string, status_code: ContainerStatusCode, status?: string }} */
    const data = await request(`/${id}`, { params: { fields: "status_code,status" }, signal });
    return { id: data.id ?? id, statusCode: data.status_code, status: data.status };
  };

  /**
   * One page of the account's media, newest first.
   * @param {PageOptions & { igUserId?: string }} [options]
   * @returns {Promise<GraphPage<InstagramMedia>>}
   */
  const media = async ({ limit = 25, fields = MEDIA_FIELDS, after, igUserId, signal } = {}) =>
    toPage(await request(`/${owner(igUserId)}/media`, { params: { fields, limit, after }, signal }));

  return {
    request,

    /**
     * The token's account, with `setup.meFields` unless told otherwise.
     * @param {string} [fields]
     * @returns {Promise<InstagramMe>}
     */
    me: (fields = setup.meFields) => request(setup.mePath, { params: { fields } }),

    media,

    /**
     * Every page of the account's media, following `paging.cursors.after`
     * until Graph stops offering a next page or `max` items were yielded.
     * Yields one array per page.
     * @param {MediaPagesOptions} [options]
     * @returns {AsyncGenerator<InstagramMedia[], void, void>}
     */
    async *mediaPages({ max = Infinity, after, ...options } = {}) {
      let cursor = after;
      let remaining = max;
      while (remaining > 0) {
        const page = await media({ ...options, after: cursor });
        const items = page.data.slice(0, remaining);
        if (!items.length) return;
        remaining -= items.length;
        yield items;
        if (!page.after) return;
        cursor = page.after;
      }
    },

    /**
     * @param {string} id
     * @param {string} [fields]
     * @returns {Promise<InstagramMedia>}
     */
    mediaItem: (id, fields = MEDIA_FIELDS) => request(`/${id}`, { params: { fields } }),

    /**
     * Create a media container; answers the container id as `{ id }`.
     * @param {string | null | undefined} igUserId
     * @param {ContainerParams} params
     * @returns {Promise<{ id: string }>}
     */
    createContainer: (igUserId, params) => request(`/${owner(igUserId)}/media`, { method: "POST", body: /** @type {GraphParams} */ (/** @type {unknown} */ (params)) }),

    containerStatus,

    /**
     * Poll a container until it is `FINISHED`. `ERROR` and `EXPIRED` throw an
     * `InstagramError` of kind `container`; so does running past `timeoutMs`,
     * counted in poll intervals so an injected `sleep` makes it exact.
     * @param {string} id
     * @param {WaitForContainerOptions} [options]
     * @returns {Promise<ContainerStatus>}
     */
    waitForContainer: async (id, { intervalMs = 5000, timeoutMs = 300000, signal, sleep = wait, onStatus } = {}) => {
      for (let waited = 0; ; waited += intervalMs) {
        signal?.throwIfAborted();
        const status = await containerStatus(id, { signal });
        onStatus?.(status);
        if (status.statusCode === "FINISHED" || status.statusCode === "PUBLISHED") return status;
        if (status.statusCode === "EXPIRED")
          throw new InstagramError(`Container ${id} expired before it was published`, { code: 24, subcode: 2207008 });
        if (status.statusCode === "ERROR") {
          const subcode = subcodeIn(status.status);
          throw new InstagramError(`Container ${id} failed: ${status.status || "ERROR"}`, {
            subcode,
            kind: "container",
            retryable: subcode === undefined ? false : classifyError({ subcode }).retryable,
          });
        }
        if (waited + intervalMs > timeoutMs)
          throw new InstagramError(`Container ${id} was still ${status.statusCode} after ${timeoutMs} ms`, {
            kind: "container",
            retryable: true,
          });
        await sleep(intervalMs, signal);
      }
    },

    /**
     * Publish a finished container; answers the new media id as `{ id }`.
     * @param {string | null | undefined} igUserId
     * @param {string} creationId
     * @returns {Promise<{ id: string }>}
     */
    publishContainer: (igUserId, creationId) =>
      request(`/${owner(igUserId)}/media_publish`, { method: "POST", body: { creation_id: creationId } }),

    /**
     * @param {string} mediaId
     * @returns {Promise<string | null>}
     */
    permalink: async (mediaId) => {
      /** @type {{ permalink?: string }} */
      const data = await request(`/${mediaId}`, { params: { fields: "permalink" } });
      return data.permalink ?? null;
    },

    /**
     * Posts used in the rolling 24 hours against the account's quota.
     * @param {string | null | undefined} [igUserId]
     * @returns {Promise<PublishingLimit>}
     */
    publishingLimit: async (igUserId) => {
      /** @type {{ data?: Array<{ quota_usage?: number, config?: PublishingLimit["config"] }> }} */
      const data = await request(`/${owner(igUserId)}/content_publishing_limit`, {
        params: { fields: "quota_usage,config" },
      });
      const entry = data.data?.[0] ?? {};
      const config = entry.config ?? {};
      return { used: entry.quota_usage ?? 0, total: config.quota_total ?? 100, config };
    },

    /**
     * One page of a media's top-level comments, replies nested.
     * @param {string} mediaId
     * @param {PageOptions} [options]
     * @returns {Promise<GraphPage<InstagramComment>>}
     */
    comments: async (mediaId, { limit = 50, fields = COMMENT_FIELDS, after, signal } = {}) =>
      toPage(await request(`/${mediaId}/comments`, { params: { fields, limit, after }, signal })),

    /**
     * @param {string} mediaId
     * @param {string} message
     * @returns {Promise<{ id: string }>}
     */
    addComment: (mediaId, message) => request(`/${mediaId}/comments`, { method: "POST", body: { message } }),

    /**
     * @param {string} commentId
     * @param {string} message
     * @returns {Promise<{ id: string }>}
     */
    replyToComment: (commentId, message) =>
      request(`/${commentId}/replies`, { method: "POST", body: { message } }),

    /**
     * @param {string} commentId
     * @param {boolean} [hidden]
     * @returns {Promise<{ success: boolean }>}
     */
    hideComment: (commentId, hidden = true) => request(`/${commentId}`, { method: "POST", body: { hide: hidden } }),

    /**
     * @param {string} commentId
     * @returns {Promise<{ success: boolean }>}
     */
    deleteComment: (commentId) => request(`/${commentId}`, { method: "DELETE" }),

    /**
     * @param {string} mediaId
     * @param {boolean} enabled
     * @returns {Promise<{ success: boolean }>}
     */
    setCommentsEnabled: (mediaId, enabled) =>
      request(`/${mediaId}`, { method: "POST", body: { comment_enabled: enabled } }),

    /**
     * Account metrics, one row per UTC day: `[{ day: "2026-09-24", reach, views, ... }]`.
     * Graph sums a `total_value` read over the whole `since`..`until` window,
     * so a total read is asked one day at a time. Without `since` the window
     * is yesterday (UTC); without `until` it ends at the start of today.
     * @param {string | null | undefined} igUserId
     * @param {AccountInsightsOptions} [options]
     * @returns {Promise<InsightDay[]>}
     */
    accountInsights: async (
      igUserId,
      { metrics = ACCOUNT_TOTAL_METRICS, period = "day", since, until, metricType = "total_value", signal } = {},
    ) => {
      const end = until === undefined ? startOfUtcDay(Date.now() / 1000) : toUnix(until);
      const start = since === undefined ? end - DAY : toUnix(since);
      const path = `/${owner(igUserId)}/insights`;
      if (metricType !== "total_value") {
        /** @type {{ data?: GraphInsight[] }} */
        const data = await request(path, {
          params: { metric: metrics, period, metric_type: metricType, since: start, until: end },
          signal,
        });
        return insightDays(data.data ?? [], dayOf(start));
      }
      /** @type {InsightDay[]} */
      const rows = [];
      for (let day = startOfUtcDay(start); day < end; day += DAY) {
        /** @type {{ data?: GraphInsight[] }} */
        const data = await request(path, {
          params: { metric: metrics, period, metric_type: "total_value", since: day, until: Math.min(day + DAY, end) },
          signal,
        });
        rows.push(...insightDays(data.data ?? [], dayOf(day)));
      }
      return rows;
    },

    /**
     * The `follower_count` time series: `[{ day, follower_count }]`. Graph
     * answers it for the last 30 days, today excluded, on accounts with at
     * least 100 followers.
     * @param {string | null | undefined} igUserId
     * @param {{ since?: DateInput, until?: DateInput, signal?: AbortSignal }} [options]
     * @returns {Promise<InsightDay[]>}
     */
    followerCount: async (igUserId, { since, until, signal } = {}) => {
      /** @type {{ data?: GraphInsight[] }} */
      const data = await request(`/${owner(igUserId)}/insights`, {
        params: {
          metric: "follower_count",
          period: "day",
          since: since === undefined ? undefined : toUnix(since),
          until: until === undefined ? undefined : toUnix(until),
        },
        signal,
      });
      return insightDays(data.data ?? [], dayOf(Date.now() / 1000));
    },

    /**
     * A media's lifetime metrics as `{ reach: 120, likes: 9, ... }`, read with
     * the metric set its `media_product_type` supports (`FEED` for anything
     * without one of its own).
     * @param {string} mediaId
     * @param {MediaInsightsOptions} [options]
     * @returns {Promise<Record<string, number>>}
     */
    mediaInsights: async (mediaId, { productType = "FEED", metrics, signal } = {}) => {
      const metricSet =
        metrics ?? (productType === "REELS" || productType === "STORY" ? MEDIA_METRICS[productType] : MEDIA_METRICS.FEED);
      /** @type {{ data?: GraphInsight[] }} */
      const data = await request(`/${mediaId}/insights`, { params: { metric: metricSet }, signal });
      /** @type {Record<string, number>} */
      const out = {};
      for (const entry of data.data ?? []) {
        const value = insightValue(entry);
        if (value !== undefined) out[entry.name] = value;
      }
      return out;
    },

    /**
     * Send a direct message. `recipient` is an Instagram-scoped user id, or
     * `{ comment_id }` for a private reply to a comment.
     * @param {MessageRecipient} recipient
     * @param {string} text
     * @param {{ igUserId?: string }} [options]
     * @returns {Promise<SendMessageResult>}
     */
    sendMessage: (recipient, text, { igUserId } = {}) =>
      request(`/${owner(igUserId)}/messages`, {
        method: "POST",
        body: { recipient: typeof recipient === "string" ? { id: recipient } : recipient, message: { text } },
      }),

    /**
     * One page of the account's direct-message conversations.
     * @param {PageOptions & { igUserId?: string }} [options]
     * @returns {Promise<GraphPage<InstagramConversation>>}
     */
    conversations: async ({ limit = 25, fields = "id,updated_time,participants", after, igUserId, signal } = {}) =>
      toPage(
        await request(`/${owner(igUserId)}/conversations`, {
          params: { platform: "instagram", fields, limit, after },
          signal,
        }),
      ),

    /**
     * One conversation with its latest messages, newest first. `limit` caps
     * the nested `messages` edge; Graph answers the details of the 20 most
     * recent messages of a thread only.
     * @param {string} id
     * @param {{ fields?: string, limit?: number, signal?: AbortSignal }} [options]
     * @returns {Promise<InstagramConversationDetail>}
     */
    conversation: (id, { fields = CONVERSATION_FIELDS, limit = 20, signal } = {}) =>
      request(`/${id}`, { params: { fields: fields.replace(/\bmessages\{/, `messages.limit(${limit}){`) }, signal }),

    /**
     * Trade the long-lived token for a fresh one (another 60 days). Graph
     * refuses a token younger than 24 hours or already expired.
     * @returns {Promise<TokenResponse>}
     */
    refreshToken: () => {
      if (!setup.refreshPath || !setup.refreshGrant)
        return Promise.reject(new InstagramError(`The ${setup.id} setup has no token refresh`, { kind: "params", retryable: false }));
      return request(setup.refreshPath, { params: { grant_type: setup.refreshGrant }, versioned: false });
    },
  };
};
