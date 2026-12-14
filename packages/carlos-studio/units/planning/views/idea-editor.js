import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import T from "@lightstart/light/types";
import { dialogs } from "../../../host/index.js";
import { open } from "../../../uri.js";
import planning from "../controllers/planning.js";
import social from "../../../social/controllers/social.js";
import studio from "../../../controllers/studio.js";

/** @import { Prop } from "../../../types.ts" */
/** @import { Idea } from "../types.ts" */
/** @import { FormField } from "@lightstart/components/types.ts" */

const SAVE_DELAY_MS = 400;

const FORMATS = [
  { value: "", label: "Not decided" },
  { value: "reel", label: "Reel" },
  { value: "carousel", label: "Carousel" },
  { value: "image", label: "Image" },
  { value: "story", label: "Story" },
];

const STAGES = [
  { value: "captured", label: "Captured" },
  { value: "scripted", label: "Scripted" },
  { value: "filming", label: "Filming" },
  { value: "studio", label: "In the studio" },
  { value: "done", label: "Done" },
];

/**
 * One idea as a form: title, hook, topic, account, format, stage, the shot
 * list and the script. Each edit saves through `planning.saveIdea`; the
 * buttons script it, start its studio project or delete it.
 */
export default defineComponent({
  tag: "planning-idea-editor",
  style: true,
  props: {
    id: "",
    idea: /** @type {Prop<Idea | null>} */ (T.object({ attribute: false, defaultValue: null })),
    niches: /** @type {Prop<string[]>} */ (T.array({ attribute: false, defaultValue: [] })),
    missing: false,
    busy: false,
    _current: /** @type {Prop<Idea | null>} */ (T.object({ reactive: false, defaultValue: null })),
    _dirty: T.boolean({ reactive: false, defaultValue: false }),
    _timer: T.number({ reactive: false, defaultValue: 0 }),
  },

  connected() {
    this.$own(social.$state.subscribe("profiles", () => this.$requestUpdate()));
    this.$own(() => void this.flush());
    return Promise.all([this._load(), studio.getPositioning().then((p) => { this.niches = p?.niches ?? []; }).catch(() => {})]);
  },

  /** @param {{ changedProps: Map<string, unknown> }} args */
  willUpdate({ changedProps }) {
    if (changedProps.has("id") && this.id !== this.idea?.id) return this._load();
  },

  async _load() {
    await this.flush();
    const idea = this.id ? await planning.getIdea(this.id) : null;
    this._current = idea;
    this.idea = idea;
    this.missing = !idea;
  },

  /** @returns {FormField[]} */
  _fields() {
    const idea = this.idea;
    const topics = [...new Set([...this.niches, idea?.topic || ""].filter(Boolean))];
    const profiles = social.profiles;
    return [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "hook", label: "Hook", type: "text", placeholder: "The first line they hear" },
      { name: "topic", label: "Topic", type: "select", options: [{ value: "", label: "No topic" }, ...topics.map((topic) => ({ value: topic, label: topic }))] },
      { name: "accountId", label: "Account", type: "select", options: [{ value: "", label: "Any account" }, ...profiles.map((p) => ({ value: p.id, label: `@${String(p.handle || p.displayName || "").replace(/^@+/, "")}` }))] },
      { name: "format", label: "Format", type: "select", options: FORMATS },
      { name: "stage", label: "Stage", type: "select", options: STAGES },
      {
        name: "shotList",
        label: "Shot list",
        type: "array",
        addLabel: "Add a shot",
        emptyLabel: "No shots listed yet.",
        itemFields: [
          { name: "text", label: "Shot", type: "text" },
          { name: "done", label: "Done", type: "checkbox" },
        ],
      },
      { name: "body", label: "Script", type: "textarea", rows: 10, placeholder: "What you say, beat by beat" },
    ];
  },

  /** @param {string} name @param {unknown} value */
  edit(name, value) {
    if (!this._current) return;
    this._current = { ...this._current, [name]: value };
    this._dirty = true;
    clearTimeout(this._timer);
    this._timer = window.setTimeout(() => this.flush(), SAVE_DELAY_MS);
  },

  async flush() {
    clearTimeout(this._timer);
    const current = this._current;
    if (!current || !this._dirty) return current;
    this._dirty = false;
    return planning.saveIdea(current);
  },

  /** @param {(id: string) => Promise<Idea>} run */
  async _run(run) {
    const idea = this.idea;
    if (!idea || this.busy) return null;
    this.busy = true;
    try {
      await this.flush();
      const next = await run(idea.id);
      this._current = next;
      this.idea = next;
      return next;
    } finally {
      this.busy = false;
    }
  },

  _script() {
    return this._run((id) => planning.scriptIdea(id));
  },

  async _startProject() {
    const next = await this._run((id) => planning.startProject(id));
    if (next?.projectSlug) await open(`studio://project/${next.projectSlug}`);
  },

  async _delete() {
    const idea = this._current;
    if (!idea) return;
    if (!(await dialogs.confirm(`Delete "${idea.title}"?`, { confirmLabel: "Delete" }))) return;
    clearTimeout(this._timer);
    this._dirty = false;
    await planning.deleteIdea(idea.id);
    this._current = null;
    this.idea = null;
    await open("planning://ideas");
  },

  render() {
    const idea = this.idea;
    if (!idea)
      return html`
        <div class="idea-editor-page">
          ${this.missing ? html`<lc-empty-state icon="lightbulb" title="This idea is gone" description="It was deleted or never saved.">
            <lc-button size="sm" @click=${() => open("planning://ideas")}>Back to ideas</lc-button>
          </lc-empty-state>` : ""}
        </div>
      `;
    return html`
      <div class="idea-editor-page">
        <div class="idea-editor-actions">
          <lc-button size="sm" ghost icon="arrow-left" @click=${() => open("planning://ideas")}>Ideas</lc-button>
          <span class="idea-editor-spacer"></span>
          <lc-button size="sm" icon="file-text" data-script ?disabled=${this.busy} @click=${() => this._script()}>Script it</lc-button>
          ${idea.projectSlug
            ? html`<lc-button size="sm" primary icon="clapperboard" @click=${() => open(`studio://project/${idea.projectSlug}`)}>Open in Projects</lc-button>`
            : html`<lc-button size="sm" primary icon="clapperboard" data-start ?disabled=${this.busy} @click=${() => this._startProject()}>Start a project</lc-button>`}
          <lc-button size="sm" ghost icon="trash-2" data-delete ?disabled=${this.busy} @click=${() => this._delete()}>Delete</lc-button>
        </div>
        <lc-card class="idea-editor-card">
          <lc-form class="idea-editor-form" layout="stacked" .fields=${this._fields()} .data=${idea}
            @field-change=${(/** @type {CustomEvent<{ name: string, value: unknown }>} */ e) => this.edit(e.detail.name, e.detail.value)}></lc-form>
        </lc-card>
      </div>
    `;
  },
});
