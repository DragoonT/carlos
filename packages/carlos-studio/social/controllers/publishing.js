/**
 * Instagram for the social unit: profiles linked to the accounts the
 * `instagram` controller connects, posts published now or queued for their
 * scheduled time, the queue's results mirrored into each post's publications,
 * the account's media synced in as posts, insights pulled into metrics, the
 * comments of a published post and the comments inbox over every recent one.
 * The package is optional: a guarded dynamic import loads it, and without it
 * `available()` is false, nothing subscribes, and the members that need it
 * throw.
 */

import { defineMixin } from "@lightstart/light/controller";
import { resource } from "@lightstart/light/controller/resource";
import { dialogs } from "../../host/index.js";
import { guessMime } from "../../host/assets.js";
import { getPost, getProfile, listPosts, listProfiles, newPost, newProfile, setPostStatus } from "../lib/store.js";
import { readBlob } from "../lib/storage.js";
import { commentKey, flattenComments, summarizeComments } from "../lib/comments.js";
import {
  accountInsightsToDays,
  matchPublication,
  mediaNodeToPost,
  newComments,
  publishBlockers,
  publishKind,
  stageOf,
  toPublishRequest,
} from "../lib/instagram-map.js";
import { mergeAccountInsights, readAccountInsights } from "../lib/insights-store.js";
import { loadInstagram } from "../lib/instagram.js";

/** @import { SocialController } from "../../controllers/controller-types.d.ts" */
/** @import { InstagramAccount, InstagramApi, InstagramComment, Post, Publication, PublicationPatch, PublishingLimit, PublishingState, SocialProfile } from "../types.ts" */
/** @import { PublishProgress, QueueJob } from "../types.ts" */

const RECONCILE_DELAY_MS = 300;
const HOUR_MS = 3_600_000;
const DAY_MS = 24 * HOUR_MS;
const AUTO_PULL_MS = 6 * HOUR_MS;
const ACCOUNT_INSIGHTS_WINDOW_MS = 30 * DAY_MS;
const COMMENTS_WINDOW_MS = 90 * DAY_MS;
const SYNC_EVERY_MS = 15 * 60_000;
const LATE_GRACE_MS = 10 * 60_000;
const MAX_COMMENTS = 500;
const MISSED = "The scheduled time passed before the post was queued. Publish it now or schedule it again.";
const COMMENT_WRITE_MISSING = "The Instagram tool does not expose comment replies, hiding or deleting yet.";

/** @param {string} postId @param {string} accountId */
const jobIdFor = (postId, accountId) => `${postId}:${accountId}`;

/** @param {unknown} error @returns {string} */
const messageOf = (error) => (error instanceof Error ? error.message : String(error));

/** @param {string} a @param {string} b */
const sameInstant = (a, b) => Date.parse(a) === Date.parse(b);

/** @param {string} handle */
const handleKey = (handle) => String(handle || "").trim().replace(/^@+/, "").toLowerCase();

/** @param {string} uri */
const fileName = (uri) => decodeURIComponent(uri.split("/").pop() || uri);

/** @param {string} uri @param {Blob} blob */
const mimeOf = (uri, blob) => {
  const ext = /\.([a-z0-9]+)$/i.exec(uri)?.[1]?.toLowerCase() ?? "";
  return guessMime(ext === "jpeg" ? "jpg" : ext, blob.type || undefined);
};

/** @param {InstagramComment[]} comments @returns {string | null} */
const newestTimestamp = (comments) => {
  let newest = Number.NEGATIVE_INFINITY;
  for (const comment of newComments(comments, null)) newest = Math.max(newest, Date.parse(comment.timestamp || ""));
  return Number.isFinite(newest) ? new Date(newest).toISOString() : null;
};

/** @returns {import("../types.ts").ReconcileSummary} */
const emptySummary = () => ({ enqueued: 0, cancelled: 0, failed: 0, published: 0 });

export const publishing = defineMixin(/** @satisfies {ThisType<SocialController>} */ ({
  props: {
    publishing: /** @type {Record<string, PublishingState>} */ ({}),
    insightsPulledAt: "",
    commentsSeen: /** @type {Record<string, string>} */ ({}),
    commentsUnread: 0,
    privateReplies: /** @type {Record<string, string>} */ ({}),
    instagramSyncedAt: /** @type {Record<string, string>} */ ({}),
    syncingInstagram: false,
    instagramAvailable: false,
    instagramAccounts: /** @type {InstagramAccount[]} */ ([]),
  },
  sync: {
    insightsPulledAt: { to: "local", key: "social_insights_pulled_at" },
    commentsSeen: { to: "local", key: "social_comments_seen" },
    privateReplies: { to: "local", key: "social_private_replies" },
    instagramSyncedAt: { to: "local", key: "social_instagram_synced_at" },
  },
  _instagram: /** @type {InstagramApi | null} */ (null),
  _commentResources: /** @type {Map<string, import("@lightstart/light/controller").Resource<InstagramComment[]>>} */ (new Map()),
  _commentsInbox: /** @type {import("@lightstart/light/controller").Resource<import("../types.ts").CommentsInbox> | null} */ (null),
  _syncing: /** @type {Promise<{ created: number, matched: number }> | null} */ (null),
  _inboxWatch: /** @type {Map<import("@lightstart/light/controller").Resource<InstagramComment[]>, () => void>} */ (new Map()),
  _editFlushers: /** @type {Map<string, () => Promise<unknown>>} */ (new Map()),
  _reconciling: /** @type {Promise<import("../types.ts").ReconcileSummary> | null} */ (null),
  _reconcileAgain: false,
  _reconcileTimer: /** @type {number | ReturnType<typeof setTimeout>} */ (0),
  _autoPullAt: 0,

  async connected() {
    this.$own([
      () => {
        clearTimeout(this._reconcileTimer);
        for (const off of this._inboxWatch.values()) off();
        this._inboxWatch.clear();
        this._commentsInbox?.dispose();
        for (const res of this._commentResources.values()) res.dispose();
      },
      this.$state.subscribe("scope", () => this._commentsInbox?.invalidate()),
    ]);
    const api = await loadInstagram();
    if (!api) return;
    this._instagram = api;
    await api.$ready.catch(() => undefined);
    if (!api.available) return;
    this.instagramAvailable = true;
    this.instagramAccounts = [...api.accounts];
    this.$own([
      api.$state.subscribe("available", (/** @type {unknown} */ value) => {
        this.instagramAvailable = Boolean(value);
      }),
      api.$state.subscribe("accounts", (/** @type {unknown} */ value) => {
        this.instagramAccounts = Array.isArray(value) ? /** @type {InstagramAccount[]} */ ([...value]) : [];
        this._queueReconcile();
      }),
      api.$state.subscribe("queue", () => this._queueReconcile()),
    ]);
    this._queueReconcile();
  },

  /** @returns {boolean} */
  available() {
    return this.instagramAvailable && Boolean(this._instagram);
  },

  /** @returns {InstagramApi} */
  _requireInstagram() {
    if (!this.available() || !this._instagram) throw new Error("This app does not include Instagram publishing.");
    return this._instagram;
  },

  /**
   * @param {Pick<SocialProfile, "instagramAccountId"> | null | undefined} profile
   * @returns {InstagramAccount | null}
   */
  accountFor(profile) {
    if (!profile?.instagramAccountId || !this.available() || !this._instagram) return null;
    return this._instagram.account(profile.instagramAccountId);
  },

  /**
   * @param {Pick<SocialProfile, "instagramAccountId"> | null | undefined} profile
   * @returns {"connected" | "expired" | "revoked" | "none"}
   */
  connection(profile) {
    const account = this.accountFor(profile);
    if (!account) return "none";
    return account.status === "active" ? "connected" : /** @type {"expired" | "revoked"} */ (account.status);
  },

  /** @returns {boolean} */
  hasConnectedProfiles() {
    return this.available() && listProfiles().some((profile) => this.connection(profile) === "connected");
  },

  /**
   * @param {string} profileId
   * @returns {{ profile: SocialProfile, accountId: string }}
   */
  _connectedProfile(profileId) {
    const profile = listProfiles().find((entry) => entry.id === profileId);
    if (!profile) throw new Error("Profile not found.");
    if (!profile.instagramAccountId || this.connection(profile) !== "connected")
      throw new Error("This profile is not connected to Instagram.");
    return { profile, accountId: profile.instagramAccountId };
  },

  /**
   * @param {{ profileId?: string | null }} [options]
   * @returns {Promise<SocialProfile>}
   */
  async connectInstagram({ profileId = null } = {}) {
    const api = this._requireInstagram();
    return this.linkProfile(profileId, await api.connect());
  },

  /**
   * @param {string | null} profileId
   * @param {string} token
   * @returns {Promise<SocialProfile>}
   */
  async connectInstagramWithToken(profileId, token) {
    const api = this._requireInstagram();
    return this.linkProfile(profileId, await api.connectWithToken(token));
  },

  /**
   * Put a new token in place of a linked account's, then read the account's
   * profile again.
   * @param {string} profileId
   * @param {string} token
   * @returns {Promise<SocialProfile>}
   */
  async replaceInstagramToken(profileId, token) {
    const api = this._requireInstagram();
    const profile = listProfiles().find((entry) => entry.id === profileId);
    if (!profile?.instagramAccountId) throw new Error("This account is not connected to Instagram yet.");
    return this.linkProfile(profileId, await api.connectWithToken(token, { accountId: profile.instagramAccountId }));
  },

  /**
   * @param {string | null} profileId
   * @param {InstagramAccount} account
   * @returns {Promise<SocialProfile>}
   */
  async linkProfile(profileId, account) {
    const profiles = listProfiles();
    const handle = handleKey(account.username);
    const match =
      profiles.find((entry) => entry.id === profileId) ??
      profiles.find((entry) => entry.instagramAccountId === account.id) ??
      profiles.find((entry) => entry.platform === "instagram" && handleKey(entry.handle) === handle) ??
      null;
    const base = (match && (await getProfile(match.id))) || newProfile({ platform: "instagram" });
    const now = new Date().toISOString();
    const count = account.followersCount;
    /** @type {SocialProfile} */
    const saved = await this.saveProfile({
      ...base,
      platform: "instagram",
      handle: account.username,
      displayName: account.name || base.displayName || account.username,
      avatar: account.profilePictureUrl || base.avatar,
      instagramAccountId: account.id,
      connectedAt: now,
      ...(typeof count === "number" ? { followerSnapshots: [...(base.followerSnapshots ?? []), { at: now, count }] } : {}),
    });
    this._queueReconcile();
    return saved;
  },

  /**
   * @param {string} profileId
   * @returns {Promise<SocialProfile | null>}
   */
  async refreshProfile(profileId) {
    const api = this._requireInstagram();
    const { accountId } = this._connectedProfile(profileId);
    return this._recordProfile(profileId, await api.refreshAccount(accountId));
  },

  /**
   * @param {string} profileId
   * @param {InstagramAccount | null} account
   * @param {Partial<SocialProfile>} [patch]
   * @param {SocialProfile | null} [base]
   * @returns {Promise<SocialProfile | null>}
   */
  async _recordProfile(profileId, account, patch = {}, base = null) {
    const profile = base ?? (await getProfile(profileId));
    if (!profile) return null;
    const count = account?.followersCount;
    return this.saveProfile({
      ...profile,
      ...(account?.profilePictureUrl ? { avatar: account.profilePictureUrl } : {}),
      ...(typeof count === "number" ? { followerSnapshots: [...profile.followerSnapshots, { at: new Date().toISOString(), count }] } : {}),
      ...patch,
    });
  },

  /**
   * @param {string} profileId
   * @returns {Promise<SocialProfile>}
   */
  async disconnectInstagram(profileId) {
    const api = this._requireInstagram();
    const profile = await getProfile(profileId);
    if (!profile) throw new Error("Profile not found.");
    const accountId = profile.instagramAccountId;
    const shared = listProfiles().some((entry) => entry.id !== profileId && entry.instagramAccountId === accountId);
    if (accountId && !shared && api.account(accountId)) await api.disconnect(accountId);
    /** @type {SocialProfile} */
    const saved = await this.saveProfile({ ...profile, instagramAccountId: null, connectedAt: null });
    this._queueReconcile();
    return saved;
  },

  /**
   * @param {string} accountId
   * @returns {Promise<string>}
   */
  async enableMessages(accountId) {
    const api = this._requireInstagram();
    const error = await api.enableMessages(accountId);
    if (!error) this.instagramAccounts = [...api.accounts];
    return error;
  },

  /**
   * Let an open editor write its pending edits of a post before the post is
   * published or scheduled. Answers the release.
   * @param {string} postId
   * @param {() => Promise<unknown>} flush
   * @returns {() => void}
   */
  holdPostEdits(postId, flush) {
    this._editFlushers.set(postId, flush);
    return () => {
      if (this._editFlushers.get(postId) === flush) this._editFlushers.delete(postId);
    };
  },

  /**
   * @param {string} postId
   * @returns {Promise<void>}
   */
  async flushPostEdits(postId) {
    await this._editFlushers.get(postId)?.();
  },

  /**
   * Mark a post scheduled: at its time when it has one, tomorrow morning in
   * the audience's timezone when it does not.
   * @param {string} postId
   * @returns {Promise<Post>}
   */
  async schedulePost(postId) {
    await this.flushPostEdits(postId);
    const post = await getPost(postId);
    if (!post) throw new Error("Post not found.");
    if (post.status === "posted") throw new Error("This post is already published.");
    const next = setPostStatus(post, "scheduled");
    if (Date.parse(next.scheduledAt || "") < Date.now()) throw new Error("The time under When has passed. Pick a later one.");
    return next === post ? post : this.savePost(next);
  },

  /**
   * @param {Post} post
   * @param {string} profileId
   * @returns {string[]}
   */
  blockers(post, profileId) {
    const profile = listProfiles().find((entry) => entry.id === profileId);
    if (!profile) return ["The account is not in this workspace."];
    return publishBlockers({ post, profile, account: this.accountFor(profile) });
  },

  /**
   * The publishing limit is not part of the Instagram tool's page API yet.
   * @param {string} accountId
   * @returns {import("@lightstart/light/controller").Resource<PublishingLimit>}
   */
  quota(accountId) {
    const load = /** @type {() => Promise<PublishingLimit>} */ (async () => {
      throw new Error("The publishing limit is unavailable through the Instagram tool.");
    });
    return resource(load, { name: `social:quota:${accountId}`, ready: false });
  },

  /**
   * @param {Post} post
   * @returns {Promise<{ items: Array<{ blob: Blob, mime: string, alt?: string }>, cover: { blob: Blob, mime: string } | null }>}
   */
  async _loadMedia(post) {
    /** @type {Array<{ blob: Blob, mime: string, alt?: string }>} */
    const items = [];
    for (const uri of post.assets) {
      const blob = await readBlob(uri);
      if (!blob) throw new Error(`Could not read ${fileName(uri)}.`);
      items.push({ blob, mime: mimeOf(uri, blob) });
    }
    const coverUri = publishKind(post) === "reel" ? post.coverUri : null;
    const coverBlob = coverUri ? await readBlob(coverUri) : null;
    return { items, cover: coverUri && coverBlob ? { blob: coverBlob, mime: mimeOf(coverUri, coverBlob) } : null };
  },

  /**
   * @param {string} postId
   * @param {PublishingState | null} state
   * @returns {void}
   */
  _trackPublish(postId, state) {
    const next = { ...this.publishing };
    if (state) next[postId] = state;
    else delete next[postId];
    this.publishing = next;
  },

  /**
   * @param {string} postId
   * @param {{ profileIds?: string[], onProgress?: (progress: PublishProgress & { profileId: string, stage: import("../types.ts").PublishStage }) => void }} [options]
   * @returns {Promise<Record<string, Publication>>}
   */
  async publishPost(postId, { profileIds, onProgress } = {}) {
    const api = this._requireInstagram();
    await this.flushPostEdits(postId);
    const post = await getPost(postId);
    if (!post) throw new Error("Post not found.");
    const profiles = listProfiles();
    const explicit = Boolean(profileIds?.length);
    const ids = profileIds?.length ? profileIds : post.profileIds.filter((id) => !post.publications[id]?.mediaId);
    /** @type {Array<{ profile: SocialProfile, account: InstagramAccount }>} */
    const targets = [];
    for (const id of ids) {
      const profile = profiles.find((entry) => entry.id === id);
      if (!profile || (!explicit && this.connection(profile) !== "connected")) continue;
      const blockers = this.blockers(post, profile.id);
      if (blockers.length) throw new Error(blockers[0]);
      const account = this.accountFor(profile);
      if (!account) throw new Error("Connect the Instagram account first.");
      if (api.queue.some((job) => job.id === jobIdFor(post.id, account.id) && job.status === "publishing"))
        throw new Error("This post is publishing on schedule right now.");
      targets.push({ profile, account });
    }
    if (!targets.length) throw new Error("Connect an Instagram account to this post first.");
    const media = await this._loadMedia(post);
    /** @type {Record<string, Publication>} */
    const results = {};
    /** @type {unknown[]} */
    const errors = [];
    try {
      for (const { profile, account } of targets) {
        this._trackPublish(post.id, { profileId: profile.id, stage: "hosting" });
        try {
          const queued = api.queue.find((job) => job.id === jobIdFor(post.id, account.id) && job.status === "queued");
          if (queued) await api.cancel(queued.id);
          const request = toPublishRequest({ post, profile, account, ...media });
          const result = await api.publishNow(request);
          const stage = stageOf("done");
          onProgress?.({ step: "done", profileId: profile.id, stage });
          const written = await this.writePublication(post.id, profile.id, {
            mediaId: result.mediaId,
            permalink: result.permalink,
            publishedAt: new Date().toISOString(),
            kind: request.kind,
          });
          if (written) results[profile.id] = written;
          this._notify("success", "Published on Instagram", `${post.title} on @${profile.handle}.`);
        } catch (error) {
          errors.push(error);
          const written = await this.writePublication(post.id, profile.id, { error: messageOf(error) });
          if (written) results[profile.id] = written;
          this._notify("error", "Publishing failed", `${post.title} on @${profile.handle}: ${messageOf(error)}`);
        }
      }
    } finally {
      this._trackPublish(post.id, null);
    }
    if (errors.length) throw errors[0];
    return results;
  },

  /**
   * @param {string} postId
   * @param {string} profileId
   * @param {PublicationPatch} patch
   * @returns {Promise<Publication | null>}
   */
  async writePublication(postId, profileId, patch) {
    const post = await getPost(postId);
    if (!post) return null;
    /** @type {PublicationPatch} */
    const merged = { ...post.publications[profileId], ...patch };
    const next = { ...post, publications: { ...post.publications }, postedUrls: { ...post.postedUrls } };
    if (patch.mediaId) {
      Object.assign(merged, { jobId: null, dueAt: null, error: null });
      next.status = "posted";
      next.postedAt = post.postedAt || patch.publishedAt || new Date().toISOString();
      if (patch.permalink) next.postedUrls[profileId] = patch.permalink;
    } else if (patch.error) {
      Object.assign(merged, { jobId: null, dueAt: null });
      if (!Object.entries(post.publications).some(([id, pub]) => id !== profileId && pub.mediaId)) next.status = "failed";
    }
    const publication = /** @type {Publication} */ (Object.fromEntries(Object.entries(merged).filter(([, value]) => value != null)));
    if (Object.keys(publication).length) next.publications[profileId] = publication;
    else delete next.publications[profileId];
    await this.savePost(next);
    return next.publications[profileId] ?? null;
  },

  /** @returns {void} */
  _queueReconcile() {
    clearTimeout(this._reconcileTimer);
    this._reconcileTimer = globalThis.setTimeout(() => {
      this._reconcileTimer = 0;
      this.reconcileJobs()
        .catch((error) => console.warn("[social] syncing posts with the Instagram queue failed:", messageOf(error)))
        .then(() => this._autoPullInsights());
    }, RECONCILE_DELAY_MS);
  },

  /** @returns {Promise<import("../types.ts").ReconcileSummary>} */
  reconcileJobs() {
    if (!this.available()) return Promise.resolve(emptySummary());
    if (this._reconciling) {
      this._reconcileAgain = true;
      return this._reconciling;
    }
    const run = async () => {
      try {
        const total = emptySummary();
        do {
          this._reconcileAgain = false;
          const pass = await this._reconcilePass();
          for (const key of /** @type {Array<keyof import("../types.ts").ReconcileSummary>} */ (Object.keys(total))) total[key] += pass[key];
        } while (this._reconcileAgain);
        return total;
      } finally {
        this._reconciling = null;
      }
    };
    this._reconciling = run();
    return this._reconciling;
  },

  /** @returns {Promise<import("../types.ts").ReconcileSummary>} */
  async _reconcilePass() {
    const api = this._requireInstagram();
    const summary = emptySummary();
    const now = Date.now();
    const jobs = new Map(api.queue.map((job) => [job.id, job]));
    const profiles = new Map(listProfiles().map((profile) => [profile.id, profile]));
    const posts = listPosts();
    /** @type {Set<string>} */
    const wanted = new Set();
    for (const entry of posts)
      for (const profileId of entry.profileIds) {
        const profile = profiles.get(profileId);
        const publication = entry.publications[profileId] || {};
        if (!profile || profile.platform !== "instagram" || publication.mediaId) continue;
        const { keep, change } = await this._reconcileTarget(entry, profile, publication, jobs, now);
        if (keep) wanted.add(keep);
        if (change) summary[change]++;
      }
    const postIds = new Set(posts.map((post) => post.id));
    for (const job of api.queue)
      if (job.status === "queued" && job.ref && postIds.has(job.ref) && job.id === jobIdFor(job.ref, job.accountId) && !wanted.has(job.id)) {
        await api.cancel(job.id);
        summary.cancelled++;
      }
    return summary;
  },

  /**
   * @param {Post} entry
   * @param {SocialProfile} profile
   * @param {Publication} publication
   * @param {Map<string, QueueJob>} jobs
   * @param {number} now
   * @returns {Promise<{ keep?: string, change?: keyof import("../types.ts").ReconcileSummary }>}
   */
  async _reconcileTarget(entry, profile, publication, jobs, now) {
    const api = this._requireInstagram();
    const account = this.accountFor(profile);
    const id = account ? jobIdFor(entry.id, account.id) : null;
    const job = (publication.jobId && jobs.get(publication.jobId)) || (id && jobs.get(id)) || null;
    const tracked = Boolean(job) && job?.id === publication.jobId;
    if (job?.status === "published" && job.result) {
      await this.writePublication(entry.id, profile.id, {
        mediaId: job.result.mediaId,
        permalink: job.result.permalink,
        publishedAt: job.updatedAt,
        kind: job.request.kind,
      });
      return { change: "published" };
    }
    if (job?.status === "publishing") return { keep: job.id };
    const expiredMedia = Boolean(job) && tracked && job?.status === "failed" && job.lastError?.kind === "expired-media";
    if (job && tracked && job.status === "failed" && !expiredMedia) {
      await this.writePublication(entry.id, profile.id, { error: job.lastError?.message || "Publishing failed." });
      return { change: "failed" };
    }
    const dueMs = entry.status === "scheduled" ? Date.parse(entry.scheduledAt || "") : Number.NaN;
    if (!Number.isFinite(dueMs)) {
      if (publication.jobId || publication.dueAt) await this.writePublication(entry.id, profile.id, { jobId: null, dueAt: null });
      return {};
    }
    if (!id || !account || account.status !== "active") return {};
    const dueAt = new Date(dueMs).toISOString();
    const enqueuedFor = tracked && publication.dueAt ? publication.dueAt : job?.dueAt;
    if (job?.status === "queued" && job.id === id && enqueuedFor && sameInstant(enqueuedFor, dueAt)) {
      if (publication.jobId !== id || publication.dueAt !== dueAt || publication.error)
        await this.writePublication(entry.id, profile.id, { jobId: id, dueAt, error: null });
      return { keep: id };
    }
    for (const staleId of new Set([publication.jobId, id])) {
      const stale = staleId ? jobs.get(staleId) : null;
      if (!stale) continue;
      if (stale.status === "queued") await api.cancel(stale.id);
      await api.remove(stale.id);
    }
    if (!expiredMedia && dueMs < now - (publication.jobId && !job ? 0 : LATE_GRACE_MS)) {
      await this.writePublication(entry.id, profile.id, { error: MISSED });
      this._notify("error", "Scheduled post missed", `${entry.title} on @${profile.handle}. ${MISSED}`);
      return { change: "failed" };
    }
    try {
      const post = await getPost(entry.id);
      if (!post) return {};
      const blockers = publishBlockers({ post, profile, account });
      if (blockers.length) throw new Error(blockers[0]);
      const request = toPublishRequest({ post, profile, account, ...(await this._loadMedia(post)) });
      const runAt = expiredMedia ? new Date(Math.max(dueMs, now)).toISOString() : dueAt;
      await api.schedule(request, runAt, { id, ref: post.id });
      await this.writePublication(post.id, profile.id, { jobId: id, dueAt, error: null });
      return { keep: id, change: "enqueued" };
    } catch (error) {
      await this.writePublication(entry.id, profile.id, { error: messageOf(error) });
      this._notify("error", "Could not schedule the post", `${entry.title} on @${profile.handle}: ${messageOf(error)}`);
      return { change: "failed" };
    }
  },

  /**
   * @param {string | null} [profileId]
   * @param {{ limit?: number }} [options]
   * @returns {Promise<{ created: number, matched: number }>}
   */
  async syncInstagram(profileId = null, { limit = 200 } = {}) {
    const api = this._requireInstagram();
    const targets = profileId
      ? [this._connectedProfile(profileId)]
      : listProfiles()
          .filter((profile) => this.connection(profile) === "connected")
          .map((profile) => this._connectedProfile(profile.id));
    let created = 0;
    let matched = 0;
    for (const { profile, accountId } of targets) {
      /** @type {Post[]} */
      let posts = listPosts();
      /** @type {string | undefined} */
      let after;
      let seen = 0;
      do {
        const page = await api.media(accountId, { limit: Math.min(limit - seen, 50), ...(after ? { after } : {}) });
        for (const node of page.data) {
          const fields = mediaNodeToPost(node, profile);
          const match = matchPublication(posts, node);
          if (!match) {
            posts = [...posts, await this.savePost(newPost(fields))];
            created++;
            continue;
          }
          matched++;
          const publication = fields.publications?.[profile.id];
          if (publication && !Object.values(match.publications).some((pub) => pub.mediaId === node.id))
            await this.writePublication(match.id, profile.id, publication);
        }
        seen += page.data.length;
        after = page.after ?? undefined;
      } while (after && seen < limit);
    }
    return { created, matched };
  },

  /**
   * Sync the connected accounts in scope, newest media first, each at most
   * once a quarter hour unless `force`, so their posts on Instagram are posts
   * here and the comments inbox reads them; the inbox is read again after.
   * One run at a time: a second call answers the run in flight.
   * @param {{ force?: boolean, limit?: number }} [options]
   * @returns {Promise<{ created: number, matched: number }>}
   */
  syncRecent({ force = false, limit = 50 } = {}) {
    if (this._syncing) return this._syncing;
    const now = Date.now();
    const due = this.available()
      ? this.scopedProfiles().filter((profile) => this.connection(profile) === "connected" && (force || !(now - Date.parse(this.instagramSyncedAt[profile.id] || "") < SYNC_EVERY_MS)))
      : [];
    if (!due.length) return Promise.resolve({ created: 0, matched: 0 });
    this.syncingInstagram = true;
    const run = async () => {
      let created = 0;
      let matched = 0;
      try {
        for (const profile of due) {
          const result = await this.syncInstagram(profile.id, { limit });
          created += result.created;
          matched += result.matched;
          this.instagramSyncedAt = { ...this.instagramSyncedAt, [profile.id]: new Date().toISOString() };
        }
      } finally {
        this.syncingInstagram = false;
        this._syncing = null;
        this._commentsInbox?.invalidate();
      }
      return { created, matched };
    };
    this._syncing = run();
    return this._syncing;
  },

  /**
   * Pull each connected account's daily insights and merge them into the
   * profile's insights file. The tool's page API does not yet expose per-post
   * media insights or follower counts.
   * @param {{ profileIds?: string[], maxAgeMs?: number }} [_options]
   * @returns {Promise<{ posts: number, profiles: number }>}
   */
  async pullInsights({ profileIds } = {}) {
    const api = this._requireInstagram();
    const now = Date.now();
    const at = new Date(now).toISOString();
    const only = profileIds?.length ? new Set(profileIds) : null;
    const targets = listProfiles().filter((profile) => (!only || only.has(profile.id)) && this.connection(profile) === "connected");
    /** @type {unknown[]} */
    const errors = [];
    let profiles = 0;
    for (const profile of targets) {
      const accountId = /** @type {string} */ (profile.instagramAccountId);
      try {
        const stored = await readAccountInsights(profile.id);
        const lastPull = Date.parse(stored.pulledAt || "");
        const since = new Date(Math.max(Number.isFinite(lastPull) ? lastPull - DAY_MS : 0, now - ACCOUNT_INSIGHTS_WINDOW_MS));
        const rows = await api.insights(accountId, { since });
        await mergeAccountInsights(profile.id, accountInsightsToDays(rows), at);
        await this._recordProfile(profile.id, api.account(accountId), { insightsPulledAt: at }, profile);
        profiles++;
      } catch (error) {
        errors.push(error);
        console.warn(`[social] pulling insights for @${profile.handle} failed:`, messageOf(error));
      }
    }
    if (!profiles && errors.length) throw errors[0];
    if (profiles) this.insightsPulledAt = at;
    return { posts: 0, profiles };
  },

  /** @returns {Promise<{ posts: number, profiles: number } | null>} */
  async _autoPullInsights() {
    const now = Date.now();
    const last = Date.parse(this.insightsPulledAt || "");
    if ((Number.isFinite(last) && now - last < AUTO_PULL_MS) || now - this._autoPullAt < AUTO_PULL_MS) return null;
    if (!this.hasConnectedProfiles()) return null;
    this._autoPullAt = now;
    try {
      return await this.pullInsights();
    } catch (error) {
      console.warn("[social] pulling Instagram insights failed:", messageOf(error));
      return null;
    }
  },

  /**
   * @param {string} postId
   * @param {string} profileId
   * @returns {{ mediaId: string, accountId: string } | null}
   */
  _commentTarget(postId, profileId) {
    const mediaId = listPosts().find((post) => post.id === postId)?.publications[profileId]?.mediaId;
    const accountId = listProfiles().find((profile) => profile.id === profileId)?.instagramAccountId;
    return mediaId && accountId ? { mediaId, accountId } : null;
  },

  /**
   * @param {string} postId
   * @param {string} profileId
   * @returns {import("@lightstart/light/controller").Resource<InstagramComment[]> | null}
   */
  comments(postId, profileId) {
    const target = this._commentTarget(postId, profileId);
    if (!target) return null;
    const cached = this._commentResources.get(target.mediaId);
    if (cached) return cached;
    const created = resource(
      async () => {
        const api = this._requireInstagram();
        /** @type {InstagramComment[]} */
        const list = [];
        /** @type {string | undefined} */
        let after;
        do {
          const page = await api.comments(target.mediaId, after ? { after } : {}, target.accountId);
          list.push(...page.data);
          after = page.after ?? undefined;
        } while (after && list.length < MAX_COMMENTS);
        return list;
      },
      { name: `social:comments:${target.mediaId}`, ready: false, eager: false },
    );
    this._commentResources.set(target.mediaId, created);
    return created;
  },

  /**
   * @param {string} _postId @param {string} _profileId @param {string} _commentId @param {string} _message
   * @returns {Promise<never>}
   */
  async replyComment(_postId, _profileId, _commentId, _message) {
    throw new Error(COMMENT_WRITE_MISSING);
  },

  /**
   * @param {string} _postId @param {string} _profileId @param {string} _message
   * @returns {Promise<never>}
   */
  async createComment(_postId, _profileId, _message) {
    throw new Error(COMMENT_WRITE_MISSING);
  },

  /**
   * @param {string} _postId @param {string} _profileId @param {string} _commentId @param {boolean} [_hidden]
   * @returns {Promise<never>}
   */
  async hideComment(_postId, _profileId, _commentId, _hidden = true) {
    throw new Error(COMMENT_WRITE_MISSING);
  },

  /**
   * @param {string} _postId @param {string} _profileId @param {string} _commentId
   * @returns {Promise<never>}
   */
  async deleteComment(_postId, _profileId, _commentId) {
    throw new Error(COMMENT_WRITE_MISSING);
  },

  /**
   * @param {string} _postId @param {string} _profileId @param {boolean} _enabled
   * @returns {Promise<never>}
   */
  async setCommentsEnabled(_postId, _profileId, _enabled) {
    throw new Error(COMMENT_WRITE_MISSING);
  },

  /**
   * @param {string} postId
   * @param {string} profileId
   * @param {string} commentId
   * @param {string} text
   * @returns {Promise<import("../types.ts").SendMessageResult>}
   */
  async replyPrivately(postId, profileId, commentId, text) {
    const api = this._requireInstagram();
    const target = this._commentTarget(postId, profileId);
    if (!target) throw new Error("This post is not published on that account.");
    const sent = await api.sendMessage(target.accountId, { comment_id: commentId }, text);
    this.privateReplies = { ...this.privateReplies, [commentId]: new Date().toISOString() };
    this._commentsInbox?.invalidate();
    return sent;
  },

  /**
   * The published posts the comments inbox reads: the scoped posts published
   * on a connected profile in the last 90 days.
   * @returns {import("../types.ts").CommentInboxTarget[]}
   */
  commentTargets() {
    if (!this.available()) return [];
    const now = Date.now();
    const profiles = new Map(listProfiles().filter((profile) => this.connection(profile) === "connected").map((profile) => [profile.id, profile]));
    /** @type {import("../types.ts").CommentInboxTarget[]} */
    const targets = [];
    for (const post of listPosts()) {
      if (!this.inScope(post)) continue;
      for (const [profileId, publication] of Object.entries(post.publications)) {
        const profile = profiles.get(profileId);
        const at = Date.parse(publication.publishedAt || post.postedAt || "");
        if (!profile || !publication.mediaId || (this.scope !== "all" && profileId !== this.scope)) continue;
        if (Number.isFinite(at) && now - at <= COMMENTS_WINDOW_MS) targets.push({ post, profile });
      }
    }
    return targets;
  },

  /**
   * Every comment on the scoped posts published in the last 90 days, with
   * whether the profile answered it, and the counts.
   * @returns {import("@lightstart/light/controller").Resource<import("../types.ts").CommentsInbox>}
   */
  commentsInbox() {
    if (this._commentsInbox) return this._commentsInbox;
    const created = resource(() => this._loadCommentsInbox(), { name: "social:comments-inbox", ready: false });
    this._commentsInbox = created;
    return created;
  },

  /** @returns {Promise<import("../types.ts").CommentsInbox>} */
  async _loadCommentsInbox() {
    const targets = this.commentTargets();
    /** @type {Record<string, InstagramComment[]>} */
    const byKey = {};
    /** @type {unknown[]} */
    const errors = [];
    await Promise.all(
      targets.map(async ({ post, profile }) => {
        const res = this.comments(post.id, profile.id);
        if (!res) return;
        this._watchComments(res);
        try {
          byKey[commentKey(post.id, profile.id)] = await res.ensure();
        } catch (error) {
          errors.push(error);
        }
      }),
    );
    if (errors.length && errors.length === targets.length) throw errors[0];
    const inbox = summarizeComments(flattenComments(targets, byKey, { privateReplies: this.privateReplies }));
    this.commentsUnread = inbox.unanswered;
    return inbox;
  },

  /**
   * @param {import("@lightstart/light/controller").Resource<InstagramComment[]>} res
   * @returns {void}
   */
  _watchComments(res) {
    if (this._inboxWatch.has(res)) return;
    const seen = { first: true };
    this._inboxWatch.set(
      res,
      res.subscribe(() => {
        if (seen.first) seen.first = false;
        else this._commentsInbox?.invalidate();
      }),
    );
  },

  /**
   * Read every inbox post's comments again, then the inbox.
   * @returns {Promise<import("../types.ts").CommentsInbox>}
   */
  async refreshCommentsInbox() {
    const inbox = this.commentsInbox();
    await Promise.allSettled(this.commentTargets().map(({ post, profile }) => this.comments(post.id, profile.id)?.refresh()));
    return inbox.refresh();
  },

  /**
   * @param {string} postId
   * @param {string} profileId
   * @returns {Promise<InstagramComment[]>}
   */
  async checkComments(postId, profileId) {
    this._requireInstagram();
    const target = this._commentTarget(postId, profileId);
    const res = this.comments(postId, profileId);
    if (!target || !res) return [];
    const list = await res.refresh();
    const seenAt = this.commentsSeen[target.mediaId] || null;
    const fresh = newComments(list, seenAt);
    const newest = newestTimestamp(list);
    if (newest && newest !== seenAt) this.commentsSeen = { ...this.commentsSeen, [target.mediaId]: newest };
    if (seenAt && fresh.length) {
      const title = listPosts().find((post) => post.id === postId)?.title || "A post";
      this._notify("info", fresh.length === 1 ? "1 new comment" : `${fresh.length} new comments`, title);
    }
    return fresh;
  },

  /**
   * @param {"info" | "warn" | "error" | "success"} level
   * @param {string} title
   * @param {string} body
   */
  _notify(level, title, body) {
    dialogs.notify({ title, body, kind: level === "warn" ? "warning" : level });
  },
}));

export default publishing;
