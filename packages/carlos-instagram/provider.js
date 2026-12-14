/**
 * Posts' Instagram provider over the person's own worker. The worker holds the
 * Meta app secret and the access tokens; this module holds only the worker's
 * URL and the per-device key, kept in the app's own storage. Publishing uploads
 * the media to the worker (its R2 bucket) and asks the worker to run Graph;
 * scheduling is this app's queue, with only public media URLs in the job.
 *
 * It answers the shapes Studio's `instagram` provider expects: `accounts`,
 * `queue`, `available`, `$ready`, `$state.subscribe` and the account, publish,
 * queue and read methods.
 */

import { createInstagramClient, GRAPH_VERSION } from "./client.js";
import { hostItems, publishMedia } from "./publish.js";
import { MESSAGES_SCOPE } from "./setups.js";
import { createWorkerMediaHost, releaseHosted } from "./lib/media-host.js";
import { EXPIRED_MEDIA, INTERRUPTED, STALE_AFTER_MS, dueJobs, isStale, toFailure, transition } from "./lib/queue.js";

/** @import { InstagramAccount, InstagramProviderApi, PublishRequest, PublishResult, QueueJob } from "./types.ts" */

const URL_KEY = "posts.instagram.workerUrl";
const KEY_KEY = "posts.instagram.workerKey";
const QUEUE_KEY = "posts.instagram.queue";
const TICK_MS = 30_000;
const LOGIN_WAIT_MS = 5 * 60_000;
const LOGIN_POLL_MS = 2_000;

/** @type {Map<string, string>} */
const memory = new Map();

/** @returns {{ getItem(key: string): string | null, setItem(key: string, value: string): void, removeItem(key: string): void }} */
const storage = () => {
  try {
    if (typeof localStorage !== "undefined") return localStorage;
  } catch {}
  return {
    getItem: (key) => memory.get(key) ?? null,
    setItem: (key, value) => void memory.set(key, String(value)),
    removeItem: (key) => void memory.delete(key),
  };
};

/** @returns {{ url: string, key: string }} */
export const workerConfig = () => ({
  url: (storage().getItem(URL_KEY) ?? "").trim().replace(/\/+$/, ""),
  key: (storage().getItem(KEY_KEY) ?? "").trim(),
});

/** @param {{ url?: string, key?: string }} config */
export const saveWorkerConfig = ({ url, key }) => {
  if (typeof url === "string") storage().setItem(URL_KEY, url.trim().replace(/\/+$/, ""));
  if (typeof key === "string") storage().setItem(KEY_KEY, key.trim());
  const provider = instagramProvider();
  provider.configure();
  return workerConfig();
};

export const clearWorkerConfig = () => {
  storage().removeItem(URL_KEY);
  storage().removeItem(KEY_KEY);
  instagramProvider().configure();
};

/** @param {string} at @returns {boolean} */
const isDueAt = (at) => Number.isFinite(Date.parse(at));

/** @param {unknown} error @returns {string} */
const messageOf = (error) => (error instanceof Error ? error.message : String(error));

/**
 * Build the provider. `configure` re-reads the saved worker settings; the
 * default singleton is what `apps/posts` gives the host.
 */
export const createInstagramProvider = () => {
  /** @type {{ accounts: InstagramAccount[], queue: QueueJob[], available: boolean, connecting: boolean, error: string }} */
  const state = { accounts: [], queue: [], available: false, connecting: false, error: "" };
  /** @type {Map<string, Set<(value: unknown, oldValue?: unknown) => void>>} */
  const listeners = new Map();
  /** @type {ReturnType<typeof setInterval> | null} */
  let timer = null;
  let ticking = false;
  /** @type {Promise<void> | null} */
  let loading = null;

  /** @param {string} key @param {unknown} value */
  const emit = (key, value) => {
    for (const listener of listeners.get(key) ?? []) {
      try {
        listener(value, undefined);
      } catch {}
    }
  };

  /** @param {string} key @param {(value: unknown, oldValue?: unknown) => void} listener */
  const subscribe = (key, listener) => {
    const set = listeners.get(key) ?? new Set();
    set.add(listener);
    listeners.set(key, set);
    return () => set.delete(listener);
  };

  /** @param {string} key @param {unknown} value */
  const setState = (key, value) => {
    // @ts-expect-error the key is one of the state's own fields
    state[key] = value;
    emit(key, value);
  };

  /** @returns {Promise<QueueJob[]>} */
  const readQueue = async () => {
    try {
      const raw = storage().getItem(QUEUE_KEY);
      const rows = raw ? JSON.parse(raw) : [];
      return Array.isArray(rows) ? rows : [];
    } catch {
      return [];
    }
  };

  /** @param {QueueJob[]} queue @returns {Promise<void>} */
  const writeQueue = async (queue) => {
    storage().setItem(QUEUE_KEY, JSON.stringify(queue));
    setState("queue", queue);
  };

  /** @param {string} path @param {{ method?: string, body?: unknown }} [options] @returns {Promise<Record<string, any>>} */
  const workerRequest = async (path, { method = "GET", body } = {}) => {
    const { url, key } = workerConfig();
    if (!url || !key) throw new Error("Set the Instagram worker URL and key in Posts' Accounts page first.");
    const res = await fetch(`${url}${path}`, {
      method,
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
    const answer = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(typeof answer.error === "string" && answer.error ? answer.error : `The Instagram worker answered HTTP ${res.status}.`);
    return answer;
  };

  /** @returns {Promise<void>} */
  const loadAccounts = async () => {
    const { url, key } = workerConfig();
    const configured = Boolean(url && key);
    state.available = configured;
    if (!configured) {
      setState("accounts", []);
      return;
    }
    try {
      const answer = await workerRequest("/accounts");
      setState("accounts", Array.isArray(answer.accounts) ? answer.accounts : []);
      if (state.error) setState("error", "");
    } catch (error) {
      setState("error", messageOf(error));
    }
    emit("available", state.available);
  };

  /** @returns {Promise<void>} */
  const loadQueue = async () => setState("queue", await readQueue());

  /** @param {string} accountId */
  const clientFor = (accountId) => {
    const { url, key } = workerConfig();
    if (!url || !key) throw new Error("Set the Instagram worker URL and key in Posts' Accounts page first.");
    /** @type {import("./types.ts").FetchLike} */
    const graphFetch = async (input, init = {}) => {
      const target = new URL(String(input));
      const versioned = target.pathname.startsWith(`/${GRAPH_VERSION}/`);
      const path = versioned ? target.pathname.slice(GRAPH_VERSION.length + 1) : target.pathname;
      /** @type {Record<string, string>} */
      const params = {};
      for (const [name, value] of target.searchParams) if (name !== "access_token") params[name] = value;
      /** @type {Record<string, string> | undefined} */
      let form;
      if (init.method === "POST") {
        const fields = new URLSearchParams(String(init.body ?? ""));
        fields.delete("access_token");
        form = Object.fromEntries(fields);
      }
      const res = await fetch(`${url}/graph`, {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({ account: accountId, path, method: init.method ?? "GET", params, body: form, versioned }),
      });
      return res;
    };
    return createInstagramClient({ token: "worker", fetch: graphFetch, version: GRAPH_VERSION, userId: accountId });
  };

  /** @returns {Promise<InstagramAccount>} */
  const waitForLogin = async () => {
    /** @type {Map<string, string>} */
    const known = new Map(state.accounts.map((account) => [account.id, `${account.connectedAt}|${account.refreshedAt}`]));
    const end = Date.now() + LOGIN_WAIT_MS;
    while (Date.now() < end) {
      await new Promise((resolve) => setTimeout(resolve, LOGIN_POLL_MS));
      await loadAccounts();
      const found = state.accounts.find((account) => known.get(account.id) !== `${account.connectedAt}|${account.refreshedAt}`);
      if (found) return found;
    }
    throw new Error("The Instagram login did not finish. If the window is still open, finish the login there and tap Refresh.");
  };

  /** @param {{ messages?: boolean }} [options] @returns {Promise<InstagramAccount>} */
  const connect = async ({ messages = false } = {}) => {
    const { url } = workerConfig();
    if (!url) throw new Error("Set the Instagram worker URL and key in Posts' Accounts page first.");
    if (typeof window === "undefined") throw new Error("Connect Instagram from the Posts app.");
    if (state.connecting) throw new Error("An Instagram login is already open.");
    setState("connecting", true);
    try {
      const opened = window.open(`${url}/oauth/start${messages ? "?messages=1" : ""}`, "instagram-oauth", "popup,width=600,height=760");
      if (!opened) throw new Error(`The login window was blocked. Open ${url}/oauth/start in a browser, then tap Refresh.`);
      return await waitForLogin();
    } finally {
      setState("connecting", false);
    }
  };

  /** @param {string} token @param {{ accountId?: string }} [options] @returns {Promise<InstagramAccount>} */
  const connectWithToken = async (token, { accountId } = {}) => {
    const answer = await workerRequest("/accounts/token", { method: "POST", body: { access_token: token, ...(accountId ? { accountId } : {}) } });
    await loadAccounts();
    return /** @type {InstagramAccount} */ (answer.account);
  };

  /** @param {string} id @returns {Promise<void>} */
  const disconnect = async (id) => {
    await workerRequest(`/accounts/${encodeURIComponent(id)}`, { method: "DELETE" });
    await loadAccounts();
  };

  /** @param {string} id @returns {Promise<InstagramAccount | null>} */
  const refreshAccount = async (id) => {
    const answer = await workerRequest(`/accounts/${encodeURIComponent(id)}/refresh`, { method: "POST" });
    await loadAccounts();
    return /** @type {InstagramAccount | null} */ (answer.account ?? null);
  };

  /** @param {string} _accountId @param {readonly string[]} keys */
  const release = async (_accountId, keys) => {
    const { url, key } = workerConfig();
    if (!keys.length || !url || !key) return;
    try {
      await releaseHosted({ serverUrl: url, key, fetch: fetch }, keys);
    } catch {}
  };

  /** @param {PublishRequest} request @returns {Promise<PublishResult>} */
  const publishNow = async (request) => {
    const { url, key } = workerConfig();
    if (!url || !key) throw new Error("Set the Instagram worker URL and key in Posts' Accounts page first.");
    const host = createWorkerMediaHost({ serverUrl: url, key, fetch: fetch });
    const result = await publishMedia(clientFor(request.accountId), host, request);
    return { mediaId: result.mediaId, permalink: result.permalink, containerId: result.containerId, hostedUrls: result.hostedUrls };
  };

  /** @param {PublishRequest} request @param {string} at @param {{ id?: string, ref?: string }} [options] @returns {Promise<QueueJob>} */
  const schedule = async (request, at, { id = crypto.randomUUID(), ref } = {}) => {
    if (!request.accountId) throw new Error("Choose the Instagram account to publish to.");
    if (!isDueAt(at)) throw new Error(`"${at}" is not a time to publish at.`);
    const { url, key } = workerConfig();
    if (!url || !key) throw new Error("Set the Instagram worker URL and key in Posts' Accounts page first.");
    const host = createWorkerMediaHost({ serverUrl: url, key, fetch: fetch });
    const staged = await hostItems(request, host);
    const now = new Date().toISOString();
    /** @type {QueueJob} */
    const job = {
      id,
      ...(ref ? { ref } : {}),
      accountId: request.accountId,
      request: staged.request,
      hosted: staged.hosted.map((media) => ({ key: media.key })),
      dueAt: new Date(at).toISOString(),
      attempts: 0,
      lastError: null,
      status: "queued",
      createdAt: now,
      updatedAt: now,
    };
    const queue = (await readQueue()).filter((entry) => entry.id !== id);
    await writeQueue([...queue, job]);
    ensureTimer();
    return job;
  };

  /** @param {string} id @returns {Promise<QueueJob | null>} */
  const cancel = async (id) => {
    const queue = await readQueue();
    const job = queue.find((entry) => entry.id === id);
    if (!job || job.status === "publishing" || job.status === "published" || job.status === "cancelled") return job ?? null;
    const next = { ...transition(job, { type: "cancelled" }), hosted: [] };
    await writeQueue(queue.map((entry) => (entry.id === id ? next : entry)));
    await release(job.accountId, job.hosted.map(({ key }) => key));
    return next;
  };

  /** @param {string} id @returns {Promise<QueueJob | null>} */
  const retry = async (id) => {
    const queue = await readQueue();
    const job = queue.find((entry) => entry.id === id);
    if (!job || job.status === "publishing" || job.status === "published" || job.released) return job ?? null;
    const next = transition(job, { type: "retried" });
    await writeQueue(queue.map((entry) => (entry.id === id ? next : entry)));
    ensureTimer();
    return next;
  };

  /** @param {string} id @returns {Promise<void>} */
  const remove = async (id) => {
    const queue = await readQueue();
    const job = queue.find((entry) => entry.id === id);
    if (!job) return;
    await writeQueue(queue.filter((entry) => entry.id !== id));
    if (job.status !== "publishing") await release(job.accountId, job.hosted.map(({ key }) => key));
  };

  /** @param {QueueJob} job @returns {Promise<QueueJob>} */
  const run = async (job) => {
    const queue = await readQueue();
    const current = queue.find((entry) => entry.id === job.id);
    if (!current || current.status !== "queued") return current ?? job;
    const started = transition(current, { type: "started" });
    await writeQueue(queue.map((entry) => (entry.id === current.id ? started : entry)));
    try {
      const result = await publishMedia(clientFor(current.accountId), null, current.request);
      const latest = (await readQueue()).find((entry) => entry.id === current.id) ?? started;
      const published = { ...transition(latest, { type: "published", result }), hosted: [] };
      await writeQueue((await readQueue()).map((entry) => (entry.id === current.id ? published : entry)));
      await release(current.accountId, current.hosted.map(({ key }) => key));
      return published;
    } catch (error) {
      const failure = toFailure(error);
      const latest = (await readQueue()).find((entry) => entry.id === current.id) ?? started;
      const failed = transition(latest, { type: "failed", error: failure });
      const next = failed.status === "failed" ? { ...failed, hosted: [] } : failed;
      await writeQueue((await readQueue()).map((entry) => (entry.id === current.id ? next : entry)));
      if (next.status === "failed") await release(current.accountId, current.hosted.map(({ key }) => key));
      return next;
    }
  };

  /** @returns {Promise<void>} */
  const tick = async () => {
    if (ticking || !workerConfig().url) return;
    ticking = true;
    try {
      const queue = await readQueue();
      for (const job of queue.filter((entry) => entry.status === "publishing")) {
        const failure = transition(job, { type: "failed", error: INTERRUPTED });
        await writeQueue((await readQueue()).map((entry) => (entry.id === job.id ? { ...failure, hosted: [] } : entry)));
      }
      for (const job of queue.filter((entry) => isStale(entry, Date.now(), STALE_AFTER_MS))) {
        const failure = transition(job, { type: "failed", error: EXPIRED_MEDIA });
        await writeQueue((await readQueue()).map((entry) => (entry.id === job.id ? { ...failure, hosted: [] } : entry)));
      }
      const held = new Set();
      for (const job of dueJobs(await readQueue(), Date.now())) {
        if (held.has(job.accountId)) continue;
        const next = await run(job);
        if (next.lastError && next.status !== "published") held.add(job.accountId);
      }
    } finally {
      ticking = false;
    }
  };

  const ensureTimer = () => {
    if (timer !== null || typeof setInterval === "undefined" || !workerConfig().url) return;
    timer = setInterval(() => void tick(), TICK_MS);
    /** @type {{ unref?: () => void }} */ (/** @type {unknown} */ (timer)).unref?.();
  };

  /** @returns {Promise<void>} */
  const refresh = async () => {
    if (loading) return loading;
    loading = (async () => {
      await loadQueue();
      await loadAccounts();
      if (workerConfig().url) {
        await tick();
        ensureTimer();
      }
    })().finally(() => {
      loading = null;
    });
    return loading;
  };

  /** @param {string | undefined} id */
  const firstAccountId = (id) => {
    if (id) return id;
    const first = state.accounts[0];
    if (!first) throw new Error("Connect an Instagram account first.");
    return first.id;
  };

  /** @type {InstagramProviderApi} */
  const api = {
    get accounts() {
      return state.accounts;
    },
    get queue() {
      return state.queue;
    },
    get available() {
      return state.available;
    },
    get connecting() {
      return state.connecting;
    },
    get error() {
      return state.error;
    },
    get activeId() {
      return state.accounts[0]?.id ?? "";
    },
    get progress() {
      return null;
    },
    get running() {
      return "";
    },
    $ready: Promise.resolve(),
    $state: { subscribe },
    configure() {
      void refresh();
    },
    account: (id) => state.accounts.find((account) => account.id === id) ?? null,
    connect: (options = {}) => connect({ messages: Boolean(options.scopes?.includes(MESSAGES_SCOPE)) }),
    connectWithToken,
    disconnect,
    refreshAccount,
    async enableMessages(id) {
      try {
        await connect({ messages: true });
        await refreshAccount(id).catch(() => null);
        return "";
      } catch (error) {
        return messageOf(error);
      }
    },
    canMessage: (id) => {
      const account = state.accounts.find((entry) => entry.id === id);
      return Boolean(account?.scopes?.includes(MESSAGES_SCOPE));
    },
    publishNow,
    schedule,
    cancel,
    retry,
    remove,
    job: (id) => state.queue.find((entry) => entry.id === id) ?? null,
    media: (accountId, options) => clientFor(accountId).media({ ...options, igUserId: accountId }),
    comments: (mediaId, options, accountId) => clientFor(firstAccountId(accountId)).comments(mediaId, options),
    insights: (accountId, options) => clientFor(accountId).accountInsights(accountId, options),
    messages: (accountId, options) => clientFor(accountId).conversations({ ...options, igUserId: accountId }),
    conversation: (accountId, id, options) => clientFor(accountId).conversation(id, options),
    sendMessage: (accountId, recipient, text) => clientFor(accountId).sendMessage(recipient, text, { igUserId: accountId }),
    refresh,
  };
  api.$ready = refresh();
  return api;
};

/** @type {ReturnType<typeof createInstagramProvider> | null} */
let singleton = null;

/** The one provider Posts gives `configureHost`. @returns {ReturnType<typeof createInstagramProvider>} */
export const instagramProvider = () => {
  if (singleton === null) singleton = createInstagramProvider();
  return singleton;
};

