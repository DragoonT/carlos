/**
 * The Experiments page: the scope's experiments in three columns. Running
 * shows the week each one is in; Verdict holds the ones whose every variant
 * has two measured posts and no decision, with Keep, Kill and Scale; and
 * Concluded shows each decision. A card's variant boxes compare each
 * variant's views with the account's average. New experiment is the header
 * action; a card opens the experiment for editing.
 */
import { dialogs } from "../../host/index.js";
import studio from "../../controllers/studio.js";
import { run } from "../../commands.js";
import social from "../controllers/social.js";
import { open } from "../../uri.js";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import { compactNumber, experimentSummary, latestSnapshot } from "../../lib/social-metrics.js";
import { whenStudioReady } from "../../ready.js";

/** @import { Prop, Post, SocialExperiment, SocialProfile } from "../types.ts" */

const WEEK_MS = 7 * 86_400_000;
const MIN_MEASURED = 2;

const COLUMNS = /** @type {const} */ ([
  { id: "running", heading: "Running", empty: "No experiment is running." },
  { id: "verdict", heading: "Verdict", empty: "Nothing waits on a verdict." },
  { id: "concluded", heading: "Concluded", empty: "No decisions yet." },
]);

const DECIDED = /** @type {Record<string, { label: string, variant: string }>} */ ({
  keep: { label: "Kept", variant: "success" },
  kill: { label: "Killed", variant: "danger" },
  scale: { label: "Scaled", variant: "info" },
});

/** @param {Post} post */
const viewsOf = (post) => Number(latestSnapshot(post)?.views) || 0;

/** @param {number[]} values */
const mean = (values) => (values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0);

/**
 * @param {SocialExperiment} experiment
 * @param {Post[]} posts
 * @param {number} average
 */
const variantsOf = (experiment, posts, average) =>
  experimentSummary(experiment, posts).variants.map((variant) => {
    const measured = variant.posts.filter((post) => latestSnapshot(post));
    const avg = mean(measured.map(viewsOf));
    return { label: variant.label, n: variant.n, measured, ratio: measured.length && average ? avg / average : null };
  });

/**
 * @param {SocialExperiment} experiment
 * @param {ReturnType<typeof variantsOf>} variants
 * @returns {"running" | "verdict" | "concluded"}
 */
const columnOf = (experiment, variants) => {
  if (experiment.decision) return "concluded";
  if (experiment.status === "concluded") return "verdict";
  return variants.length >= 2 && variants.every((variant) => variant.measured.length >= MIN_MEASURED) ? "verdict" : "running";
};

/** @param {SocialExperiment} experiment @param {number} now */
const weekLabel = (experiment, now) => {
  const started = Date.parse(experiment.createdAt || "");
  const weeks = experiment.durationWeeks;
  const week = Number.isFinite(started) ? Math.floor(Math.max(0, now - started) / WEEK_MS) + 1 : 1;
  return `Week ${Math.min(week, weeks)} of ${weeks}`;
};

/** @param {number | null} ratio */
const ratioText = (ratio) => (ratio == null ? "–" : `${(Math.round(ratio * 10) / 10).toFixed(1)}x`);

/** @param {SocialProfile} profile */
const handleOf = (profile) => `@${String(profile.handle || profile.displayName || "").replace(/^@+/, "")}`;

/** @param {unknown} error */
const messageOf = (error) => (error instanceof Error ? error.message : String(error));

export default defineComponent({
  tag: "social-experiments-view",
  style: true,
  props: {
    uri: "",
    scope: T.string({ defaultValue: "all", sync: "social" }),
    experiments: /** @type {Prop<SocialExperiment[]>} */ (T.array({ defaultValue: [], sync: "social" })),
    posts: /** @type {Prop<Post[]>} */ (T.array({ defaultValue: [], sync: "social" })),
    profiles: /** @type {Prop<SocialProfile[]>} */ (T.array({ defaultValue: [], sync: "social" })),
    _busy: "",
  },

  async connected() {
    if (!(await whenStudioReady()).ready) return;
    return social.refresh();
  },

  /** @param {SocialExperiment} experiment */
  _open(experiment) {
    open(`social://experiment/${experiment.id}`);
  },

  /**
   * @param {SocialExperiment} experiment
   * @param {"keep" | "kill" | "scale"} verdict
   * @param {ReturnType<typeof variantsOf>} variants
   */
  async _decide(experiment, verdict, variants) {
    if (this._busy) return;
    this._busy = experiment.id;
    try {
      const current = (await social.getExperiment(experiment.id)) ?? experiment;
      await social.saveExperiment({ ...current, status: "concluded", decision: { verdict, notes: current.decision?.notes || "", at: new Date().toISOString() } });
      if (verdict !== "scale") return;
      const winner = [...variants].filter((variant) => variant.ratio != null).sort((a, b) => (b.ratio ?? 0) - (a.ratio ?? 0))[0];
      const best = winner?.measured.filter((post) => String(post.hook || "").trim()).sort((a, b) => viewsOf(b) - viewsOf(a))[0];
      if (!best) {
        dialogs.message("Scaled. The winning variant has no post with a hook to save.", { kind: "info" });
        return;
      }
      await studio.saveHookToLibrary(best, { views: compactNumber(viewsOf(best)) });
    } catch (error) {
      dialogs.message(messageOf(error), { kind: "error" });
    } finally {
      this._busy = "";
    }
  },

  /** @param {Post[]} linked */
  _accountLine(linked) {
    const ids = new Set(linked.flatMap((post) => post.profileIds));
    const profiles = this.profiles.filter((profile) => ids.has(profile.id));
    if (!profiles.length) return "No posts yet";
    if (profiles.length === 2 && this.profiles.length === 2) return "both accounts";
    return profiles.map(handleOf).join(", ");
  },

  /**
   * @param {SocialExperiment} experiment
   * @param {"running" | "verdict" | "concluded"} column
   * @param {ReturnType<typeof variantsOf>} variants
   * @param {Post[]} linked
   */
  _renderCard(experiment, column, variants, linked) {
    const decided = experiment.decision ? DECIDED[experiment.decision.verdict] : null;
    const tag = decided ?? (column === "verdict" ? { label: "Decide", variant: "warning" } : { label: weekLabel(experiment, Date.now()), variant: "default" });
    const top = Math.max(...variants.map((variant) => variant.ratio ?? 0));
    const meta = experiment.hypothesis || experiment.variable;
    const note = experiment.decision?.notes || experiment.conclusion;
    const busy = this._busy === experiment.id;
    return html`
      <lc-card class="ev-card" padding="md" gap="sm" hover data-experiment=${experiment.id} ?data-decide=${column === "verdict"}
        @click=${() => this._open(experiment)}>
        <span class="ev-tag"><lc-badge soft size="sm" variant=${tag.variant}>${tag.label}</lc-badge></span>
        <span class="ev-title">${experiment.title}</span>
        ${meta ? html`<span class="ev-meta">${meta}</span>` : ""}
        <div class="ev-variants">
          ${variants.map((variant) => html`
            <div class="ev-variant" ?data-best=${variant.ratio != null && variant.ratio === top && top > 0}>
              <span class="ev-variant-label">${variant.label}</span>
              <span class="ev-variant-ratio">${ratioText(variant.ratio)}</span>
              <span class="ev-variant-n">${variant.n} post${variant.n === 1 ? "" : "s"}</span>
            </div>
          `)}
        </div>
        ${column === "concluded" && note ? html`<span class="ev-note">${note}</span>` : ""}
        <span class="ev-account">${this._accountLine(linked)}</span>
        ${column === "verdict"
          ? html`
            <div class="ev-decide" @click=${(/** @type {Event} */ e) => e.stopPropagation()}>
              <lc-button size="sm" data-verdict="keep" ?disabled=${busy} @click=${() => this._decide(experiment, "keep", variants)}>Keep</lc-button>
              <lc-button size="sm" data-verdict="kill" ?disabled=${busy} @click=${() => this._decide(experiment, "kill", variants)}>Kill</lc-button>
              <lc-button size="sm" primary data-verdict="scale" ?disabled=${busy} @click=${() => this._decide(experiment, "scale", variants)}>Scale</lc-button>
            </div>
          `
          : ""}
      </lc-card>
    `;
  },

  render() {
    /** @type {Post[]} */
    const posts = social.scopedPosts();
    /** @type {SocialExperiment[]} */
    const experiments = social.scopedExperiments();
    /** @type {number} */
    const average = social.kpis(posts).avgViews;
    const cards = experiments.map((experiment) => {
      const variants = variantsOf(experiment, posts, average);
      return { experiment, variants, column: columnOf(experiment, variants), linked: posts.filter((post) => post.experimentId === experiment.id) };
    });
    if (!experiments.length)
      return html`
        <div class="ev-inner">
          <lc-empty-state icon="flask-conical" title="No experiments yet"
            description=${'Test one thing at a time, like "question hooks beat statement hooks".'}>
            <lc-button size="sm" primary @click=${() => run("social.newExperiment")}>New experiment</lc-button>
          </lc-empty-state>
        </div>
      `;
    return html`
      <div class="ev-inner">
        <div class="ev-columns">
          ${COLUMNS.map(({ id, heading, empty }) => {
            const own = cards.filter((card) => card.column === id);
            return html`
              <lc-card class="ev-column" heading=${heading} padding="sm" gap="sm" data-column=${id}>
                <lc-badge slot="actions" soft size="sm">${own.length}</lc-badge>
                ${own.length
                  ? own.map((card) => this._renderCard(card.experiment, card.column, card.variants, card.linked))
                  : html`<span class="ev-empty">${empty}</span>`}
                ${id === "verdict" && own.length
                  ? html`<lc-alert variant="info">Scale keeps the winner and writes the hook of its best post into the hooks library.</lc-alert>`
                  : ""}
              </lc-card>
            `;
          })}
        </div>
      </div>
    `;
  },
});
