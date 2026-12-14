import { contentChanged, contentIndexChanged, onChange } from "../../host/signals.js";
import { defineComponent } from "@lightstart/light";
import { html } from "@lightstart/light/html";
import T from "@lightstart/light/types";
import {
  newPost,
  savePost,
  setPostStatus,
} from "../lib/store.js";
import { getPlatform, getStatus, STATUS_LIST } from "../lib/platforms.js";
import { latestSnapshot, metricsDue, compactNumber, objectiveMetric } from "../../lib/social-metrics.js";
import { assetUrls } from "../../host/assets.js";
import { dialogs } from "../../host/index.js";
import social from "../controllers/social.js";
import { open } from "../../uri.js";
import { whenStudioReady } from "../../ready.js";

/** @import { Prop } from "../types.ts" */
/** @import { Post, SocialProfile } from "../types.ts" */

const STATUS_FILTERS = [
  { id: "all", label: "All" },
  ...STATUS_LIST.map((s) => ({ id: s.id, label: s.label })),
  { id: "needs-metrics", label: "Needs metrics" },
];

const SORT_OPTIONS = [
  { value: "updated", label: "Last updated" },
  { value: "scheduled", label: "Scheduled date" },
  { value: "title", label: "Title" },
];

const VIEW_MODES = ["grid", "kanban"];

const SOURCES = [
  { value: "here", label: "Made here" },
  { value: "instagram", label: "On Instagram" },
];

const SYNCED_TAG = "instagram-sync";

/** When a post went out: its latest publication, else when it was marked posted. @param {Post} post */
const publishedAtOf = (post) =>
  Object.values(post.publications).map((publication) => publication.publishedAt || "").sort().pop() || post.postedAt || "";

const VIEW_TOGGLE = [
  { id: "grid", icon: "layout-grid", label: "Grid" },
  { id: "kanban", icon: "square-kanban", label: "Kanban" },
];

/** @param {string | null | undefined} iso */
const relativeTime = (iso) => {
  if (!iso) return "";
  const then = new Date(iso).getTime();
  if (!Number.isFinite(then)) return "";
  const diff = then - Date.now();
  const abs = Math.abs(diff);
  const dir = diff < 0 ? "ago" : "in";
  if (abs < 60_000) return diff < 0 ? "just now" : "soon";
  if (abs < 3600_000)
    return `${dir === "ago" ? "" : "in "}${Math.round(abs / 60_000)}m${dir === "ago" ? " ago" : ""}`;
  if (abs < 86400_000)
    return `${dir === "ago" ? "" : "in "}${Math.round(abs / 3600_000)}h${dir === "ago" ? " ago" : ""}`;
  if (abs < 30 * 86400_000)
    return `${dir === "ago" ? "" : "in "}${Math.round(abs / 86400_000)}d${dir === "ago" ? " ago" : ""}`;
  return new Date(iso).toLocaleDateString();
};

export default defineComponent({
  tag: "social-posts-list-view",
  props: {
    uri: "",
    posts: /** @type {Prop<Post[]>} */ (T.array({ defaultValue: [], sync: "social" })),
    profiles: /** @type {Prop<SocialProfile[]>} */ (T.array({ defaultValue: [], sync: "social" })),
    scope: T.string({ defaultValue: "all", sync: "social" }),
    instagramSyncedAt: /** @type {Prop<Record<string, string>>} */ (T.object({ defaultValue: {}, sync: "social" })),
    syncingInstagram: T.boolean({ defaultValue: false, sync: "social" }),
    source: "here",
    statusFilter: "all",
    search: "",
    sortBy: "updated",
    viewMode: "grid",
    thumbs: /** @type {Prop<Record<string, string>>} */ (T.object({ defaultValue: {} })),
  },

  async connected() {
    if (!(await whenStudioReady()).ready) return;
    await social.refresh();
    this._refresh();
    this.$own(contentChanged.on(() => this._refresh()));
    this.$own(onChange(contentIndexChanged, () => this._refresh()));
    this._applyUriParams();
  },

  /** @param {{ changedProps: Map<string, unknown> }} args */
  willUpdate({ changedProps }) {
    if (changedProps.has("uri")) this._applyUriParams();
  },

  _applyUriParams() {
    try {
      const q = this.uri.split("?")[1];
      if (!q) return;
      const params = new URLSearchParams(q);
      if (params.get("status")) this.statusFilter = params.get("status") || "";
      if (params.get("q")) this.search = params.get("q") || "";
      if (params.get("source") === "instagram") this._setSource("instagram");
      const v = params.get("view");
      if (v === "calendar") {
        const date = params.get("date");
        open(date && /^\d{4}-\d{2}-\d{2}$/.test(date) ? `social://calendar?date=${date}` : "social://calendar");
        return;
      }
      if (v && VIEW_MODES.includes(v)) this.viewMode = v;
    } catch {}
  },

  _refresh() {
    this._refreshThumbs();
  },

  async _refreshThumbs() {
    const firsts = /** @type {string[]} */ (this.posts
      .map((p) => p.coverUri || p.assets?.[0])
      .filter((u) => u && !/\.(mp4|webm|mov|mkv)$/i.test(u)));
    if (!firsts.length) return;
    this.thumbs = { ...this.thumbs, ...(await assetUrls(firsts)) };
  },

  /** @param {string} source */
  _setSource(source) {
    this.source = source === "instagram" ? "instagram" : "here";
    if (this.source === "instagram") this._sync();
  },

  /** @param {{ force?: boolean }} [options] */
  _sync(options) {
    return social.syncRecent(options).catch((error) => dialogs.message(`Instagram: ${error?.message || error}`, { kind: "error" }));
  },

  /** @param {Post} post */
  _onInstagram(post) {
    return Object.entries(post.publications).some(([profileId, publication]) => !!publication.mediaId && (this.scope === "all" || profileId === this.scope));
  },

  _inSource() {
    return this.posts.filter((p) =>
      (this.scope === "all" || p.profileIds.includes(this.scope)) &&
      (this.source === "instagram" ? this._onInstagram(p) : !p.tags.includes(SYNCED_TAG)));
  },

  /** @returns {SocialProfile[]} the connected Instagram accounts in scope */
  _connectedInScope() {
    return social.available() ? /** @type {SocialProfile[]} */ (social.scopedProfiles()).filter((profile) => social.connection(profile) === "connected") : [];
  },

  _filtered() {
    const q = this.search.trim().toLowerCase();
    const instagram = this.source === "instagram";
    return this._inSource()
      .filter((p) => {
        if (instagram || this.statusFilter === "all") return true;
        if (this.statusFilter === "needs-metrics") return !!metricsDue(p);
        return p.status === this.statusFilter;
      })
      .filter((p) => {
        if (!q) return true;
        return (
          (p.title || "").toLowerCase().includes(q) ||
          (p.body || "").toLowerCase().includes(q) ||
          (p.tags || []).some((t) => t.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => {
        if (instagram) return publishedAtOf(b).localeCompare(publishedAtOf(a));
        if (this.sortBy === "title")
          return (a.title || "").localeCompare(b.title || "");
        if (this.sortBy === "scheduled")
          return (a.scheduledAt || "9999") < (b.scheduledAt || "9999") ? -1 : 1;
        return (b.updatedAt || "") < (a.updatedAt || "") ? -1 : 1;
      });
  },

  _statusCounts() {
    const posts = this._inSource();
    /** @type {Record<string, number>} */
    const counts = {
      all: posts.length,
      "needs-metrics": 0,
    };
    for (const s of STATUS_LIST) counts[s.id] = 0;
    for (const p of posts) {
      if (counts[p.status || ""] != null) counts[p.status || ""]++;
      if (metricsDue(p)) counts["needs-metrics"]++;
    }
    return counts;
  },

  /** @param {string} id */
  _profileById(id) {
    return this.profiles.find((p) => p.id === id);
  },

  async _create() {
    const draft = newPost({ title: "New post", profileIds: this.scope === "all" ? [] : [this.scope] });
    await savePost(draft);
    open(`social://post/${draft.id}`);
  },

  /** @param {Post} post */
  _open(post) {
    open(`social://post/${post.id}`);
  },

  /** @param {string} mode */
  _switchView(mode) {
    if (this.viewMode === mode) return;
    this.viewMode = mode;
    const base = (this.uri || "social://posts").split("?")[0];
    const params = new URLSearchParams();
    if (mode !== "grid") params.set("view", mode);
    if (this.statusFilter && this.statusFilter !== "all")
      params.set("status", this.statusFilter);
    if (this.search) params.set("q", this.search);
    const qs = params.toString();
    open(qs ? `${base}?${qs}` : base);
  },

  /** @param {string | undefined} status */
  _renderStatusPill(status) {
    const s = getStatus(status || "");
    return html`
      <lc-tag size="sm" variant=${s.variant === "default" ? "outlined" : s.variant}>
        <lc-icon name=${s.icon} size="10"></lc-icon> ${s.label}
      </lc-tag>
    `;
  },

  /**
   * @param {string[] | undefined} profileIds
   * @param {number} [max]
   */
  _renderProfileChips(profileIds, max = 3) {
    if (!profileIds?.length) return "";
    return html`
      <div class="flex items-center gap-1 flex-wrap">
        ${profileIds.slice(0, max).map((pid) => {
          const prof = this._profileById(pid);
          if (!prof)
            return html`<span class="text-[10px] text-muted">@unknown</span>`;
          const pl = getPlatform(prof.platform);
          return html`
            <span class="inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded bg-surface-light text-muted">
              <lc-icon name=${pl.icon} size="10"></lc-icon>${prof.handle || prof.displayName}
            </span>
          `;
        })}
        ${profileIds.length > max ? html`<span class="text-[10px] text-muted">+${profileIds.length - max}</span>` : ""}
      </div>
    `;
  },

  /** @param {Post} post */
  _renderCard(post) {
    const rawThumb = post.coverUri || post.assets?.[0];
    const isVideo = rawThumb && /\.(mp4|webm|mov|mkv)$/i.test(rawThumb);
    const thumb = rawThumb ? this.thumbs[rawThumb] : "";
    const remote = rawThumb ? "" : post.remoteMedia?.thumbnailUrl || "";
    const onInstagram = Object.values(post.publications).some((publication) => publication.mediaId);
    const isCarousel = post.format === "carousel" || (post.assets || []).length > 1;
    const slideCount = (post.assets || []).length;
    return html`
      <lc-card class="cursor-pointer overflow-hidden" hover gap="none" @click=${() => this._open(post)}>
        <div class="relative w-full bg-surface-darker ${isCarousel ? "carousel-cover" : ""}" style="aspect-ratio:16/9;">
          ${
            thumb && !isVideo
              ? html`
            <div class="absolute inset-0" style="background-image:url(${thumb});background-size:cover;background-position:center;"></div>
          `
              : ""
          }
          ${remote ? html`<img class="absolute inset-0 w-full h-full object-cover" src=${remote} alt=${post.title || ""} loading="lazy" />` : ""}
          ${
            (!thumb || isVideo) && !remote
              ? html`
            <div class="absolute inset-0 flex items-center justify-center text-muted">
              <lc-icon name=${isVideo ? "film" : "image"} size="32" class="opacity-30"></lc-icon>
            </div>
          `
              : ""
          }
          <div class="absolute top-1.5 left-1.5">${this._renderStatusPill(post.status)}</div>
          ${isCarousel && slideCount ? html`
            <div class="absolute top-1.5 right-1.5 inline-flex items-center gap-1 text-[10px] text-white bg-black/65 px-1.5 py-0.5 rounded-full">
              <lc-icon name="layers" size="10"></lc-icon> ${slideCount}
            </div>
          ` : ""}
          ${onInstagram ? html`
            <div class="absolute bottom-1.5 left-1.5">
              <lc-badge size="xs" variant="primary"><lc-icon name="instagram" size="10"></lc-icon> Instagram</lc-badge>
            </div>
          ` : ""}
        </div>
        <div class="p-2.5 flex flex-col gap-1">
          <div class="text-sm font-semibold text-default truncate">${post.title || "Untitled"}</div>
          ${post.body ? html`<div class="text-[11px] text-muted line-clamp-2 leading-snug">${post.body}</div>` : ""}
          <div class="flex items-center justify-between gap-2 mt-1">
            ${this._renderProfileChips(post.profileIds)}
            <span class="inline-flex items-center gap-2 text-[10px] text-muted">
              ${(() => {
                const snap = latestSnapshot(post);
                const due = metricsDue(post);
                const obj = objectiveMetric(post);
                return html`
                  ${post.series ? html`<span class="px-1.5 py-0.5 rounded bg-surface-light">${post.series}</span>` : ""}
                  ${obj ? html`<span class="inline-flex items-center gap-0.5 text-default" title=${obj.label}><lc-icon name=${obj.icon} size="10"></lc-icon>${obj.formatted}</span>` : snap ? html`<span class="inline-flex items-center gap-0.5 text-default"><lc-icon name="eye" size="10"></lc-icon>${compactNumber(snap.views)}</span>` : ""}
                  ${due ? html`<span class="w-1.5 h-1.5 rounded-full bg-warning" title="Metrics snapshot due (${due})"></span>` : ""}
                `;
              })()}
              ${
                post.status === "scheduled" && post.scheduledAt
                  ? relativeTime(post.scheduledAt)
                  : post.status === "posted" && post.postedAt
                    ? relativeTime(post.postedAt)
                    : relativeTime(post.updatedAt)
              }
            </span>
          </div>
        </div>
      </lc-card>
    `;
  },

  /** @param {Post} post */
  _renderKanbanCard(post) {
    const rawThumb = post.coverUri || post.assets?.[0];
    const isVideo = rawThumb && /\.(mp4|webm|mov|mkv)$/i.test(rawThumb);
    const thumb = rawThumb ? this.thumbs[rawThumb] : "";
    const s = getStatus(post.status);
    const timeMeta =
      post.status === "scheduled" && post.scheduledAt
        ? relativeTime(post.scheduledAt)
        : post.status === "posted" && post.postedAt
          ? relativeTime(post.postedAt)
          : relativeTime(post.updatedAt);
    return html`
      <lc-card hover gap="none" class="cursor-pointer overflow-hidden" @click=${() => this._open(post)}>
        ${
          thumb && !isVideo
            ? html`
          <div class="w-full h-[80px] bg-surface-darker" style="background-image:url(${thumb});background-size:cover;background-position:center;"></div>
        `
            : html`
          <div class="w-full h-[6px]" style="background:${s.color};"></div>
        `
        }
        <div class="p-2 flex flex-col gap-1">
          <div class="text-[13px] font-semibold text-default leading-tight" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">
            ${post.title || "Untitled"}
          </div>
          <div class="flex items-center justify-between gap-2">
            ${this._renderProfileChips(post.profileIds, 2)}
            <span class="inline-flex items-center gap-1.5 text-[10px] text-muted whitespace-nowrap">
              ${(() => {
                const snap = latestSnapshot(post);
                const due = metricsDue(post);
                const obj = objectiveMetric(post);
                return html`
                  ${obj ? html`<span class="inline-flex items-center gap-0.5 text-default" title=${obj.label}><lc-icon name=${obj.icon} size="10"></lc-icon>${obj.formatted}</span>` : snap ? html`<span class="inline-flex items-center gap-0.5 text-default"><lc-icon name="eye" size="10"></lc-icon>${compactNumber(snap.views)}</span>` : ""}
                  ${due ? html`<span class="w-1.5 h-1.5 rounded-full bg-warning" title="Metrics due (${due})"></span>` : ""}
                `;
              })()}
              ${timeMeta}
            </span>
          </div>
        </div>
      </lc-card>
    `;
  },

  /**
   * @param {string} id
   * @param {string} columnName
   */
  async _handleKanbanMove(id, columnName) {
    const post = this.posts.find((p) => p.id === id);
    if (!post || post.status === columnName) return;
    const next = setPostStatus(post, columnName);
    await savePost(next);
  },

  /** @param {Post[]} posts */
  _renderKanban(posts) {
    const columns = STATUS_LIST.map((s) => ({
      name: s.id,
      label: s.label,
      icon: s.icon,
      color: s.color,
    }));
    return html`
      <div class="studio-posts-kanban">
        <lc-kanban
          .rows=${posts}
          .columns=${columns}
          groupByField="status"
          .renderItem=${(/** @type {Post} */ p) => this._renderKanbanCard(p)}
          .onMove=${(/** @type {string} */ id, /** @type {string} */ col) => this._handleKanbanMove(id, col)}
          .onSelect=${(/** @type {Post} */ p) => this._open(p)}
        ></lc-kanban>
      </div>
    `;
  },

  _renderViewToggle() {
    return html`
      <div class="inline-flex items-center rounded border border-muted bg-surface overflow-hidden">
        ${VIEW_TOGGLE.map(
          (v) => html`
          <button
            class="px-2 py-1 text-xs flex items-center gap-1 transition-colors ${this.viewMode === v.id ? "bg-primary text-inverse" : "text-muted hover:bg-surface-light hover:text-default"}"
            title=${v.label}
            @click=${() => this._switchView(v.id)}>
            <lc-icon name=${v.icon} size="13"></lc-icon>
          </button>
        `,
        )}
      </div>
    `;
  },

  _renderInstagramAside() {
    const accounts = this._connectedInScope();
    return html`
      <lc-card gap="md" data-instagram-sync>
        <div class="text-[10px] font-semibold tracking-wider uppercase text-muted">On Instagram</div>
        ${accounts.length
          ? html`
            <div class="flex flex-col gap-1.5">
              ${accounts.map((profile) => html`
                <div class="flex flex-col text-xs">
                  <span class="text-default font-medium">@${profile.handle}</span>
                  <span class="text-muted">${this.instagramSyncedAt[profile.id] ? `Synced ${relativeTime(this.instagramSyncedAt[profile.id])}` : "Not synced yet"}</span>
                </div>
              `)}
            </div>
            <lc-button size="sm" variant="ghost" icon="refresh-cw" ?disabled=${this.syncingInstagram} @click=${() => this._sync({ force: true })}>
              ${this.syncingInstagram ? "Syncing" : "Sync now"}
            </lc-button>`
          : html`
            <span class="text-xs text-muted">No Instagram account connected here.</span>
            <lc-button size="sm" variant="ghost" icon="user-plus" @click=${() => open("social://account/new")}>Connect account</lc-button>`}
      </lc-card>
    `;
  },

  _renderInstagramEmpty() {
    if (!this._connectedInScope().length)
      return html`<lc-empty-state icon="instagram" description="Connect an Instagram account to see its posts here."></lc-empty-state>`;
    if (this.syncingInstagram) return html`<lc-empty-state icon="refresh-cw" description="Reading the posts on Instagram."></lc-empty-state>`;
    return html`<lc-empty-state icon="instagram" description="Nothing on Instagram yet."></lc-empty-state>`;
  },

  render() {
    const filtered = this._filtered();
    const counts = this._statusCounts();
    const instagram = this.source === "instagram";
    const isKanban = this.viewMode === "kanban" && !instagram;
    const isGrid = !isKanban;
    return html`
      <div class="block w-full h-full overflow-y-auto bg-surface">
        <div class="mx-auto px-8 pt-6 pb-16 ${isKanban ? "max-w-none" : "max-w-[1200px]"}">
          <header class="mb-5 flex items-start justify-between gap-4 flex-wrap">
            <div class="flex flex-col gap-0.5">
              <h1 class="m-0 text-2xl font-semibold text-default tracking-tight">Posts</h1>
              <p class="m-0 text-[13px] text-muted">Plan, schedule, and track everything you publish.</p>
            </div>
            <div class="flex items-center gap-2">
              <lc-segmented size="sm" data-posts-source .value=${this.source} .options=${SOURCES}
                @change=${(/** @type {CustomEvent<{ value: string }>} */ e) => this._setSource(e.detail.value)}></lc-segmented>
              ${instagram ? "" : this._renderViewToggle()}
              <lc-button size="sm" variant="ghost"
                @click=${() => open("social://account/new")}>
                <lc-icon name="user-plus" size="13"></lc-icon> Connect account
              </lc-button>
              <lc-button size="sm" variant="primary" @click=${() => this._create()}>
                <lc-icon name="plus" size="13"></lc-icon> New post
              </lc-button>
            </div>
          </header>

          ${
            isGrid
              ? html`
            <div class="grid grid-cols-[220px_minmax(0,1fr)] gap-6 items-start max-md:grid-cols-1">
              <aside class="sticky top-0">
                ${instagram ? this._renderInstagramAside() : html`
                <lc-card gap="md">
                  <div class="flex flex-col gap-2">
                    <div class="text-[10px] font-semibold tracking-wider uppercase text-muted">Status</div>
                    <div class="flex flex-col gap-1">
                      ${STATUS_FILTERS.map(
                        (f) => html`
                        <button class="flex items-center justify-between gap-2 px-2 py-1 rounded text-xs ${this.statusFilter === f.id ? "bg-primary text-inverse" : "hover:bg-surface-light text-default"}"
                          @click=${() => (this.statusFilter = f.id)}>
                          <span>${f.label}</span>
                          <span class="text-[10px] opacity-70 px-1.5 ${this.statusFilter === f.id ? "" : "bg-surface-light"} rounded-full">${counts[f.id] || 0}</span>
                        </button>
                      `,
                      )}
                    </div>
                  </div>
                </lc-card>
                `}
              </aside>

              <div class="min-w-0 flex flex-col gap-4">
                <div class="flex items-center gap-3 flex-wrap">
                  <div class="flex-1 min-w-[220px]">
                    <lc-input type="search" size="sm" fullWidth
                      placeholder="Search posts…"
                      .value=${this.search}
                      @input=${(/** @type {CustomEvent<{ value: string }>} */ e) => (this.search = e.detail.value)}></lc-input>
                  </div>
                  <span class="text-xs text-muted">${filtered.length} ${filtered.length === 1 ? "post" : "posts"}</span>
                  ${instagram ? "" : html`<lc-select size="sm" .value=${this.sortBy} .options=${SORT_OPTIONS}
                    @change=${(/** @type {CustomEvent<{ value: string }>} */ e) => (this.sortBy = e.detail.value)}></lc-select>`}
                </div>

                ${
                  filtered.length === 0 && instagram
                    ? this._renderInstagramEmpty()
                    : filtered.length === 0
                    ? html`
                  <lc-empty-state icon="send" description=${`No posts ${this.statusFilter === "all" ? "yet" : "with this status"}.`}>
                    ${
                      this.statusFilter === "all"
                        ? html`
                      <lc-button size="sm" variant="primary" @click=${() => this._create()}>
                        <lc-icon name="plus" size="13"></lc-icon> Create your first post
                      </lc-button>
                    `
                        : html`
                      <lc-button size="sm" variant="ghost" @click=${() => (this.statusFilter = "all")}>Show all</lc-button>
                    `
                    }
                  </lc-empty-state>
                `
                    : html`
                  <div class="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-3">
                    ${filtered.map((p) => this._renderCard(p))}
                  </div>
                `
                }
              </div>
            </div>
          `
              : html`
            <div class="flex flex-col gap-4 min-w-0">
              <div class="flex items-center gap-3 flex-wrap">
                <div class="flex-1 min-w-[220px] max-w-[360px]">
                  <lc-input type="search" size="sm" fullWidth
                    placeholder="Search posts…"
                    .value=${this.search}
                    @input=${(/** @type {CustomEvent<{ value: string }>} */ e) => (this.search = e.detail.value)}></lc-input>
                </div>
                <span class="text-xs text-muted ml-auto">${filtered.length} ${filtered.length === 1 ? "post" : "posts"}</span>
              </div>

              ${
                filtered.length === 0
                  ? html`
                <lc-empty-state icon="send" description=${`No posts ${this.statusFilter === "all" ? "yet" : "with this status"}.`}>
                  ${
                    this.statusFilter === "all"
                      ? html`
                    <lc-button size="sm" variant="primary" @click=${() => this._create()}>
                      <lc-icon name="plus" size="13"></lc-icon> Create your first post
                    </lc-button>
                  `
                      : html`
                    <lc-button size="sm" variant="ghost" @click=${() => (this.statusFilter = "all")}>Show all</lc-button>
                  `
                  }
                </lc-empty-state>
              `
                  : this._renderKanban(filtered)
              }
            </div>
          `
          }
        </div>
      </div>
    `;
  },
});
