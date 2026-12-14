/**
 * The Results page: the period's four headline stats against the period
 * before, the follower count month by month, what works against the
 * account's average, and the period's posts ranked by reach. The period is
 * the header's `insights-period-control`; the numbers come from
 * `insights.results()` over the social scope.
 */
import insights from "../controllers/insights.js";
import { open } from "../../../uri.js";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import { assetUrls } from "../../../host/assets.js";
import { compactNumber, contentKind, formatER } from "../../../lib/social-metrics.js";
import { formatRatio } from "../lib/results.js";

/** @import { TemplateResult } from "@lightstart/light/html" */
/** @import { Prop, ResultsSummary } from "../types.ts" */
/** @import { AccountInsightsDay, Post, SocialProfile } from "../../../social/types.ts" */
/** @import { TableColumn, TableRow } from "@lightstart/components/types.ts" */

const TOP_POSTS = 5;
const IMAGE_RE = /\.(png|jpe?g|webp|gif|avif)$/i;
const KIND_LABEL = /** @type {Record<string, string>} */ ({ video: "Reel", carousel: "Carousel", image: "Image" });

/** @param {number} n */
const whole = (n) => Math.round(n).toLocaleString("en-US");

/** @param {Post} post */
const thumbUriOf = (post) => post.coverUri || post.assets.find((uri) => IMAGE_RE.test(uri)) || "";

/** @param {string | null} iso */
const shortDate = (iso) => {
  const at = new Date(iso || "");
  if (Number.isNaN(at.getTime())) return "";
  const day = at.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  const time = at.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  return `${day} ${time}`;
};

/** @param {SocialProfile} profile */
const handleOf = (profile) => String(profile.handle || profile.displayName || "").replace(/^@+/, "");

export default defineComponent({
  tag: "insights-results-view",
  style: true,
  props: {
    uri: "",
    scope: T.string({ defaultValue: "all", sync: "social" }),
    posts: /** @type {Prop<Post[]>} */ (T.array({ defaultValue: [], sync: "insights" })),
    profiles: /** @type {Prop<SocialProfile[]>} */ (T.array({ defaultValue: [], sync: "insights" })),
    accountDays: /** @type {Prop<Record<string, Record<string, AccountInsightsDay>>>} */ (T.object({ defaultValue: {}, sync: "insights" })),
    period: T.string({ defaultValue: "30", sync: "insights" }),
    _all: false,
    _thumbs: /** @type {Prop<Record<string, string>>} */ (T.object({ defaultValue: {} })),
  },

  connected() {
    return this._loadThumbs();
  },

  /** @param {{ changedProps: Map<string, unknown> }} args */
  updated({ changedProps }) {
    if (changedProps.has("posts")) return this._loadThumbs();
  },

  async _loadThumbs() {
    const missing = this.posts.filter((post) => !(post.id in this._thumbs) && (thumbUriOf(post) || post.remoteMedia?.thumbnailUrl));
    if (!missing.length) return;
    const urls = await assetUrls(missing.map(thumbUriOf).filter(Boolean));
    const next = { ...this._thumbs };
    for (const post of missing) next[post.id] = urls[thumbUriOf(post)] || post.remoteMedia?.thumbnailUrl || "";
    this._thumbs = next;
  },

  /** @param {ResultsSummary["stats"]} stats */
  _renderStats(stats) {
    const days = stats.days;
    /** @param {{ delta: string } | null} change */
    const desc = (change) => (change ? `vs previous ${days} days` : `last ${days} days`);
    /**
     * @param {string} id
     * @param {string} title
     * @param {string} value
     * @param {{ delta: string, trend: string } | null} change
     * @param {number[]} series
     * @param {TemplateResult | string} [note]
     */
    const card = (id, title, value, change, series, note = "") => html`
      <lc-card class="rv-stat" padding="md" gap="sm" data-stat=${id}>
        <lc-stat title=${title} value=${value} delta=${change?.delta ?? ""} trend=${change?.trend ?? "flat"} desc=${desc(change)}></lc-stat>
        <lc-sparkline class="rv-spark" .data=${series} width="220" height="36" show-area></lc-sparkline>
        ${note}
      </lc-card>
    `;
    return html`
      <lc-grid class="rv-stats" min-column-width="200px" gap="md">
        ${card("followers", "Followers", stats.followers.known ? whole(stats.followers.value) : "0", stats.followers.known ? stats.followers.change : null, stats.followers.series,
          stats.followers.known ? "" : html`<span class="rv-muted">No follower counts yet.</span>`)}
        ${card("reach", "Reach", whole(stats.reach.value), stats.reach.change, stats.reach.series,
          html`<span class="rv-muted">${compactNumber(stats.reach.views)} views</span>`)}
        ${card("engagement", "Engagement", formatER(stats.engagement.value), stats.engagement.change, stats.engagement.series)}
        ${card("saves", "Saves", whole(stats.saves.value), stats.saves.change, stats.saves.series)}
      </lc-grid>
    `;
  },

  /** @param {{ label: string, value: number }[]} months */
  _renderFollowers(months) {
    const last = months.at(-1)?.value ?? 0;
    const previous = months.at(-2)?.value ?? last;
    const gained = last - previous;
    const callout = `${gained > 0 ? "+" : gained < 0 ? "-" : ""}${Math.abs(gained).toLocaleString("en-US")} followers`;
    return html`
      <lc-card class="rv-followers" icon="users" heading="Followers" padding="md">
        <span slot="actions" class="rv-muted">${months.length} months</span>
        ${months.length
          ? html`<lc-bar-chart .data=${months} height="180" show-axis .currentIndex=${months.length - 1} callout=${callout}></lc-bar-chart>`
          : html`<lc-empty-state size="sm" icon="users" description="Pull insights or connect an account to track followers."></lc-empty-state>`}
      </lc-card>
    `;
  },

  /** @param {{ label: string, ratio: number, n: number }[]} works */
  _renderWorks(works) {
    const top = Math.max(...works.map((row) => row.ratio), 1);
    return html`
      <lc-card class="rv-works" icon="sparkles" heading="What works" padding="md">
        <span slot="actions" class="rv-muted">Views vs your average</span>
        ${works.length
          ? works.map((row) => html`
              <div class="rv-work" data-work=${row.label}>
                <span class="rv-work-label" title=${`${row.n} posts`}>${row.label}</span>
                <lc-progress-bar class="rv-work-bar" size="sm" .value=${row.ratio} .max=${top} variant=${row.ratio >= 1 ? "success" : "default"}></lc-progress-bar>
                <span class="rv-work-value" ?data-up=${row.ratio >= 1}>${formatRatio(row.ratio)}</span>
              </div>
            `)
          : html`<lc-empty-state size="sm" icon="sparkles" description="Posts with numbers show what works here."></lc-empty-state>`}
      </lc-card>
    `;
  },

  /** @param {ResultsSummary["posts"]} ranked */
  _renderPosts(ranked) {
    const mixed = this.scope === "all" && this.profiles.length > 1;
    const shown = this._all ? ranked : ranked.slice(0, TOP_POSTS);
    const byId = new Map(shown.map((entry) => [entry.post.id, entry.post]));
    /** @param {Post} post */
    const account = (post) => {
      const profile = this.profiles.find((entry) => post.profileIds.includes(entry.id));
      return mixed && profile ? html`<lc-badge soft dot size="xs">@${handleOf(profile)}</lc-badge>` : "";
    };
    /** @type {TableColumn[]} */
    const columns = [
      {
        name: "Post",
        render: (_value, row) => {
          const post = byId.get(String(row.id));
          if (!post) return "";
          const thumb = this._thumbs[post.id];
          return html`
            <span class="rv-post">
              <span class="rv-thumb">${thumb ? html`<img src=${thumb} alt="" />` : html`<lc-icon name="image" size="14"></lc-icon>`}</span>
              <span class="rv-post-text">
                <span class="rv-post-title">${post.title || "Untitled"}</span>
                <span class="rv-post-meta">${account(post)} ${KIND_LABEL[contentKind(post)] || "Post"}, ${shortDate(post.postedAt)}</span>
              </span>
            </span>
          `;
        },
      },
      { name: "Reach", align: "right" },
      { name: "Views", align: "right" },
      { name: "Likes", align: "right" },
      { name: "Saves", align: "right" },
      {
        name: "vs avg",
        align: "right",
        render: (value, row) => html`<span class="rv-ratio" ?data-up=${Boolean(row.up)}>${value}</span>`,
      },
    ];
    /** @type {TableRow[]} */
    const rows = shown.map((entry) => ({
      id: entry.post.id,
      Reach: whole(entry.reach),
      Views: whole(entry.views),
      Likes: whole(entry.likes),
      Saves: whole(entry.saves),
      "vs avg": formatRatio(entry.vsAvg),
      up: entry.vsAvg >= 1,
    }));
    return html`
      <lc-card class="rv-posts" icon="send" heading="Posts" padding="none">
        ${ranked.length > TOP_POSTS
          ? html`<lc-button slot="actions" size="xs" ghost data-all @click=${() => { this._all = !this._all; }}>
              ${this._all ? `Top ${TOP_POSTS}` : `All ${ranked.length} posts`}
            </lc-button>`
          : ""}
        ${ranked.length
          ? html`<lc-table .columns=${columns} .rows=${rows}
              .selectRow=${(/** @type {TableRow} */ row) => open(`social://post/${String(row.id)}`)}></lc-table>`
          : html`<lc-empty-state size="sm" icon="send" description="No measured posts in this period."></lc-empty-state>`}
      </lc-card>
    `;
  },

  render() {
    const results = insights.results();
    return html`
      <div class="rv-inner">
        ${this._renderStats(results.stats)}
        <div class="rv-row">
          ${this._renderFollowers(results.months)}
          ${this._renderWorks(results.works)}
        </div>
        ${this._renderPosts(results.posts)}
      </div>
    `;
  },
});
