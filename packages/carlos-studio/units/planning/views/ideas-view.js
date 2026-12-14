import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import T from "@lightstart/light/types";
import { onRevision, positioningRevision } from "../../../signals.js";
import { pickColorFromName } from "../../../lib/color-hash.js";
import { dateKeyInTz } from "../../../lib/tz.js";
import { open } from "../../../uri.js";
import planning from "../controllers/planning.js";
import social from "../../../social/controllers/social.js";
import studio from "../../../controllers/studio.js";

/** @import { Prop } from "../../../types.ts" */
/** @import { Idea, IdeaStage, HookStat } from "../types.ts" */
/** @import { KanbanColumn } from "@lightstart/components/types.ts" */

/** @type {KanbanColumn[]} */
const COLUMNS = [
  { name: "captured", label: "Captured", icon: "lightbulb" },
  { name: "scripted", label: "Scripted", icon: "file-text" },
  { name: "filming", label: "Filming", icon: "video" },
  { name: "studio", label: "In the studio", icon: "clapperboard" },
];

const STAGES = /** @type {IdeaStage[]} */ (COLUMNS.map((column) => column.name));

const FORMAT_LABEL = /** @type {Record<string, string>} */ ({ reel: "Reel", carousel: "Carousel", image: "Image", story: "Story" });

/** @param {Idea} idea @param {string} today */
const tagOf = (idea, today) => {
  const post = idea.postId ? social.posts.find((entry) => entry.id === idea.postId) : null;
  if (post?.scheduledAt && dateKeyInTz(post.scheduledAt, studio.audienceTz()) === today) return { label: "Today", variant: "warning" };
  if (idea.seriesId) return { label: "Series", variant: "info" };
  if (idea.projectSlug) return { label: "Editing", variant: "primary" };
  if (idea.stage === "scripted") return { label: "Ready", variant: "success" };
  if (idea.score != null) return { label: `Hook ${Math.round(idea.score)}/10`, variant: "success" };
  return null;
};

/** @param {Idea} idea */
const actionOf = (idea) => {
  if (idea.projectSlug) return { label: "Open in Projects", uri: `studio://project/${idea.projectSlug}` };
  if (idea.stage === "captured") return { label: "Script it", uri: `planning://idea/${idea.id}` };
  return { label: "Continue", uri: `planning://idea/${idea.id}` };
};

/** @param {Idea} idea */
const metaOf = (idea) => {
  const shots = idea.shotList.length ? `shot list ${idea.shotList.filter((shot) => shot.done).length} of ${idea.shotList.length}` : "";
  return [FORMAT_LABEL[idea.format] || "", shots, idea.topic].filter(Boolean).join(", ");
};

/**
 * The Ideas page in its two modes, picked in the header. The board: a capture
 * bar, the topic chips from the positioning, the four stages as kanban
 * columns, and the hook library's best pattern to use again. The hooks mode
 * draws the library itself. Every write goes through `planning`.
 */
export default defineComponent({
  tag: "planning-ideas-view",
  style: true,
  props: {
    id: "",
    ideas: /** @type {Prop<Idea[]>} */ (T.array({ defaultValue: [], sync: "planning" })),
    ideasMode: T.string({ defaultValue: "board", sync: "planning" }),
    topic: "",
    draft: "",
    niches: /** @type {Prop<string[]>} */ (T.array({ attribute: false, defaultValue: [] })),
    covers: /** @type {Prop<Record<string, string>>} */ (T.object({ attribute: false, defaultValue: {} })),
    best: /** @type {Prop<HookStat | null>} */ (T.object({ attribute: false, defaultValue: null })),
    busy: false,
    _covering: /** @type {Prop<Set<string>>} */ (T.object({ reactive: false, defaultValue: null })),
  },

  connected() {
    this._covering = new Set();
    const refresh = () => this.$requestUpdate();
    this.$own([social.$state.subscribe("scope", refresh), social.$state.subscribe("profiles", refresh)]);
    this.$own(onRevision(positioningRevision, () => this._loadNiches()));
    this._loadCovers();
    return Promise.all([this._loadNiches(), this._loadBest()]);
  },

  /** @param {{ changedProps: Map<string, unknown> }} args */
  updated({ changedProps }) {
    if (changedProps.has("ideas")) return this._loadCovers();
  },

  focusCapture() {
    requestAnimationFrame(() => /** @type {HTMLInputElement | null} */ (this.querySelector("[data-capture] input"))?.focus());
  },

  async _loadNiches() {
    const positioning = await studio.getPositioning().catch(() => null);
    this.niches = positioning?.niches ?? [];
  },

  async _loadBest() {
    this.best = await planning.bestHook().catch(() => null);
  },

  async _loadCovers() {
    const wanted = this.ideas.filter((idea) => idea.projectSlug && !this._covering.has(idea.projectSlug));
    for (const idea of wanted) {
      this._covering.add(idea.projectSlug);
      const url = await studio.projectCover({ slug: idea.projectSlug, name: idea.title }).catch(() => null);
      if (url) this.covers = { ...this.covers, [idea.projectSlug]: url };
    }
  },

  _scope() {
    return social.scope;
  },

  _visible() {
    const scope = this._scope();
    const topic = this.topic.toLowerCase();
    return this.ideas.filter((idea) =>
      idea.stage !== "done"
      && (scope === "all" || !idea.accountId || idea.accountId === scope)
      && (!topic || idea.topic.toLowerCase() === topic));
  },

  async capture() {
    const title = this.draft.trim();
    if (!title || this.busy) return null;
    const scope = this._scope();
    this.busy = true;
    try {
      const saved = await planning.saveIdea(planning.newIdea({ title, topic: this.topic, source: "manual", accountId: scope === "all" ? "" : scope }));
      this.draft = "";
      return saved;
    } finally {
      this.busy = false;
    }
  },

  async _useHook() {
    const best = this.best;
    if (!best) return;
    const scope = this._scope();
    const saved = await planning.saveIdea(planning.newIdea({ title: best.hook, hook: best.hook, topic: this.topic, source: "hook", accountId: scope === "all" ? "" : scope }));
    await open(`planning://idea/${saved.id}`);
  },

  /** @param {string} id @param {string} column */
  async _move(id, column) {
    const idea = this.ideas.find((entry) => entry.id === id);
    if (!idea || idea.stage === column || !STAGES.includes(/** @type {IdeaStage} */ (column))) return;
    await planning.moveIdea(id, /** @type {IdeaStage} */ (column));
  },

  /** @param {string} topic */
  _pickTopic(topic) {
    this.topic = this.topic === topic ? "" : topic;
  },

  /** @param {string} accountId */
  _renderAccount(accountId) {
    const profile = accountId ? social.profiles.find((entry) => entry.id === accountId) : null;
    if (!profile) return "";
    return html`<span class="ideas-account"><span class="ideas-dot" style="background:${pickColorFromName(profile.id)}"></span>@${String(profile.handle || profile.displayName || "").replace(/^@+/, "")}</span>`;
  },

  /** @param {Idea} idea @param {string} today */
  _renderCard(idea, today) {
    const tag = tagOf(idea, today);
    const action = actionOf(idea);
    const cover = idea.projectSlug ? this.covers[idea.projectSlug] : "";
    const meta = metaOf(idea);
    const body = html`
      ${cover ? "" : tag ? html`<lc-badge soft size="sm" variant=${tag.variant} data-tag>${tag.label}</lc-badge>` : ""}
      <span class="ideas-card-title">${idea.title}</span>
      ${this._renderAccount(idea.accountId) || meta ? html`<span class="ideas-card-meta">${this._renderAccount(idea.accountId)}<span>${meta}</span></span>` : ""}
      <lc-button size="xs" ghost class="ideas-card-action" data-action
        @click=${(/** @type {Event} */ e) => { e.stopPropagation(); open(action.uri); }}>${action.label}</lc-button>
    `;
    return cover
      ? html`
        <lc-media-card class="ideas-card" aspect="16/9" src=${cover} data-idea=${idea.id} @click=${() => open(`planning://idea/${idea.id}`)}>
          ${tag ? html`<lc-badge slot="top" soft size="sm" variant=${tag.variant} data-tag>${tag.label}</lc-badge>` : ""}
          <div class="ideas-card-body">${body}</div>
        </lc-media-card>
      `
      : html`
        <lc-card class="ideas-card" hover padding="sm" data-idea=${idea.id} @click=${() => open(`planning://idea/${idea.id}`)}>
          <div class="ideas-card-body">${body}</div>
        </lc-card>
      `;
  },

  _renderCapture() {
    return html`
      <lc-card class="ideas-capture" padding="sm">
        <div class="ideas-capture-row">
          <lc-icon name="lightbulb" size="16"></lc-icon>
          <lc-input class="ideas-capture-input" data-capture size="sm" full-width
            placeholder=${this.topic ? `An idea about ${this.topic}` : "An idea, a hook, a place to film"}
            .value=${this.draft}
            @input=${(/** @type {CustomEvent<{ value: string }>} */ e) => { this.draft = e.detail.value; }}
            @keydown=${(/** @type {KeyboardEvent} */ e) => { if (e.key === "Enter") this.capture(); }}></lc-input>
          <lc-button size="sm" primary data-capture-add ?disabled=${this.busy || !this.draft.trim()} @click=${() => this.capture()}>Add</lc-button>
        </div>
      </lc-card>
    `;
  },

  _renderTopics() {
    if (!this.niches.length) return "";
    return html`
      <div class="ideas-topics">
        ${this.niches.map((niche) => html`
          <lc-tag clickable ?selected=${this.topic === niche} data-topic=${niche} @click=${() => this._pickTopic(niche)}>${niche}</lc-tag>
        `)}
      </div>
    `;
  },

  _renderHookNotice() {
    const best = this.best;
    if (!best) return "";
    const reach = best.reach;
    const detail = [`${best.posts} ${best.posts === 1 ? "post" : "posts"}`, reach ? `${reach}x average reach` : ""].filter(Boolean).join(", ");
    return html`
      <lc-alert variant="tip" title="Hook library." data-hook-notice>
        <span>"${best.hook}" is your best pattern: ${detail}.</span>
        <div class="ideas-notice-actions">
          <lc-button size="xs" data-use-hook @click=${() => this._useHook()}>Use it again</lc-button>
        </div>
      </lc-alert>
    `;
  },

  render() {
    if (this.ideasMode === "hooks") return html`<div class="ideas-page"><planning-hooks-view></planning-hooks-view></div>`;
    const today = dateKeyInTz(new Date().toISOString(), studio.audienceTz()) || "";
    return html`
      <div class="ideas-page">
        ${this._renderTopics()}
        ${this._renderCapture()}
        <lc-kanban class="ideas-board"
          .rows=${this._visible()}
          .columns=${COLUMNS}
          group-by-field="stage"
          .renderItem=${(/** @type {Idea} */ idea) => this._renderCard(idea, today)}
          .onMove=${(/** @type {string} */ id, /** @type {string} */ column) => this._move(id, column)}></lc-kanban>
        ${this._renderHookNotice()}
      </div>
    `;
  },
});
