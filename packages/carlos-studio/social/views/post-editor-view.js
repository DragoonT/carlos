import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import T from "@lightstart/light/types";
import { getPost, savePost, newPost, newExperiment, saveExperiment, getActiveProfile, saveProfile, setPostStatus, refreshIndex as refreshSocialIndex } from "../lib/store.js";
import { seriesNames } from "../lib/posts.js";
import { getSettings, saveSettings } from "../lib/settings.js";
import { latestSnapshot, engagementRate, compactNumber, formatER } from "../../lib/social-metrics.js";
import { STATUS_LIST, getStatus, getPlatform, PLATFORMS } from "../lib/platforms.js";
/**
 * @param {string} url
 * @param {Record<string, unknown>} [opts]
 */
const fetchPostStats = (url, opts) => social.fetchPostStats(url, opts);
const importerAvailable = (/** @type {string} */ id) => social.importerAvailable(id);
import { assetUrls, probeMediaMetadata } from "../../host/assets.js";
import { createZip } from "../../lib/zip.js";
import { utcISOToZoned, zonedTimeToUtcISO, tzLabel } from "../../lib/tz.js";
import { OBJECTIVES } from "../../lib/objectives.js";
import { dialogs } from "../../host/index.js";
import social from "../controllers/social.js";
import studio from "../../controllers/studio.js";
import planning from "../../units/planning/controllers/planning.js";
import series from "../../units/series/controllers/series.js";
import { open } from "../../uri.js";
import { readBlob } from "../lib/storage.js";
import { localTz } from "../../lib/tz.js";
import { contentChanged, contentIndexChanged, onChange } from "../../host/signals.js";
import { whenStudioReady } from "../../ready.js";

const INSTALLED = new Set(["series", "planning", "insights", "studio", "library"]);
/** @param {string} id */
const installed = (id) => INSTALLED.has(id);

/** @import { Prop } from "../types.ts" */
/** @import { Placement, Post, PublishingState, SocialProfile, SocialExperiment, PostMetricsSnapshot } from "../types.ts" */
/** @import { SocialSettings } from "../types.ts" */
/** @import { StepperStep } from "@lightstart/components/types.ts" */

const STATUS_OPTIONS = STATUS_LIST.map((s) => ({ value: s.id, label: s.label }));

const VIDEO_RE = /\.(mp4|webm|mov|mkv)$/i;
const IMAGE_RE = /\.(png|jpe?g|webp|gif|avif)$/i;
const HASHTAG_RE = /(?<![\p{L}\p{N}_&])#[\p{L}\p{N}_]+/gu;
const COVERED_BLOCKER_RE = /^(The caption|Add an image or a video)/;

/** @type {Array<[string, number]>} */
const RATIOS = [["9:16", 9 / 16], ["4:5", 4 / 5], ["1:1", 1], ["16:9", 16 / 9], ["3:4", 3 / 4], ["4:3", 4 / 3], ["1.91:1", 1.91]];

/** @type {StepperStep[]} */
const STAGE_STEPS = [
  { id: "hosting", label: "Hosted" },
  { id: "container", label: "Container created" },
  { id: "processing", label: "Instagram is processing the media" },
  { id: "publishing", label: "Published" },
];

/** @param {number} width @param {number} height */
const ratioLabel = (width, height) => {
  const ratio = width / height;
  const known = RATIOS.find(([, value]) => Math.abs(value - ratio) / value < 0.02);
  return known ? known[0] : `${width}x${height}`;
};

/** @param {string} text */
const hashtagCount = (text) => (String(text || "").match(HASHTAG_RE) || []).length;

/** @param {number} n */
const formatCount = (n) => n.toLocaleString("en-US");

/** @param {string | null | undefined} iso */
const splitISOToDateTime = (iso) => utcISOToZoned(iso || "", localTz());

/**
 * @param {string | null | undefined} date
 * @param {string | null | undefined} time
 */
const combineDateTimeToISO = (date, time) => (date ? zonedTimeToUtcISO(date, time || "", localTz()) : null);

/** @param {SocialProfile | undefined} p @returns {p is SocialProfile} */
const isProfile = (p) => p !== undefined;

/**
 * The editor's post with what only the social controller writes taken from
 * the stored record: the publications and the synced media, and the posted
 * or failed state when a publication landed since the editor last loaded.
 * @param {Post} post
 * @param {Post | null} stored
 * @returns {Post}
 */
const withStoredPublishing = (post, stored) => {
  if (!stored) return post;
  /** @param {"mediaId" | "error"} key */
  const landed = (key) => Object.entries(stored.publications).some(([id, publication]) => publication[key] && publication[key] !== post.publications[id]?.[key]);
  return {
    ...post,
    publications: stored.publications,
    remoteMedia: stored.remoteMedia,
    ...(landed("mediaId") || landed("error")
      ? { status: stored.status, postedAt: stored.postedAt, postedUrls: { ...post.postedUrls, ...stored.postedUrls } }
      : {}),
  };
};

/** @param {string} uri */
const tabFromUri = (uri) => new URLSearchParams(String(uri || "").split("?")[1] || "").get("tab") || "";

/** @param {string | null | undefined} iso */
const formatWhen = (iso) => {
  const at = new Date(iso || "");
  if (Number.isNaN(at.getTime())) return "";
  try {
    return at.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short", timeZone: localTz() });
  } catch {
    return at.toLocaleString();
  }
};

export default defineComponent({
  tag: "social-post-editor-view",
  props: {
    _saveTimer: /** @type {Prop<ReturnType<typeof setTimeout> | null>} */ (T.object({ reactive: false, defaultValue: null })),
    _inflightSave: /** @type {Prop<Promise<unknown> | null>} */ (T.object({ reactive: false, defaultValue: null })),
    _focusTab: T.string({ reactive: false, defaultValue: "" }),
    _reloadSeq: T.number({ reactive: false, defaultValue: 0 }),
    uri: "",
    id: "",
    postId: "",
    post: /** @type {Prop<Post | null>} */ (T.object()),
    profiles: /** @type {Prop<SocialProfile[]>} */ (T.array({ defaultValue: [], sync: "social" })),
    pickerOpen: false,
    saving: false,
    savedAt: 0,
    error: "",
    slideIndex: 0,
    dragFrom: -1,
    downloading: false,
    experiments: /** @type {Prop<SocialExperiment[]>} */ (T.array({ defaultValue: [], sync: "social" })),
    posts: /** @type {Prop<Post[]>} */ (T.array({ defaultValue: [], sync: "social" })),
    metricsDraft: /** @type {Prop<Record<string, string>>} */ (T.object({ defaultValue: {} })),
    fetchingStats: false,
    statsError: "",
    canFetchStats: false,
    assetUrls: /** @type {Prop<Record<string, string>>} */ (T.object({ defaultValue: {} })),
    settings: /** @type {Prop<SocialSettings>} */ (T.object({ defaultValue: {} })),
    activeProfile: /** @type {Prop<SocialProfile | null>} */ (T.object()),
    tagDraft: "",
    seoDraft: "",
    activeChannel: "base",
    publishing: /** @type {Prop<Record<string, PublishingState>>} */ (T.object({ defaultValue: {}, sync: "social" })),
    _pickMode: "add",
    _mediaFacts: /** @type {Prop<{ uri: string, width?: number, height?: number, duration?: number } | null>} */ (T.object({ defaultValue: null })),
    _releaseEdits: /** @type {Prop<(() => void) | null>} */ (T.object({ reactive: false, defaultValue: null })),
    _connecting: /** @type {Prop<boolean>} */ (T.object({ reactive: false, defaultValue: true })),
  },

  /** @param {string} uri */
  _assetUrl(uri) {
    return this.assetUrls[uri] || "";
  },

  async _refreshAssetUrls() {
    const post = this.post;
    const uris = [...(post?.assets || []), ...(post?.coverUri ? [post.coverUri] : [])];
    if (!uris.length) { this.assetUrls = {}; return; }
    this.assetUrls = await assetUrls(uris);
    await this._probeMedia();
  },

  async _probeMedia() {
    const uri = this.post?.assets[0] || "";
    if (!uri) {
      this._mediaFacts = null;
      return;
    }
    if (this._mediaFacts?.uri === uri) return;
    const blob = await readBlob(uri);
    const facts = blob ? await probeMediaMetadata(blob, VIDEO_RE.test(uri) ? "video" : "image") : {};
    if (this.post?.assets[0] === uri) this._mediaFacts = { uri, ...facts };
  },

  _holdEdits() {
    this._releaseEdits?.();
    this._releaseEdits = this.postId ? social.holdPostEdits(this.postId, () => this._flushSave()) : null;
  },

  async connected() {
    this._connecting = true;
    if (!(await whenStudioReady()).ready) return;
    await social.refresh();
    const uri = this._postUri();
    this.postId = this._idFromUri(uri);
    this._focusTab = tabFromUri(uri);
    await this._load();
    this._connecting = false;
    importerAvailable("yt-dlp").then((ok) => { this.canFetchStats = ok; }).catch(() => {});
    this.$own([
      contentChanged.on(() => this._reload()),
    ]);
    this.$own(onChange(contentIndexChanged, () => this._reload()));
  },

  _postUri() {
    if (this.uri) return this.uri;
    return this.id ? `social://post/${this.id}` : "";
  },

  disconnected() {
    if (this._saveTimer) clearTimeout(this._saveTimer);
    this._releaseEdits?.();
    this._releaseEdits = null;
  },

  /** @param {{ changedProps: Map<string, unknown> }} args */
  willUpdate({ changedProps }) {
    if (changedProps.has("uri") || changedProps.has("id")) {
      const uri = this._postUri();
      this._focusTab = tabFromUri(uri);
      const id = this._idFromUri(uri);
      if (id !== this.postId) { this.postId = id; if (!this._connecting) social.refresh().then(() => this._load()).catch(() => this._load()); }
    }
  },

  updated() {
    if (this._focusTab !== "comments") return;
    const section = this.querySelector("[data-section=comments]");
    if (!section) return;
    this._focusTab = "";
    section.scrollIntoView({ block: "start", behavior: "smooth" });
  },

  /** @param {string} uri */
  _idFromUri(uri) {
    const m = String(uri || "").match(/social:\/\/post\/([^?]+)/);
    return m ? decodeURIComponent(m[1]) : "";
  },

  async _load() {
    this.error = "";
    this.activeChannel = "base";
    await refreshSocialIndex();
    this.settings = await getSettings();
    this.activeProfile = (await getActiveProfile()) || null;
    if (!this.postId || this.postId === "new") {
      const draft = newPost({ title: "New post" });
      await savePost(draft);
      this.postId = draft.id;
      this._holdEdits();
      open(`social://post/${draft.id}`);
      this.post = await getPost(draft.id);
      this._refreshAssetUrls();
      return;
    }
    this._holdEdits();
    const post = await getPost(this.postId);
    if (!post) { this.error = `Post ${this.postId} not found.`; return; }
    this.post = post;
    this._refreshAssetUrls();
  },

  async _reload() {
    if (!this.postId) return;
    const seq = ++this._reloadSeq;
    const fresh = await getPost(this.postId);
    if (seq !== this._reloadSeq) return;
    if (fresh) this.post = fresh;
    this._refreshAssetUrls();
  },

  /** @param {Partial<Post>} patch */
  _patch(patch) {
    this.post = /** @type {Post} */ ({ ...(this.post || {}), ...patch });
    this._scheduleSave();
  },

  _scheduleSave() {
    if (this._saveTimer) clearTimeout(this._saveTimer);
    this._saveTimer = setTimeout(() => {
      this._saveTimer = null;
      this._save();
    }, 600);
  },

  async _save() {
    const post = this.post;
    if (!post?.id) return;
    this.saving = true;
    const write = getPost(post.id).then((stored) => savePost(withStoredPublishing(post, stored)));
    this._inflightSave = write;
    try {
      await write;
      this.savedAt = Date.now();
    } catch (e) {
      this.error = /** @type {{ message?: string }} */ (e)?.message || String(e);
    }
    if (this._inflightSave === write) this._inflightSave = null;
    this.saving = false;
  },

  async _flushSave() {
    if (this._saveTimer) {
      clearTimeout(this._saveTimer);
      this._saveTimer = null;
      return this._save();
    }
    if (this._inflightSave) await this._inflightSave.catch(() => null);
  },

  async _delete() {
    const post = this.post;
    if (!post?.id) return;
    if (!(await dialogs.confirm(`Delete post "${post.title}"? This cannot be undone.`))) return;
    await social.deletePost(post.id);
    open("social://posts");
  },

  async _saveHookToLibrary() {
    const post = this.post;
    if (!post) return;
    try {
      await studio.saveHookToLibrary(post);
    } catch (e) {
      this.error = /** @type {{ message?: string }} */ (e)?.message || String(e);
    }
  },

  /** @param {string} profileId */
  _toggleProfile(profileId) {
    const post = this.post;
    const ids = new Set(post?.profileIds || []);
    if (ids.has(profileId)) ids.delete(profileId); else ids.add(profileId);
    this._patch({ profileIds: [...ids] });
  },

  /** @param {string} uri */
  _removeAsset(uri) {
    const post = this.post;
    this._patch({ assets: (post?.assets || []).filter((a) => a !== uri) });
  },

  /** @param {string} mode */
  _openPicker(mode) {
    this._pickMode = mode;
    this.pickerOpen = true;
  },

  /** @param {{ uris?: string[], uri?: string }} detail */
  _addAssetsFromPick(detail) {
    const post = this.post;
    const incoming = Array.isArray(detail?.uris) ? detail.uris : (detail?.uri ? [detail.uri] : []);
    if (this._pickMode === "cover" || this._pickMode === "replace") {
      if (incoming.length) this._patch(this._pickMode === "cover" ? { coverUri: incoming[0] } : { assets: incoming });
      this.pickerOpen = false;
      this._pickMode = "add";
      return;
    }
    const existing = post?.assets || [];
    const next = [...existing];
    for (const uri of incoming) if (uri && !next.includes(uri)) next.push(uri);
    if (next.length !== existing.length) this._patch({ assets: next });
    this.pickerOpen = false;
  },

  /** @param {string} uri */
  _addAsset(uri) {
    const post = this.post;
    if (!uri || (post?.assets || []).includes(uri)) { this.pickerOpen = false; return; }
    this._patch({ assets: [...(post?.assets || []), uri] });
    this.pickerOpen = false;
  },

  /** @param {string} status */
  _setStatus(status) {
    const post = this.post;
    if (!post) return;
    const next = setPostStatus(post, status);
    this._patch({ status: next.status, postedAt: next.postedAt, scheduledAt: status === "scheduled" ? next.scheduledAt : null });
  },

  /** @param {Placement} placement */
  _setPlacement(placement) {
    if (!this.post || this.post.placement === placement) return;
    this._patch({ placement });
    return this._flushSave();
  },

  /** @param {Post} post */
  _hasInstagramTarget(post) {
    return post.profileIds.some((id) => this.profiles.find((p) => p.id === id)?.platform === "instagram");
  },

  /** @param {Post} post */
  _hasPublishedMedia(post) {
    return social.available() && Object.values(post.publications).some((publication) => publication.mediaId);
  },

  /** @param {string} profileId */
  _handleOf(profileId) {
    const profile = this.profiles.find((p) => p.id === profileId);
    return String(profile?.handle || profile?.displayName || profileId).replace(/^@+/, "");
  },

  _remoteThumb() {
    const post = this.post;
    return post && !post.assets.length ? post.remoteMedia?.thumbnailUrl || "" : "";
  },

  /**
   * @param {string | null | undefined} date
   * @param {string | null | undefined} time
   */
  _setScheduledDateTime(date, time) {
    this._patch({ scheduledAt: combineDateTimeToISO(date, time) });
  },

  /**
   * @param {string} profileId
   * @param {string} url
   */
  _setPostedUrl(profileId, url) {
    const post = this.post;
    this._patch({ postedUrls: { ...(post?.postedUrls || {}), [profileId]: url } });
  },

  _captionLimits() {
    const post = this.post;
    const profiles = this.profiles;
    const selected = (post?.profileIds || [])
      .map((id) => profiles.find((p) => p.id === id))
      .filter(Boolean)
      .map((p) => getPlatform(/** @type {SocialProfile} */ (p).platform).captionLimit)
      .filter((n) => n > 0);
    if (!selected.length) return null;
    return Math.min(...selected);
  },

  _channels() {
    const post = this.post;
    /** @type {SocialProfile[]} */
    const profiles = this.profiles || [];
    const fromProfiles = (post?.profileIds || [])
      .map((/** @type {string} */ id) => profiles.find((p) => p.id === id))
      .filter(isProfile)
      .map((p) => p.platform);
    const targeted = new Set([...fromProfiles, ...Object.keys(post?.captions || {})]);
    const ordered = PLATFORMS.map((p) => p.id).filter((id) => targeted.has(id));
    return ["base", ...ordered];
  },

  _activeCaptionGet() {
    const post = this.post;
    if (this.activeChannel === "base") return post?.body || "";
    return /** @type {string} */ ((post?.captions && post.captions[this.activeChannel]) || "");
  },

  /** @param {string} text */
  _activeCaptionSet(text) {
    if (this.activeChannel === "base") { this._patch({ body: text }); return; }
    const captions = { .../** @type {Record<string, unknown>} */ (this.post?.captions || {}) };
    if (text) captions[this.activeChannel] = text; else delete captions[this.activeChannel];
    this._patch({ captions });
  },

  /** @param {string} ch */
  _setChannel(ch) {
    if (ch && ch !== "base") {
      const captions = { .../** @type {Record<string, unknown>} */ (this.post?.captions || {}) };
      if (captions[ch] == null) {
        captions[ch] = this.post?.body || "";
        this._patch({ captions });
      }
    }
    this.activeChannel = ch;
  },

  _limitForChannel() {
    if (this.activeChannel === "base") return this._captionLimits();
    const lim = getPlatform(this.activeChannel).captionLimit;
    return lim > 0 ? lim : null;
  },

  _renderChannelTabs() {
    const post = this.post;
    const channels = this._channels();
    /** @param {string} ch */
    const lenOf = (ch) => /** @type {string} */ (ch === "base" ? (post?.body || "") : ((post?.captions || {})[ch] || "")).length;
    const remaining = PLATFORMS.filter((p) => p.captionLimit !== 0 && p.id !== "custom" && !channels.includes(p.id));
    return html`
      <div class="flex items-center gap-1 flex-wrap">
        ${channels.map((ch) => {
          const active = this.activeChannel === ch;
          const meta = ch === "base" ? { label: "Base", icon: "layers" } : getPlatform(ch);
          return html`
            <button class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${active
              ? "bg-primary text-inverse border-primary"
              : "bg-surface-darker text-muted border-dim hover:text-default"}"
              @click=${() => this._setChannel(ch)}>
              <lc-icon name=${meta.icon} size="12"></lc-icon>
              <span>${meta.label}</span>
              <span class="opacity-60 tabular-nums">${lenOf(ch)}</span>
            </button>
          `;
        })}
        ${remaining.length ? html`
          <lc-select size="sm" placeholder="+ platform" .value=${""}
            .options=${remaining.map((p) => ({ label: p.label, value: p.id }))}
            @change=${(/** @type {any} */ e) => { if (e.detail.value) this._setChannel(e.detail.value); }}></lc-select>
        ` : ""}
      </div>
    `;
  },

  _renderHeader() {
    const post = /** @type {Post} */ (this.post);
    const status = getStatus(post.status);
    return html`
      <header class="flex items-center gap-3 flex-wrap" data-strip>
        <input type="text" class="bg-transparent border-0 outline-none text-lg font-semibold text-default flex-1 min-w-[200px]"
          placeholder="Post title"
          .value=${post.title || ""}
          @input=${(/** @type {Event} */ e) => this._patch({ title: /** @type {HTMLInputElement} */ (e.target).value })} />
        <lc-badge soft dot size="sm" variant=${status.variant} data-status=${post.status}>${status.label}</lc-badge>
        <span class="text-[11px] text-muted" data-saved>${this.saving ? "Saving" : this.savedAt ? "Saved" : ""}</span>
        <lc-button size="sm" ghost @click=${() => this._delete()}>
          <lc-icon name="trash-2" size="13"></lc-icon> Delete
        </lc-button>
      </header>
    `;
  },

  _instagramCaption() {
    const post = /** @type {Post} */ (this.post);
    return String(post.captions.instagram || post.body || "");
  },

  async _useHook() {
    const post = this.post;
    if (!post) return;
    let hook = String(post.hook || "").trim();
    if (!hook && installed("planning")) hook = String((await planning.bestHook())?.hook || "").trim();
    if (!hook) {
      dialogs.message("Write a hook under Strategy first.", { kind: "warning" });
      return;
    }
    const text = this._activeCaptionGet();
    const [first = "", ...rest] = text.split("\n");
    if (first.trim() === hook) return;
    this._activeCaptionSet(first.trim() ? `${hook}\n${text}` : [hook, ...rest].join("\n"));
  },

  _useDefaultHashtags() {
    const post = /** @type {Post} */ (this.post);
    const profile = this.profiles.find((p) => post.profileIds.includes(p.id) && p.defaultHashtags.length) || this.activeProfile;
    const tags = (profile?.defaultHashtags || []).map((/** @type {string} */ t) => `#${String(t).replace(/^#+/, "")}`).filter((t) => !this._captionHas(t));
    if (!tags.length) {
      dialogs.message(profile?.defaultHashtags.length ? "The default hashtags are already in." : "Set default hashtags on the account first.", { kind: "info" });
      return;
    }
    const body = this._activeCaptionGet();
    this._activeCaptionSet(`${body.trimEnd()}${body.trim() ? "\n\n" : ""}${tags.join(" ")}`);
  },

  _renderCaption() {
    const limit = this._limitForChannel() || getPlatform("instagram").captionLimit;
    const tagLimit = getPlatform(this.activeChannel === "base" ? "instagram" : this.activeChannel).hashtagLimit || getPlatform("instagram").hashtagLimit;
    const text = this._activeCaptionGet();
    const len = text.length;
    const tags = hashtagCount(text);
    const isBase = this.activeChannel === "base";
    const plLabel = isBase ? "" : getPlatform(this.activeChannel).label;
    return html`
      <div class="flex flex-col gap-2">
        ${this._renderChannelTabs()}
        <lc-textarea
          rows="10"
          fullWidth
          resize="vertical"
          data-caption
          placeholder=${isBase ? "Write your caption. Use #hashtags inline." : `Caption for ${plLabel}; swap in this platform's handles and tags.`}
          .value=${text}
          @input=${(/** @type {CustomEvent<{ value: string }>} */ e) => this._activeCaptionSet(e.detail.value)}></lc-textarea>
        <div class="flex items-center gap-3 flex-wrap">
          <span class="text-[11px] tabular-nums ${len > limit ? "text-danger" : "text-muted"}" data-count="chars">${formatCount(len)} of ${formatCount(limit)}</span>
          <span class="text-[11px] tabular-nums ${tags > tagLimit ? "text-danger" : "text-muted"}" data-count="hashtags">${tags} of ${tagLimit} hashtags</span>
          <span class="flex-1"></span>
          <lc-button size="xs" @click=${() => this._useHook()}>Use the hook</lc-button>
          <lc-button size="xs" @click=${() => this._useDefaultHashtags()}>Default hashtags</lc-button>
        </div>
        ${isBase ? "" : html`<span class="text-[10px] text-muted">Leave empty to fall back to the Base caption when posting to ${plLabel}.</span>`}
        ${this._renderCaptionTools()}
      </div>
    `;
  },

  /** @param {string} token */
  _captionHas(token) {
    const t = String(token || "").trim();
    if (!t) return false;
    const esc = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(^|\\s)${esc}(?=\\s|$)`, "i").test(this._activeCaptionGet());
  },

  /** @param {string} token */
  _toggleCaptionToken(token) {
    const t = String(token || "").trim();
    if (!t) return;
    const body = this._activeCaptionGet();
    let next;
    if (this._captionHas(t)) {
      const esc = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      next = body.replace(new RegExp(`\\s*${esc}(?=\\s|$)`, "i"), "");
    } else next = body.trimEnd() + (body.trim() ? " " : "") + t;
    next = next.replace(/[ \t]{2,}/g, " ").replace(/\n{3,}/g, "\n\n");
    this._activeCaptionSet(next);
  },

  async _addHashtag() {
    const raw = String(this.tagDraft || "").trim().replace(/^#/, "");
    if (!raw) return;
    const tag = raw.replace(/\s+/g, "");
    const profile = this.activeProfile;
    if (!profile?.id) return;
    const tags = Array.isArray(profile.defaultHashtags) ? profile.defaultHashtags : [];
    if (!tags.some((/** @type {string} */ x) => x.replace(/^#/, "").toLowerCase() === tag.toLowerCase())) {
      const next = { ...profile, defaultHashtags: [...tags, tag] };
      this.activeProfile = next;
      await saveProfile(next);
    }
    this.tagDraft = "";
    this._toggleCaptionToken(`#${tag}`);
  },

  async _addSeoKeyword() {
    const kw = String(this.seoDraft || "").trim();
    if (!kw) return;
    const settings = this.settings || /** @type {SocialSettings} */ ({});
    const list = Array.isArray(settings.seoKeywords) ? settings.seoKeywords : [];
    if (!list.some((/** @type {string} */ x) => x.toLowerCase() === kw.toLowerCase())) {
      this.settings = { ...settings, seoKeywords: [...list, kw] };
      await saveSettings(this.settings);
    }
    this.seoDraft = "";
    this._toggleCaptionToken(kw);
  },

  /**
   * @param {string} token
   * @param {string} label
   */
  _renderChip(token, label) {
    const on = this._captionHas(token);
    return html`
      <button
        class="text-[11px] px-2 py-0.5 rounded-full border cursor-pointer transition-colors ${on
          ? "bg-accent text-accent-fg border-accent"
          : "bg-surface-darker text-muted border-dim hover:text-default"}"
        @click=${() => this._toggleCaptionToken(token)}>${label}</button>
    `;
  },

  _renderCaptionTools() {
    const profile = this.activeProfile;
    const settings = this.settings || /** @type {SocialSettings} */ ({});
    const tags = (Array.isArray(profile?.defaultHashtags) ? profile.defaultHashtags : [])
      .map((/** @type {string} */ t) => `#${String(t).replace(/^#/, "")}`);
    const seo = Array.isArray(settings.seoKeywords) ? settings.seoKeywords : [];
    return html`
      <div class="flex flex-col gap-2 mt-1 rounded-md border border-dim bg-surface-darker/40 p-2">
        <div class="flex flex-col gap-1">
          <span class="text-[10px] font-semibold uppercase tracking-wider text-muted">Hashtags</span>
          <div class="flex flex-wrap items-center gap-1">
            ${tags.length ? tags.map((/** @type {string} */ t) => this._renderChip(t, t))
              : html`<span class="text-[11px] text-muted">No profile hashtags yet.</span>`}
            <lc-input
              size="sm"
              placeholder="add tag"
              class="w-24"
              .value=${this.tagDraft || ""}
              @input=${(/** @type {any} */ e) => { this.tagDraft = e.detail.value; }}
              @keydown=${(/** @type {any} */ e) => { if (e.key === "Enter") { e.preventDefault(); this._addHashtag(); } }}></lc-input>
            <lc-button size="sm" variant="ghost" @click=${() => this._addHashtag()}>
              <lc-icon name="plus" size="13"></lc-icon>
            </lc-button>
          </div>
        </div>
        <div class="flex flex-col gap-1">
          <span class="text-[10px] font-semibold uppercase tracking-wider text-muted">SEO keywords</span>
          <div class="flex flex-wrap items-center gap-1">
            ${seo.length ? seo.map((/** @type {string} */ k) => this._renderChip(k, k))
              : html`<span class="text-[11px] text-muted">No SEO keywords yet.</span>`}
            <lc-input
              size="sm"
              placeholder="add keyword"
              class="w-32"
              .value=${this.seoDraft || ""}
              @input=${(/** @type {any} */ e) => { this.seoDraft = e.detail.value; }}
              @keydown=${(/** @type {any} */ e) => { if (e.key === "Enter") { e.preventDefault(); this._addSeoKeyword(); } }}></lc-input>
            <lc-button size="sm" variant="ghost" @click=${() => this._addSeoKeyword()}>
              <lc-icon name="plus" size="13"></lc-icon>
            </lc-button>
          </div>
        </div>
      </div>
    `;
  },

  _isCarousel() {
    const post = /** @type {Post} */ (this.post);
    return post?.format === "carousel" || (post?.assets || []).length > 1;
  },

  /**
   * @param {number} from
   * @param {number} to
   */
  _moveAsset(from, to) {
    const assets = [...(/** @type {Post} */ (this.post).assets || [])];
    if (from < 0 || to < 0 || from >= assets.length || to >= assets.length || from === to) return;
    const [m] = assets.splice(from, 1);
    assets.splice(to, 0, m);
    this._patch({ assets });
  },

  async _collectSlideFiles() {
    const post = /** @type {Post} */ (this.post);
    const assets = /** @type {string[]} */ (post.assets || []);
    const files = [];
    let i = 0;
    for (const uri of assets) {
      i++;
      const blob = await readBlob(uri);
      if (!blob) continue;
      const ext = (uri.split(".").pop() || "png").toLowerCase();
      files.push({ name: `${String(i).padStart(2, "0")}.${ext}`, blob });
    }
    return files;
  },

  _slug() {
    return (/** @type {Post} */ (this.post).title || "carousel").replace(/[^a-z0-9]+/gi, "-").toLowerCase();
  },

  /**
   * @param {Blob} blob
   * @param {string} name
   */
  _triggerDownload(blob, name) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  },

  async _downloadEachSlide() {
    if (this.downloading) return;
    this.downloading = true;
    try {
      const files = await this._collectSlideFiles();
      for (const f of files) {
        this._triggerDownload(f.blob, `${this._slug()}-${f.name}`);
        await new Promise((r) => setTimeout(r, 250));
      }
    } finally { this.downloading = false; }
  },

  async _downloadZip() {
    if (this.downloading) return;
    this.downloading = true;
    try {
      const files = await this._collectSlideFiles();
      if (!files.length) return;
      this._triggerDownload(await createZip(files), `${this._slug()}.zip`);
    } finally { this.downloading = false; }
  },

  _renderAssets() {
    const post = /** @type {Post} */ (this.post);
    const assets = /** @type {string[]} */ (post.assets || []);
    if (this._isCarousel()) return this._renderCarousel(assets);
    return html`
      <div class="flex flex-col gap-1.5">
        <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Assets (${assets.length})</label>
        <div class="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-2">
          ${this._remoteThumb() ? html`
            <div class="relative rounded-md overflow-hidden border border-dim bg-surface-darker" style="aspect-ratio:1/1;">
              <img class="absolute inset-0 w-full h-full object-cover" src=${this._remoteThumb()} alt=${post.title || ""} loading="lazy" />
            </div>
          ` : ""}
          ${assets.map((uri) => {
            const isVideo = /\.(mp4|webm|mov|mkv)$/i.test(uri);
            return html`
              <div class="relative group rounded-md overflow-hidden border border-dim bg-surface-darker" style="aspect-ratio:1/1;">
                ${isVideo ? html`
                  <div class="absolute inset-0 flex items-center justify-center text-muted">
                    <lc-icon name="film" size="32" class="opacity-60"></lc-icon>
                  </div>
                ` : html`
                  <div class="absolute inset-0" style="background-image:url(${this._assetUrl(uri)});background-size:cover;background-position:center;"></div>
                `}
                <div class="absolute bottom-1 left-1 right-1 text-[9px] text-white bg-black/70 px-1.5 py-0.5 rounded font-mono truncate">${uri.split("/").pop()}</div>
                <button class="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer"
                  title="Remove" @click=${() => this._removeAsset(uri)}>
                  <lc-icon name="x" size="11"></lc-icon>
                </button>
              </div>
            `;
          })}
          ${installed("library") ? html`
            <button class="flex flex-col items-center justify-center gap-1 text-muted bg-surface-darker border border-dashed border-dim rounded-md cursor-pointer hover:border-primary hover:text-primary"
              style="aspect-ratio:1/1;"
              @click=${() => this._openPicker("add")}>
              <lc-icon name="plus" size="22"></lc-icon>
              <span class="text-[10px]">Add asset</span>
            </button>
          ` : ""}
        </div>
      </div>
    `;
  },

  /** @param {string[]} assets */
  _renderCarousel(assets) {
    const post = /** @type {Post} */ (this.post);
    const idx = Math.max(0, Math.min(this.slideIndex, assets.length - 1));
    const current = assets[idx];
    const isVideo = current && /\.(mp4|webm|mov|mkv)$/i.test(current);
    return html`
      <div class="flex flex-col gap-2.5">
        <div class="flex items-center justify-between">
          <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Carousel · ${assets.length} slide${assets.length === 1 ? "" : "s"}</label>
          <div class="flex items-center gap-1.5">
            ${post.carouselSlug ? html`
              <lc-button size="xs" variant="ghost" @click=${() => open(`studio://project/${post.carouselSlug}`)}>
                <lc-icon name="pencil" size="12"></lc-icon> Edit slides
              </lc-button>
            ` : ""}
            <lc-join>
              <lc-button size="xs" border ?disabled=${this.downloading} @click=${() => this._downloadEachSlide()}>
                <lc-icon name="download" size="12"></lc-icon> ${this.downloading ? "Downloading…" : "Download all"}
              </lc-button>
              <lc-button size="xs" border ?disabled=${this.downloading} title="Download as .zip" @click=${() => this._downloadZip()}>
                <lc-icon name="file-archive" size="12"></lc-icon>
              </lc-button>
            </lc-join>
          </div>
        </div>

        <div class="relative mx-auto w-full max-w-[300px] rounded-xl overflow-hidden border border-dim bg-surface-darker" style="aspect-ratio:4/5;">
          ${current && !isVideo ? html`
            <div class="absolute inset-0" style="background-image:url(${this._assetUrl(current)});background-size:cover;background-position:center;"></div>
          ` : !current && this._remoteThumb() ? html`
            <img class="absolute inset-0 w-full h-full object-cover" src=${this._remoteThumb()} alt=${post.title || ""} loading="lazy" />
          ` : html`
            <div class="absolute inset-0 flex items-center justify-center text-muted">
              <lc-icon name=${isVideo ? "film" : "image"} size="36" class="opacity-40"></lc-icon>
            </div>
          `}
          ${assets.length > 1 ? html`
            <button class="absolute left-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center"
              @click=${() => this.slideIndex = (idx - 1 + assets.length) % assets.length}>
              <lc-icon name="chevron-left" size="16"></lc-icon>
            </button>
            <button class="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center"
              @click=${() => this.slideIndex = (idx + 1) % assets.length}>
              <lc-icon name="chevron-right" size="16"></lc-icon>
            </button>
          ` : ""}
          ${assets.length ? html`<div class="absolute top-2 right-2 text-[10px] text-white bg-black/60 px-2 py-0.5 rounded-full">${idx + 1}/${assets.length}</div>` : ""}
        </div>

        ${assets.length > 1 ? html`
          <div class="flex items-center justify-center gap-1.5">
            ${assets.map((_, i) => html`
              <span class="w-1.5 h-1.5 rounded-full ${i === idx ? "bg-primary" : "bg-surface-light"}"
                @click=${() => this.slideIndex = i}></span>
            `)}
          </div>
        ` : ""}

        <div class="flex items-center gap-2 overflow-x-auto pb-1">
          ${assets.map((uri, i) => {
            const v = /\.(mp4|webm|mov|mkv)$/i.test(uri);
            return html`
              <div class="relative group flex-shrink-0 rounded-md overflow-hidden border-2 ${i === idx ? "border-primary" : "border-dim"} bg-surface-darker cursor-pointer"
                style="width:54px;height:67px;" draggable="true"
                @click=${() => this.slideIndex = i}
                @dragstart=${() => this.dragFrom = i}
                @dragover=${(e) => e.preventDefault()}
                @drop=${(e) => { e.preventDefault(); this._moveAsset(this.dragFrom, i); this.dragFrom = -1; }}>
                ${v ? html`<div class="absolute inset-0 flex items-center justify-center text-muted"><lc-icon name="film" size="18"></lc-icon></div>`
                  : html`<div class="absolute inset-0" style="background-image:url(${this._assetUrl(uri)});background-size:cover;background-position:center;"></div>`}
                <span class="absolute top-0.5 left-0.5 text-[8px] text-white bg-black/60 px-1 rounded">${i === 0 ? "★" : i + 1}</span>
                ${post.perSlideCaptions && (post.slideCaptions || [])[i] ? html`<span class="absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-primary text-inverse flex items-center justify-center"><lc-icon name="pencil" size="8"></lc-icon></span>` : ""}
                <button class="absolute bottom-0.5 right-0.5 w-4 h-4 rounded-full bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100"
                  @click=${(e) => { e.stopPropagation(); this._removeAsset(uri); }}>
                  <lc-icon name="x" size="9"></lc-icon>
                </button>
              </div>
            `;
          })}
          ${installed("library") ? html`
            <button class="flex-shrink-0 flex flex-col items-center justify-center gap-0.5 text-muted bg-surface-darker border border-dashed border-dim rounded-md cursor-pointer hover:border-primary hover:text-primary"
              style="width:54px;height:67px;" @click=${() => this._openPicker("add")}>
              <lc-icon name="plus" size="16"></lc-icon>
            </button>
          ` : ""}
        </div>

        ${this._renderSlideCaptions(idx, assets.length)}
      </div>
    `;
  },

  /** @param {boolean} on */
  _togglePerSlide(on) {
    this._patch({ perSlideCaptions: !!on });
  },

  /**
   * @param {number} i
   * @param {string} text
   */
  _setSlideCaption(i, text) {
    const post = this.post;
    /** @type {string[]} */
    const arr = Array.isArray(post?.slideCaptions) ? [...post.slideCaptions] : [];
    while (arr.length <= i) arr.push("");
    arr[i] = text;
    this._patch({ slideCaptions: arr });
  },

  /**
   * @param {number} idx
   * @param {number} n
   */
  _renderSlideCaptions(idx, n) {
    const post = this.post;
    const on = !!post?.perSlideCaptions;
    const text = /** @type {string} */ ((Array.isArray(post?.slideCaptions) ? post.slideCaptions[idx] : "") || "");
    return html`
      <div class="flex flex-col gap-2 mt-1 pt-2.5 border-t border-dim">
        <label class="flex items-center justify-between cursor-pointer">
          <span class="text-[11px] font-semibold uppercase tracking-wider text-muted">Per-slide captions</span>
          <input type="checkbox" .checked=${on}
            @change=${(/** @type {any} */ e) => this._togglePerSlide(e.target.checked)} />
        </label>
        ${on ? html`
          <div class="flex items-center justify-between">
            <span class="text-[11px] text-muted">Caption · Slide ${idx + 1}/${n}</span>
            <span class="text-[10px] text-muted">${text.length} chars</span>
          </div>
          <lc-textarea rows="4" fullWidth resize="vertical"
            placeholder=${`Caption for slide ${idx + 1}… Instagram shows this under this image.`}
            .value=${text}
            @input=${(/** @type {any} */ e) => this._setSlideCaption(idx, e.detail.value)}></lc-textarea>
          <span class="text-[10px] text-muted">Navigate the slides above to caption each one. Empty slides fall back to the main caption.</span>
        ` : ""}
      </div>
    `;
  },

  _renderProfiles() {
    if (!this.profiles.length) return html`
      <div class="flex flex-col gap-1.5">
        <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Profiles</label>
        <div class="text-[11px] text-muted p-3 border border-dim border-dashed rounded">
          No profiles yet.
          <a class="text-primary cursor-pointer hover:underline"
            @click=${() => open("social://account/new")}>Add one</a>
        </div>
      </div>
    `;
    const post = /** @type {Post} */ (this.post);
    const selected = new Set(post.profileIds || []);
    return html`
      <div class="flex flex-col gap-1.5">
        <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Channels (${selected.size})</label>
        <div class="flex flex-wrap gap-1.5">
          ${(this.profiles).map((p) => {
            const isSel = selected.has(p.id);
            const pl = getPlatform(p.platform);
            return html`
              <button class="inline-flex items-center gap-1.5 pl-1 pr-2.5 py-1 rounded-full border text-xs font-medium ${isSel ? "bg-primary text-inverse border-primary" : "bg-surface-darker text-default border-dim hover:border-primary"}"
                title=${pl.label}
                @click=${() => this._toggleProfile(p.id)}>
                <lc-avatar size="xs" name=${p.displayName || p.handle} src=${p.avatar || ""}></lc-avatar>
                <lc-icon name=${pl.icon} size="11"></lc-icon>
                <span>${p.handle || p.displayName}</span>
              </button>
            `;
          })}
        </div>
      </div>
    `;
  },

  _renderSchedule() {
    const post = /** @type {Post} */ (this.post);
    const { date, time } = splitISOToDateTime(post.scheduledAt);
    const queued = Object.entries(post.publications).filter(([, publication]) => publication.jobId);
    return html`
      <div class="flex flex-col gap-1.5" data-section="when">
        <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">When <span class="text-muted/70 normal-case">(${tzLabel(localTz())})</span></label>
        <div class="flex items-center gap-2">
          <input type="date" class="bg-surface-darker border border-dim rounded px-2 py-1 text-xs text-default flex-1"
            .value=${date}
            @change=${(/** @type {Event} */ e) => this._setScheduledDateTime(/** @type {HTMLInputElement} */ (e.target).value, time)} />
          <input type="time" class="bg-surface-darker border border-dim rounded px-2 py-1 text-xs text-default w-24"
            .value=${time}
            @change=${(/** @type {Event} */ e) => this._setScheduledDateTime(date, /** @type {HTMLInputElement} */ (e.target).value)} />
        </div>
        ${post.status === "scheduled" ? html`
          <div class="flex flex-col gap-1">
            ${queued.map(([profileId, publication]) => html`
              <span class="text-[11px] text-muted">Queued for ${formatWhen(publication.dueAt)} on @${this._handleOf(profileId)}</span>
            `)}
            <lc-button size="xs" variant="ghost" class="self-start" @click=${() => this._setStatus("draft")}>
              <lc-icon name="calendar-x" size="12"></lc-icon> Unschedule
            </lc-button>
          </div>
        ` : html`<span class="text-[11px] text-muted">Schedule puts the post in the queue for this time.</span>`}
      </div>
    `;
  },

  _renderPostedUrls() {
    const post = /** @type {Post} */ (this.post);
    const profiles = this.profiles;
    const selected = (post.profileIds || []).map((id) => profiles.find((p) => p.id === id)).filter(isProfile);
    if (!selected.length) return "";
    return html`
      <div class="flex flex-col gap-1.5">
        <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Posted URLs</label>
        <div class="flex flex-col gap-2">
          ${selected.map((p) => {
            const pl = getPlatform(p.platform);
            return html`
              <div class="flex flex-col gap-1">
                <div class="inline-flex items-center gap-1 text-[11px] text-muted">
                  <lc-icon name=${pl.icon} size="11"></lc-icon>
                  <span class="truncate">${p.handle || p.displayName}</span>
                </div>
                <lc-input type="url" size="sm" fullWidth
                  placeholder="https://…"
                  .value=${(post.postedUrls || {})[p.id] || ""}
                  @input=${(/** @type {any} */ e) => this._setPostedUrl(p.id, e.detail.value)}></lc-input>
              </div>
            `;
          })}
        </div>
      </div>
    `;
  },

  _seriesOptions() {
    return seriesNames(this.posts);
  },

  _seriesSelectOptions() {
    const current = String(this.post?.series || "");
    const options = [{ value: "", label: "None" }, ...series.listSeries().map((series) => ({ value: series.id, label: series.title }))];
    if (current && !options.some((option) => option.value === current)) options.push({ value: current, label: current });
    return options;
  },

  async _createExperiment() {
    const post = /** @type {Post} */ (this.post);
    const exp = newExperiment({ title: post.series ? `${post.series} experiment` : "New experiment" });
    await saveExperiment(exp);
    this._patch({ experimentId: exp.id, variant: exp.variants?.[0] || null });
    open(`social://experiment/${exp.id}`);
  },

  _renderStrategy() {
    const post = /** @type {Post} */ (this.post);
    const running = this.experiments.filter((x) => x.status === "running");
    const exp = this.experiments.find((x) => x.id === post.experimentId);
    const expOptions = [{ value: "", label: "None" }, ...running.map((x) => ({ value: x.id, label: x.title }))];
    if (post.experimentId && !running.some((x) => x.id === post.experimentId) && exp)
      expOptions.push({ value: exp.id, label: `${exp.title} (concluded)` });
    const variantOptions = exp
      ? [{ value: "", label: "-" }, ...(exp.variants || []).map((/** @type {string} */ v) => ({ value: v, label: v }))]
      : [];
    return html`
      <div class="flex flex-col gap-2.5">
        <div class="flex flex-col gap-1">
          <span class="text-[10px] text-muted">Series</span>
          ${installed("series") ? html`
            <lc-select size="sm" fullWidth .value=${String(post.series || "")} .options=${this._seriesSelectOptions()}
              @change=${(/** @type {CustomEvent<{ value: string }>} */ e) => this._patch({ series: e.detail.value || null })}></lc-select>
          ` : html`
            <input type="text" class="bg-surface-darker border border-dim rounded px-2 py-1 text-xs text-default"
              list="series-options" placeholder="e.g. places-pt"
              .value=${post.series || ""}
              @change=${(/** @type {Event} */ e) => this._patch({ series: /** @type {HTMLInputElement} */ (e.target).value.trim() || null })} />
            <datalist id="series-options">
              ${this._seriesOptions().map((s) => html`<option value=${s}></option>`)}
            </datalist>
          `}
        </div>
        <div class="flex flex-col gap-1">
          <div class="flex items-center justify-between">
            <span class="text-[10px] text-muted">Hook</span>
            ${post.hook && installed("insights") ? html`
              <button class="text-[10px] text-primary hover:underline inline-flex items-center gap-0.5"
                @click=${() => this._saveHookToLibrary()}>
                <lc-icon name="bookmark-plus" size="10"></lc-icon> Save to library
              </button>
            ` : ""}
          </div>
          <input type="text" class="bg-surface-darker border border-dim rounded px-2 py-1 text-xs text-default"
            placeholder="Auto-derived from caption"
            .value=${post.hook || ""}
            @change=${(e) => this._patch({ hook: e.target.value.trim() || null })} />
        </div>
        <div class="flex flex-col gap-1">
          <span class="text-[10px] text-muted">Objective</span>
          <lc-select size="sm" fullWidth .value=${post.objective || ""}
            .options=${[{ value: "", label: "None" }, ...OBJECTIVES.map((o) => ({ value: o.id, label: o.label }))]}
            @change=${(/** @type {any} */ e) => this._patch({ objective: e.detail.value || null })}></lc-select>
        </div>
        <div class="flex flex-col gap-1">
          <div class="flex items-center justify-between">
            <span class="text-[10px] text-muted">Experiment</span>
            <button class="text-[10px] text-primary hover:underline inline-flex items-center gap-0.5"
              @click=${() => this._createExperiment()}>
              <lc-icon name="plus" size="10"></lc-icon> New
            </button>
          </div>
          <lc-select size="sm" fullWidth .value=${post.experimentId || ""}
            .options=${expOptions}
            @change=${(/** @type {any} */ e) => this._patch({ experimentId: e.detail.value || null, variant: null })}></lc-select>
          ${exp ? html`
            <a class="text-[10px] text-muted hover:text-primary hover:underline mt-0.5"
              @click=${() => open(`social://experiment/${exp.id}`)}>
              Edit hypothesis & variants ↗
            </a>
          ` : ""}
        </div>
        ${exp ? html`
          <div class="flex flex-col gap-1">
            <span class="text-[10px] text-muted">Variant</span>
            <lc-select size="sm" fullWidth .value=${post.variant || ""}
              .options=${variantOptions}
              @change=${(/** @type {any} */ e) => this._patch({ variant: e.detail.value || null })}></lc-select>
          </div>
        ` : ""}
      </div>
    `;
  },

  _logSnapshot() {
    const post = /** @type {Post} */ (this.post);
    const d = this.metricsDraft || {};
    const snap = {
      at: new Date().toISOString(),
      views: Number(d.views) || 0,
      likes: Number(d.likes) || 0,
      comments: Number(d.comments) || 0,
      saves: Number(d.saves) || 0,
      shares: Number(d.shares) || 0,
      follows: Number(d.follows) || 0,
    };
    this._patch({ metrics: [...(post.metrics || []), snap] });
    this.metricsDraft = {};
  },

  async _fetchStats() {
    const post = /** @type {Post} */ (this.post);
    const firstUrl = Object.values(post.postedUrls || {}).find(Boolean);
    if (!firstUrl) { this.statsError = "Add a posted URL first."; return; }
    this.statsError = "";
    this.fetchingStats = true;
    try {
      const stats = await fetchPostStats(firstUrl);
      const draft = { ...this.metricsDraft };
      for (const key of ["views", "likes", "comments"])
        if (stats[key] != null) draft[key] = String(stats[key]);
      this.metricsDraft = draft;
      if (stats.views == null && stats.likes == null && stats.comments == null)
        this.statsError = "Fetched, but the platform exposed no counts. Enter manually.";
    } catch (e) {
      this.statsError = /** @type {{ message?: string }} */ (e)?.message || String(e);
    } finally {
      this.fetchingStats = false;
    }
  },

  _renderMetrics() {
    const post = /** @type {Post} */ (this.post);
    const snaps = /** @type {PostMetricsSnapshot[]} */ (post.metrics || []);
    const last = latestSnapshot(post);
    const draft = this.metricsDraft || {};
    const firstUrl = Object.values(post.postedUrls || {}).find(Boolean);
    /** @type {Array<[keyof PostMetricsSnapshot, string]>} */
    const fields = [
      ["views", "Views"], ["likes", "Likes"], ["comments", "Comm."],
      ["saves", "Saves"], ["shares", "Shares"], ["follows", "Follows"],
    ];
    /**
     * @param {keyof PostMetricsSnapshot} key
     * @param {string} value
     */
    const setDraft = (key, value) => { this.metricsDraft = { ...draft, [key]: value }; };
    return html`
      <div class="flex flex-col gap-2">
        <div class="flex items-center justify-between">
          <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Metrics</label>
          ${firstUrl ? html`
            <a class="text-[10px] text-primary hover:underline" href=${firstUrl} target="_blank" rel="noopener">open ↗</a>
          ` : ""}
        </div>
        ${this.canFetchStats && firstUrl ? html`
          <lc-button size="xs" variant="ghost" fullWidth ?disabled=${this.fetchingStats} @click=${() => this._fetchStats()}>
            <lc-icon name=${this.fetchingStats ? "loader" : "download"} size="12"></lc-icon>
            ${this.fetchingStats ? "Fetching…" : "Fetch views/likes/comments"}
          </lc-button>
        ` : ""}
        ${this.statsError ? html`<div class="text-[10px] text-warning leading-snug">${this.statsError}</div>` : ""}
        <div class="grid grid-cols-3 gap-1.5">
          ${fields.map(([key, label]) => html`
            <div class="flex flex-col gap-0.5">
              <span class="text-[9px] text-muted">${label}</span>
              <input type="number" min="0" class="bg-surface-darker border border-dim rounded px-1.5 py-1 text-xs text-default w-full"
                placeholder=${last ? String(last[key] ?? 0) : "0"}
                .value=${draft[key] ?? ""}
                @input=${(e) => setDraft(key, e.target.value)} />
            </div>
          `)}
        </div>
        <lc-button size="sm" variant="primary" fullWidth @click=${() => this._logSnapshot()}>
          <lc-icon name="plus" size="12"></lc-icon> Log snapshot
        </lc-button>
        ${snaps.length ? html`
          <div class="flex flex-col gap-1 pt-1 border-t border-dim">
            ${snaps.length > 1 ? html`
              <lc-sparkline .data=${snaps.map((s) => Number(s.views) || 0)} width="220" height="28" showArea></lc-sparkline>
            ` : ""}
            ${[...snaps].reverse().slice(0, 5).map((s) => html`
              <div class="flex items-center justify-between text-[10px] text-muted">
                <span>${new Date(s.at).toLocaleString()}</span>
                <span class="text-default">${compactNumber(s.views)} views · ${formatER(engagementRate(s))} ER</span>
              </div>
            `)}
          </div>
        ` : html`<div class="text-[10px] text-muted">No snapshots yet. Log views at ~24h and ~7d.</div>`}
      </div>
    `;
  },

  /** @returns {SocialProfile[]} */
  _instagramTargets() {
    const post = /** @type {Post} */ (this.post);
    return post.profileIds.map((id) => this.profiles.find((p) => p.id === id)).filter(isProfile).filter((p) => p.platform === "instagram");
  },

  _renderPreview() {
    const post = /** @type {Post} */ (this.post);
    const first = post.assets[0] || "";
    const video = VIDEO_RE.test(first);
    const still = (post.coverUri && this._assetUrl(post.coverUri)) || (first && !video ? this._assetUrl(first) : "") || post.remoteMedia?.thumbnailUrl || "";
    const target = this._instagramTargets()[0] || this.profiles.find((p) => post.profileIds.includes(p.id)) || null;
    const caption = this._instagramCaption().trim();
    const library = installed("library");
    return html`
      <lc-device width="264px" height="540px" data-preview>
        <lc-media-card src=${still} alt=${post.title || ""} aspect="240/516">
          ${still ? "" : html`<lc-icon slot="top" name=${video ? "film" : "image"} size="28"></lc-icon>`}
          <span slot="bottom" class="flex flex-col gap-1">
            <span class="text-xs font-semibold">@${target ? this._handleOf(target.id) : "account"}</span>
            <span class="text-[11px] leading-snug whitespace-pre-line line-clamp-5" data-preview-caption>${caption || "Your caption shows here as it will read on Instagram."}</span>
          </span>
        </lc-media-card>
      </lc-device>
      <div class="flex items-center justify-center gap-2 flex-wrap">
        ${library ? html`<lc-button size="sm" @click=${() => this._openPicker("replace")}>Change the render</lc-button>` : ""}
        ${post.carouselSlug ? html`<lc-button size="sm" @click=${() => open(`studio://project/${post.carouselSlug}`)}>Edit in Projects</lc-button>` : ""}
      </div>
    `;
  },

  _renderCover() {
    const post = /** @type {Post} */ (this.post);
    const candidates = [...new Set(/** @type {string[]} */ ([post.coverUri, ...post.assets.filter((uri) => IMAGE_RE.test(uri))].filter(Boolean)))];
    const video = VIDEO_RE.test(post.assets[0] || "");
    return html`
      <lc-card icon="image" heading="Cover" data-section="cover">
        ${post.coverUri && this._assetUrl(post.coverUri)
          ? html`<a slot="actions" class="text-[11px] text-primary hover:underline" href=${this._assetUrl(post.coverUri)} download="cover.jpg">Download</a>`
          : ""}
        <div class="flex flex-wrap gap-2">
          ${candidates.map((uri) => html`
            <button class="relative w-[72px] rounded-md overflow-hidden border-2 cursor-pointer bg-surface-darker ${uri === post.coverUri ? "border-primary" : "border-dim"}"
              style="aspect-ratio:9/16;" title=${uri.split("/").pop() || ""} data-cover=${uri}
              @click=${() => this._patch({ coverUri: uri === post.coverUri ? null : uri })}>
              <div class="absolute inset-0" style="background-image:url(${this._assetUrl(uri)});background-size:cover;background-position:center;"></div>
            </button>
          `)}
          ${installed("library") ? html`
            <button class="w-[72px] flex flex-col items-center justify-center gap-1 text-muted bg-surface-darker border border-dashed border-dim rounded-md cursor-pointer hover:border-primary hover:text-primary"
              style="aspect-ratio:9/16;" @click=${() => this._openPicker("cover")}>
              <lc-icon name="plus" size="16"></lc-icon>
              <span class="text-[10px]">Pick</span>
            </button>
          ` : ""}
        </div>
        <span class="text-[11px] text-muted">${video ? "The frame Instagram shows before the reel plays." : "The image the grid and the preview show first."}</span>
      </lc-card>
    `;
  },

  _renderPublish() {
    const post = /** @type {Post} */ (this.post);
    return html`
      <lc-card icon="send" heading="Publish" data-section="publish">
        ${this._renderProfiles()}
        ${this._hasInstagramTarget(post) ? html`
          <social-post-publish-panel
            .post=${post}
            .profiles=${this.profiles}
            @placement-change=${(/** @type {CustomEvent<{ placement: Placement }>} */ e) => this._setPlacement(e.detail.placement)}
          ></social-post-publish-panel>
        ` : ""}
        ${this._renderSchedule()}
        <div class="flex flex-col gap-1.5">
          <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Status</label>
          <lc-select size="sm" fullWidth .value=${post.status}
            .options=${STATUS_OPTIONS}
            @change=${(/** @type {CustomEvent<{ value: string }>} */ e) => this._setStatus(e.detail.value)}></lc-select>
        </div>
      </lc-card>
    `;
  },

  _mediaStep() {
    const post = /** @type {Post} */ (this.post);
    const count = post.assets.length;
    if (!count && !post.remoteMedia) return { id: "media", label: "Add an image or a video", done: false };
    if (this._isCarousel()) return { id: "media", label: `${count} slides`, done: true };
    const facts = this._mediaFacts?.uri === post.assets[0] ? this._mediaFacts : null;
    const video = VIDEO_RE.test(post.assets[0] || "");
    const ratio = facts?.width && facts.height ? ratioLabel(facts.width, facts.height) : "";
    const seconds = facts?.duration ? Math.round(facts.duration / 1000) : 0;
    if (video) return { id: "media", label: [ratio ? `Render is ${ratio}` : "Render added", seconds ? `${seconds} seconds` : ""].filter(Boolean).join(", "), done: true };
    return { id: "media", label: ratio ? `Image is ${ratio}` : "Image added", done: true };
  },

  /** @returns {StepperStep[]} */
  _readiness() {
    const post = /** @type {Post} */ (this.post);
    const { captionLimit, hashtagLimit } = getPlatform("instagram");
    /** @type {StepperStep[]} */
    const steps = [this._mediaStep()];
    if (VIDEO_RE.test(post.assets[0] || ""))
      steps.push({ id: "cover", label: "Cover chosen", description: post.coverUri ? "" : "Pick one under Cover.", done: Boolean(post.coverUri) });
    if (post.placement !== "story") {
      const caption = this._instagramCaption();
      const tags = hashtagCount(caption);
      steps.push({
        id: "caption",
        label: "Caption",
        description: caption.trim() ? `${formatCount(caption.length)} of ${formatCount(captionLimit)} characters` : "Write the caption.",
        done: Boolean(caption.trim()) && caption.length <= captionLimit,
      });
      steps.push({ id: "hashtags", label: `Hashtags within ${hashtagLimit}`, description: `${tags} of ${hashtagLimit}`, done: tags <= hashtagLimit });
    }
    if (!social.available()) return steps;
    const targets = this._instagramTargets();
    if (!targets.length) steps.push({ id: "account", label: "Pick an Instagram account", description: "Choose one under Publish.", done: false });
    for (const profile of targets)
      social.blockers(post, profile.id)
        .filter((text) => !COVERED_BLOCKER_RE.test(text))
        .forEach((text, i) => steps.push({ id: `${profile.id}:${i}`, label: text, description: targets.length > 1 ? `@${this._handleOf(profile.id)}` : "", done: false }));
    return steps;
  },

  /** @param {PublishingState} state */
  _renderStages(state) {
    const done = state.stage === "done";
    const steps = STAGE_STEPS.map((step) =>
      step.id === state.stage && state.total && state.total > 1 && state.index != null
        ? { ...step, description: `Item ${state.index + 1} of ${state.total}` }
        : step,
    );
    return html`
      <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Publishing${this._instagramTargets().length > 1 ? ` to @${this._handleOf(state.profileId)}` : ""}</label>
      <lc-stepper vertical size="sm" data-stages .steps=${steps} current=${done ? "" : state.stage} state=${done ? "done" : "running"}></lc-stepper>
    `;
  },

  _renderChecklist() {
    const post = /** @type {Post} */ (this.post);
    const steps = this._readiness();
    const next = steps.find((step) => !step.done);
    const flight = this.publishing[post.id];
    return html`
      <lc-card icon="list-checks" heading="Before it goes out" data-section="checklist">
        <lc-stepper vertical size="sm" data-checklist .steps=${steps} current=${next?.id || ""} state=${next ? "idle" : "done"}></lc-stepper>
        ${flight ? this._renderStages(flight) : ""}
      </lc-card>
    `;
  },

  _renderExperiment() {
    const post = /** @type {Post} */ (this.post);
    if (!post.experimentId) return "";
    const experiment = this.experiments.find((x) => x.id === post.experimentId);
    const name = experiment ? experiment.title : "an experiment";
    const variant = post.variant ? `, variant ${post.variant}` : "";
    return html`<lc-alert variant="info" data-experiment>Part of ${name}${variant}. Its numbers land in Results after 48 hours.</lc-alert>`;
  },

  _renderStrategyCard() {
    const post = /** @type {Post} */ (this.post);
    return html`
      <lc-card icon="compass" heading="Strategy">
        ${this._renderStrategy()}
        <div class="flex flex-col gap-1.5">
          <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Tags</label>
          <lc-input type="text" size="sm" fullWidth
            placeholder="comma,separated"
            .value=${(/** @type {string[]} */ (post.tags || [])).join(", ")}
            @input=${(/** @type {CustomEvent<{ value: string }>} */ e) => this._patch({ tags: e.detail.value.split(",").map((t) => t.trim()).filter(Boolean) })}></lc-input>
        </div>
        <div class="text-[10px] text-muted pt-2 border-t border-dim">
          <div>Created ${post.createdAt ? new Date(post.createdAt).toLocaleString() : "-"}</div>
          <div>Updated ${post.updatedAt ? new Date(post.updatedAt).toLocaleString() : "-"}</div>
        </div>
      </lc-card>
    `;
  },

  render() {
    if (!this.post) return html`
      <div class="w-full h-full flex items-center justify-center text-muted text-sm">
        ${this.error ? this.error : "Loading post"}
      </div>
    `;
    const post = this.post;
    const posted = post.status === "posted";
    return html`
      <div class="block w-full h-full overflow-y-auto bg-surface">
        <div class="max-w-[1320px] mx-auto px-6 pt-4 pb-16 flex flex-col gap-4">
          ${this._renderHeader()}
          ${this.error ? html`<lc-alert variant="error">${this.error}</lc-alert>` : ""}
          <div class="grid grid-cols-[288px_minmax(0,1fr)_340px] gap-5 items-start max-lg:grid-cols-1">
            <div class="flex flex-col items-center gap-3">${this._renderPreview()}</div>
            <div class="min-w-0 flex flex-col gap-4">
              <lc-card icon="type" heading="Caption" data-section="caption">${this._renderCaption()}</lc-card>
              <lc-card icon="images" heading="Media" data-section="media">${this._renderAssets()}</lc-card>
              ${this._renderCover()}
              ${this._hasPublishedMedia(post) ? html`
                <lc-card icon="message-circle" heading="Comments" data-section="comments">
                  <span slot="actions" class="text-[11px] text-muted">On the last published version</span>
                  <social-post-comments-panel .post=${post} .profiles=${this.profiles}></social-post-comments-panel>
                </lc-card>
              ` : ""}
              ${posted ? html`
                <lc-card icon="chart-bar" heading="Results" data-section="results">
                  ${this._renderPostedUrls()}
                  ${this._renderMetrics()}
                </lc-card>
              ` : ""}
            </div>
            <div class="min-w-0 flex flex-col gap-4">
              ${this._renderPublish()}
              ${this._renderChecklist()}
              ${this._renderExperiment()}
              ${this._renderStrategyCard()}
            </div>
          </div>
        </div>

        ${installed("library") ? html`
          <library-asset-picker-modal
            ?open=${this.pickerOpen}
            ?multi=${this._pickMode === "add" && this._isCarousel()}
            @pick=${(/** @type {CustomEvent<{ uris?: string[], uri?: string }>} */ e) => this._addAssetsFromPick(e.detail)}
            @close=${() => { this.pickerOpen = false; this._pickMode = "add"; }}>
          </library-asset-picker-modal>
        ` : ""}
      </div>
    `;
  },
});
