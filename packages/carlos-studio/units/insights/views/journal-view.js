import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import T from "@lightstart/light/types";
import { timeAgo } from "@lightstart/components/utils/time-ago.js";
import { latestFollowerCount } from "../lib/progress.js";
import { dialogs } from "../../../host/index.js";
import social from "../../../social/controllers/social.js";
import insights from "../controllers/insights.js";
import { open } from "../../../uri.js";
import { compactNumber, latestSnapshot, metricsDue } from "../../../lib/social-metrics.js";

/** @import { Prop } from "../types.ts" */
/** @import { Post, SocialProfile, PostMetricsSnapshot } from "../../../social/types.ts" */

/** @type {[Exclude<keyof PostMetricsSnapshot, "at">, string][]} */
const FIELDS = [
  ["views", "Views"], ["likes", "Likes"], ["comments", "Comm."],
  ["saves", "Saves"], ["shares", "Shares"], ["follows", "Follows"],
];

const relativeTime = (/** @type {string | null | undefined} */ iso) => {
  if (!iso) return "";
  const diff = Date.now() - new Date(iso).getTime();
  if (!Number.isFinite(diff)) return "";
  const days = Math.floor(diff / 86400000);
  if (days < 1) return `${Math.max(1, Math.floor(diff / 3600000))}h ago`;
  return `${days}d ago`;
};

const platformIcon = (/** @type {string} */ id) => social.platforms().find((p) => p.id === id)?.icon || "globe";

/** @param {Post} post */
const onInstagram = (post) => Object.values(post.publications || {}).some((publication) => publication.mediaId);

/** @param {number} n @param {string} noun */
const plural = (n, noun) => `${n} ${noun}${n === 1 ? "" : "s"}`;

export default defineComponent({
  tag: "insights-journal-view",
  props: {
    uri: "",
    posts: /** @type {Prop<Post[]>} */ (T.array({ defaultValue: [], sync: "insights" })),
    profiles: /** @type {Prop<SocialProfile[]>} */ (T.array({ defaultValue: [], sync: "insights" })),
    drafts: /** @type {Prop<Record<string, Record<string, string>>>} */ (T.object({ defaultValue: {} })),
    followerDrafts: /** @type {Prop<Record<string, string>>} */ (T.object({ defaultValue: {} })),
    savingAll: false,
    canFetchStats: false,
    fetchingId: "",
    statsError: "",
    insightsPulledAt: T.string({ defaultValue: "", sync: "social" }),
    pulling: false,
  },

  connected() {
    social.importerAvailable("yt-dlp").then((/** @type {boolean} */ ok) => { this.canFetchStats = ok; }).catch(() => {});
  },

  /** @param {Post} post */
  _openPost(post) {
    open(`social://post/${post.id}`);
  },

  _logRows() {
    const posted = /** @type {any[]} */ (this.posts).filter((p) => p.status === "posted" && p.postedAt);
    return posted.sort((a, b) => {
      const dueA = metricsDue(a) ? 0 : 1;
      const dueB = metricsDue(b) ? 0 : 1;
      if (dueA !== dueB) return dueA - dueB;
      return (b.postedAt || "") < (a.postedAt || "") ? -1 : 1;
    });
  },

  /**
   * @param {string} postId
   * @param {string} key
   * @param {string} value
   */
  _setDraft(postId, key, value) {
    const drafts = this.drafts;
    this.drafts = { ...drafts, [postId]: { ...(drafts[postId] || {}), [key]: value } };
  },

  /** @param {string} postId */
  _draftHasEdits(postId) {
    const d = this.drafts[postId];
    return d && Object.values(d).some((v) => v !== "" && v != null);
  },

  /** @param {Post} post */
  async _logRow(post) {
    const d = this.drafts[post.id] || {};
    const last = /** @type {Partial<PostMetricsSnapshot>} */ (latestSnapshot(post) || {});
    /** @type {Record<string, unknown>} */
    const snap = { at: new Date().toISOString() };
    for (const [key] of FIELDS)
      snap[key] = d[key] !== undefined && d[key] !== "" ? Number(d[key]) || 0 : Number(last[key]) || 0;
    await social.savePost({ ...post, metrics: [...(post.metrics || []), snap] });
    const drafts = { ...this.drafts };
    delete drafts[post.id];
    this.drafts = drafts;
  },

  async _logAll() {
    if (this.savingAll) return;
    this.savingAll = true;
    try {
      const rows = this._logRows().filter((p) => this._draftHasEdits(p.id));
      for (const post of rows) await this._logRow(post);
      if (rows.length)
        dialogs.notify({ title: "Metrics logged", body: `${rows.length} post${rows.length === 1 ? "" : "s"} updated`, kind: "info" });
    } finally { this.savingAll = false; }
  },

  /** @param {SocialProfile} profile */
  async _logFollowers(profile) {
    const value = this.followerDrafts[profile.id];
    if (value === undefined || value === "") return;
    await social.logFollowerCount(profile.id, Number(value));
    this.followerDrafts = { ...this.followerDrafts, [profile.id]: "" };
    insights.refresh();
  },

  /**
   * @param {Post} post
   * @returns {string}
   */
  _postUrl(post) {
    return /** @type {string} */ (Object.values(post.postedUrls || {}).find(Boolean) || "");
  },

  /** @param {Post} post */
  async _fetchRow(post) {
    const url = this._postUrl(post);
    if (!url) return false;
    this.fetchingId = post.id;
    try {
      const stats = await social.fetchPostStats(url);
      const drafts = this.drafts;
      /** @type {Record<string, string>} */
      const row = { ...(drafts[post.id] || {}) };
      let got = false;
      for (const key of ["views", "likes", "comments"])
        if (stats?.[key] != null) { row[key] = String(stats[key]); got = true; }
      this.drafts = { ...drafts, [post.id]: row };
      return got;
    } catch (e) {
      this.statsError = /** @type {any} */ (e)?.message || String(e);
      return false;
    } finally {
      this.fetchingId = "";
    }
  },

  async _pullInstagram() {
    if (this.pulling) return;
    this.pulling = true;
    try {
      const { posts, profiles } = await social.pullInsights();
      await insights.refresh();
      dialogs.notify({ title: "Insights pulled", body: `${plural(profiles, "account")} and ${plural(posts, "post")} updated from Instagram.`, kind: "info" });
    } catch (e) {
      dialogs.notify({ title: "Pulling insights failed", body: e instanceof Error ? e.message : String(e), kind: "error" });
    } finally {
      this.pulling = false;
    }
  },

  async _fetchAllDue() {
    this.statsError = "";
    const due = this._logRows().filter((p) => metricsDue(p) && this._postUrl(p) && !onInstagram(p));
    for (const post of due) await this._fetchRow(post);
  },

  _renderProfilesSection() {
    const profiles = /** @type {any[]} */ (this.profiles);
    if (!profiles.length) return "";
    return html`
      <lc-card padding="sm" gap="sm">
        <div class="text-[11px] font-semibold uppercase tracking-wider text-muted">Follower counts</div>
        <div class="flex flex-col gap-1.5">
          ${profiles.map((profile) => {
            const count = latestFollowerCount(profile);
            const snaps = profile.followerSnapshots || [];
            return html`
              <div class="flex items-center gap-2">
                <lc-icon name=${platformIcon(profile.platform)} size="13" class="text-primary flex-shrink-0"></lc-icon>
                <span class="text-xs truncate flex-1">${profile.displayName || profile.handle}</span>
                ${snaps.length > 1
                  ? html`<lc-sparkline .data=${snaps.map((/** @type {{ count: number }} */ s) => Number(s.count) || 0)} width="60" height="16"></lc-sparkline>`
                  : ""}
                <span class="text-xs text-muted w-16 text-right">${count ? compactNumber(count) : "-"}</span>
                <input type="number" min="0"
                  class="bg-surface-darker border border-dim rounded px-1 py-0.5 text-xs text-default w-[88px] text-right"
                  placeholder="new count"
                  .value=${this.followerDrafts[profile.id] ?? ""}
                  @input=${(e) => this.followerDrafts = { ...this.followerDrafts, [profile.id]: e.target.value }}
                  @keydown=${(/** @type {KeyboardEvent} */ e) => { if (e.key === "Enter") this._logFollowers(profile); }} />
                <lc-button size="xs" variant="ghost" @click=${() => this._logFollowers(profile)}>Log</lc-button>
              </div>
            `;
          })}
        </div>
      </lc-card>
    `;
  },

  render() {
    const rows = this._logRows();
    const anyEdits = rows.some((p) => this._draftHasEdits(p.id));
    return html`
      <div class="block w-full h-full overflow-y-auto bg-surface">
        <div class="max-w-[1100px] mx-auto px-8 pt-6 pb-16 flex flex-col gap-4">
          <header class="flex items-start justify-between gap-4 flex-wrap">
            <div class="flex flex-col gap-0.5">
              <h1 class="m-0 text-2xl font-semibold text-default tracking-tight">Log metrics</h1>
              <p class="m-0 text-[13px] text-muted">Snapshot follower counts and post performance: the data behind the dashboard.</p>
            </div>
            <div class="flex items-center gap-2">
              ${this.insightsPulledAt ? html`<span class="text-[11px] text-muted">Last pulled ${timeAgo(this.insightsPulledAt)}</span>` : ""}
              ${social.hasConnectedProfiles() ? html`
                <lc-button size="sm" variant="ghost" ?disabled=${this.pulling} @click=${() => this._pullInstagram()}>
                  <lc-icon name="instagram" size="13"></lc-icon> ${this.pulling ? "Pulling…" : "Pull from Instagram"}
                </lc-button>
              ` : ""}
              ${this.canFetchStats ? html`
                <lc-button size="sm" variant="ghost" ?disabled=${!!this.fetchingId} @click=${() => this._fetchAllDue()}>
                  <lc-icon name="download" size="13"></lc-icon> Fetch due
                </lc-button>
              ` : ""}
              <lc-button size="sm" variant="primary" ?disabled=${!anyEdits || this.savingAll} @click=${() => this._logAll()}>
                ${this.savingAll ? "Saving…" : "Save all"}
              </lc-button>
            </div>
          </header>

          ${this._renderProfilesSection()}
          ${this.statsError ? html`<div class="text-[11px] text-warning leading-snug">${this.statsError}</div>` : ""}

          ${rows.length === 0 ? html`
            <lc-empty-state icon="send" description="Nothing posted yet. Mark a post as posted to log metrics."></lc-empty-state>
          ` : html`
            <div class="overflow-x-auto">
              <table class="w-full text-xs" style="min-width:760px;">
                <thead>
                  <tr class="text-[10px] text-muted text-left">
                    <th class="font-medium py-1 pr-2">Post</th>
                    <th class="font-medium pr-2">Posted</th>
                    <th class="font-medium pr-2">Trend</th>
                    ${FIELDS.map(([, label]) => html`<th class="font-medium text-right pr-1">${label}</th>`)}
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  ${rows.map((post) => {
                    const due = metricsDue(post);
                    const last = /** @type {Partial<PostMetricsSnapshot>} */ (latestSnapshot(post) || {});
                    const draft = /** @type {any} */ (this.drafts)[post.id] || {};
                    const snaps = /** @type {any[]} */ (post.metrics || []);
                    return html`
                      <tr class="border-t border-dim align-middle">
                        <td class="py-1.5 pr-2 max-w-[220px]">
                          <div class="flex items-center gap-1.5">
                            ${due ? html`<span class="w-1.5 h-1.5 rounded-full bg-warning flex-shrink-0" title="Snapshot due (${due})"></span>` : ""}
                            <a class="truncate text-default hover:text-primary cursor-pointer" @click=${() => this._openPost(post)}>
                              ${post.title || "Untitled"}
                            </a>
                            ${due ? html`<lc-tag size="sm" variant="warning">${due}</lc-tag>` : ""}
                          </div>
                        </td>
                        <td class="pr-2 text-muted whitespace-nowrap">${relativeTime(post.postedAt)}</td>
                        <td class="pr-2">
                          ${snaps.length > 1
                            ? html`<lc-sparkline .data=${snaps.map((s) => Number(s.views) || 0)} width="60" height="18"></lc-sparkline>`
                            : html`<span class="text-[10px] text-muted">${snaps.length ? compactNumber(last.views) : "-"}</span>`}
                        </td>
                        ${FIELDS.map(([key]) => html`
                          <td class="text-right pr-1">
                            <input type="number" min="0"
                              class="bg-surface-darker border border-dim rounded px-1 py-0.5 text-xs text-default w-[64px] text-right"
                              placeholder=${String(last[key] ?? 0)}
                              .value=${draft[key] ?? ""}
                              @input=${(e) => this._setDraft(post.id, key, e.target.value)} />
                          </td>
                        `)}
                        <td class="pl-1 whitespace-nowrap">
                          ${onInstagram(post) ? html`
                            <lc-tag size="sm" variant="info" class="align-middle mr-1" title="Pulled from Instagram">auto</lc-tag>
                          ` : this.canFetchStats && this._postUrl(post) ? html`
                            <button class="text-muted hover:text-primary align-middle mr-1 bg-transparent border-none cursor-pointer" title="Fetch views/likes/comments"
                              ?disabled=${!!this.fetchingId}
                              @click=${() => { this.statsError = ""; this._fetchRow(post); }}>
                              <lc-icon name=${this.fetchingId === post.id ? "loader" : "download"} size="13"></lc-icon>
                            </button>
                          ` : ""}
                          <lc-button size="xs" variant="ghost" ?disabled=${!this._draftHasEdits(post.id)}
                            @click=${() => this._logRow(post)}>Log</lc-button>
                        </td>
                      </tr>
                    `;
                  })}
                </tbody>
              </table>
            </div>
          `}
        </div>
      </div>
    `;
  },
});
