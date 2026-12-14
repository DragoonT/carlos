import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import { goalProgress } from "../lib/progress.js";
import insights from "../controllers/insights.js";
import { compactNumber } from "../../../lib/social-metrics.js";

/** @import { Prop, Goal, Achievements, Theme, GrowthState, Progression } from "../types.ts" */
/** @import { Post, SocialProfile } from "../../../social/types.ts" */

const METRICS = [
  { id: "posts", label: "Posts published", unit: "posts" },
  { id: "followers", label: "Followers", unit: "followers" },
  { id: "views", label: "Views", unit: "views" },
  { id: "er", label: "Engagement rate", unit: "%" },
];

const PERIODS = [
  { id: "week", label: "per week" },
  { id: "month", label: "per month" },
  { id: "total", label: "total" },
];

const metricLabel = (/** @type {string} */ id) => METRICS.find((m) => m.id === id)?.label || id;
const periodLabel = (/** @type {string} */ id) => PERIODS.find((p) => p.id === id)?.label || id;

export default defineComponent({
  tag: "insights-goals-view",
  props: {
    uri: "",
    posts: /** @type {Prop<Post[]>} */ (T.array({ defaultValue: [], sync: "insights" })),
    profiles: /** @type {Prop<SocialProfile[]>} */ (T.array({ defaultValue: [], sync: "insights" })),
    goals: /** @type {Prop<Goal[]>} */ (T.array({ defaultValue: [], sync: "insights" })),
    achievements: /** @type {Prop<Achievements>} */ (T.object({ defaultValue: { unlocked: {} }, sync: "insights" })),
    theme: /** @type {Prop<Theme | null>} */ (T.object({ sync: "insights" })),
    growthState: /** @type {Prop<GrowthState | null>} */ (T.object({ sync: "insights" })),
    progression: /** @type {Prop<Progression | null>} */ (T.object({ sync: "insights" })),
    formOpen: false,
    formMetric: "posts",
    formTarget: "3",
    formPeriod: "week",
  },

  async _addGoal() {
    const target = Number(this.formTarget);
    if (!Number.isFinite(target) || target <= 0) return;
    await insights.addGoal({ metric: this.formMetric, target, period: this.formPeriod });
    this.formOpen = false;
  },

  /** @param {string} id */
  /** @param {string} id */
  async _removeGoal(id) {
    await insights.removeGoal(id);
  },

  _renderLevelHeader() {
    const prog = /** @type {any} */ (this.progression);
    if (!prog?.level) return "";
    return html`
      <lc-card padding="sm" gap="sm">
        <div class="flex items-center gap-3">
          <div class="flex items-center justify-center w-10 h-10 rounded-lg" style="background: color-mix(in srgb, var(--color-primary) 14%, transparent);">
            <lc-icon name=${prog.level.icon} size="20" class="text-primary"></lc-icon>
          </div>
          <div class="flex flex-col gap-0.5 flex-1 min-w-0">
            <div class="text-sm font-bold">${prog.level.name}</div>
            <div class="text-[11px] text-muted">
              ${prog.points} points${prog.next ? html` · ${prog.next.points - prog.points} to ${prog.next.name}` : " · top level reached"}
            </div>
          </div>
          ${prog.next ? html`
            <div class="w-40 max-md:hidden">
              <lc-progress-bar value=${Math.round(prog.pctToNext * 100)} max="100"></lc-progress-bar>
            </div>
          ` : ""}
        </div>
      </lc-card>
    `;
  },

  _renderStreak() {
    const streak = /** @type {any} */ (this.growthState)?.streak;
    if (!streak) return "";
    return html`
      <lc-card padding="sm" gap="sm">
        <div class="flex items-center gap-3">
          <lc-icon name="flame" size="20" class=${streak.current > 0 ? "text-warning" : "text-muted"}></lc-icon>
          <div class="flex flex-col gap-0.5 flex-1">
            <div class="text-sm font-bold">${streak.current} week${streak.current === 1 ? "" : "s"} streak</div>
            <div class="text-[11px] text-muted">
              best ${streak.best}w · ${streak.postedThisWeek ? "you posted this week" : "post this week to keep it alive"}
            </div>
          </div>
        </div>
      </lc-card>
    `;
  },

  _renderGoals() {
    const goals = /** @type {any[]} */ (this.goals);
    return html`
      <section class="flex flex-col gap-2">
        <div class="flex items-center justify-between">
          <h2 class="m-0 text-[11px] font-semibold uppercase tracking-wider text-muted">Goals</h2>
          <lc-button size="xs" variant="ghost" @click=${() => this.formOpen = !this.formOpen}>
            <lc-icon name="plus" size="12"></lc-icon> New goal
          </lc-button>
        </div>
        ${this.formOpen ? html`
          <lc-card padding="sm" gap="sm">
            <div class="flex items-center gap-2 flex-wrap">
              <select class="bg-surface-darker border border-dim rounded px-2 py-1 text-xs text-default"
                .value=${this.formMetric}
                @change=${(e) => this.formMetric = e.target.value}>
                ${METRICS.map((m) => html`<option value=${m.id} ?selected=${this.formMetric === m.id}>${m.label}</option>`)}
              </select>
              <input type="number" min="1" class="bg-surface-darker border border-dim rounded px-2 py-1 text-xs text-default w-24"
                .value=${this.formTarget}
                @input=${(e) => this.formTarget = e.target.value} />
              <select class="bg-surface-darker border border-dim rounded px-2 py-1 text-xs text-default"
                .value=${this.formPeriod}
                @change=${(e) => this.formPeriod = e.target.value}>
                ${PERIODS.map((p) => html`<option value=${p.id} ?selected=${this.formPeriod === p.id}>${p.label}</option>`)}
              </select>
              <lc-button size="xs" variant="primary" @click=${() => this._addGoal()}>Add</lc-button>
            </div>
          </lc-card>
        ` : ""}
        ${goals.length === 0 && !this.formOpen ? html`
          <lc-card padding="sm">
            <div class="text-xs text-muted">No goals yet. Set a posting cadence or a follower target.</div>
          </lc-card>
        ` : ""}
        ${goals.map((goal) => {
          const progress = goalProgress(goal, { posts: this.posts, profiles: this.profiles });
          const display = goal.metric === "er" ? `${progress.current.toFixed(1)}%` : compactNumber(progress.current);
          return html`
            <lc-card padding="sm" gap="sm">
              <div class="flex items-center gap-2">
                <span class="text-xs font-semibold flex-1">${metricLabel(goal.metric)} · ${compactNumber(goal.target)} ${periodLabel(goal.period)}</span>
                <span class="text-xs ${progress.pct >= 1 ? "text-success font-semibold" : "text-muted"}">${display} / ${compactNumber(goal.target)}</span>
                <button class="bg-transparent border-none cursor-pointer text-muted hover:text-danger p-0.5" title="Delete goal" @click=${() => this._removeGoal(goal.id)}>
                  <lc-icon name="x" size="12"></lc-icon>
                </button>
              </div>
              <lc-progress-bar value=${Math.round(progress.pct * 100)} max="100"></lc-progress-bar>
            </lc-card>
          `;
        })}
      </section>
    `;
  },

  _renderLadders() {
    const state = this.growthState;
    if (!state?.ladders) return "";
    return html`
      <section class="flex flex-col gap-2">
        <h2 class="m-0 text-[11px] font-semibold uppercase tracking-wider text-muted">Milestones</h2>
        <div class="grid grid-cols-2 gap-3 max-md:grid-cols-1">
          ${state.ladders.map((/** @type {GrowthState["ladders"][number]} */ ladder) => html`
            <lc-card padding="sm" gap="sm">
              <div class="flex items-center gap-2">
                <lc-icon name=${ladder.icon} size="13" class="text-primary"></lc-icon>
                <span class="text-xs font-semibold flex-1">${ladder.label}</span>
                <span class="text-xs text-muted">${compactNumber(ladder.current)}${ladder.next ? ` / next ${compactNumber(ladder.next)}` : " · complete"}</span>
              </div>
              <div class="flex items-center gap-1">
                ${ladder.rungs.map((/** @type {GrowthState["ladders"][number]["rungs"][number]} */ rung) => html`
                  <div class="flex-1 flex flex-col items-center gap-1" title=${`${ladder.label} ${rung.value.toLocaleString()}`}>
                    <div class="w-full h-1.5 rounded-full" style="background: ${rung.achieved ? "var(--color-primary)" : "var(--color-surface-light)"};"></div>
                    <span class="text-[9px] ${rung.achieved ? "text-primary font-semibold" : "text-muted"}">${compactNumber(rung.value)}</span>
                  </div>
                `)}
              </div>
            </lc-card>
          `)}
        </div>
      </section>
    `;
  },

  _renderAchievements() {
    const state = this.growthState;
    const unlocked = this.achievements.unlocked || {};
    if (!state?.ladders) return "";
    const all = state.ladders.flatMap((/** @type {GrowthState["ladders"][number]} */ ladder) =>
      ladder.rungs.map((/** @type {GrowthState["ladders"][number]["rungs"][number]} */ rung) => ({ ...rung, label: `${ladder.label} · ${compactNumber(rung.value)}`, icon: ladder.icon })));
    return html`
      <section class="flex flex-col gap-2">
        <h2 class="m-0 text-[11px] font-semibold uppercase tracking-wider text-muted">Achievements</h2>
        <div class="grid grid-cols-4 gap-2 max-md:grid-cols-2">
          ${all.map((badge) => {
            const date = unlocked[badge.id];
            return html`
              <div class="flex flex-col items-center gap-1 px-2 py-3 rounded border text-center ${date ? "" : "opacity-35"}"
                style="border-color: ${date ? "color-mix(in srgb, var(--color-primary) 40%, transparent)" : "var(--border-color)"}; background: var(--color-surface-darker);">
                <lc-icon name=${badge.icon} size="18" class=${date ? "text-primary" : "text-muted"}></lc-icon>
                <span class="text-[10px] font-semibold leading-tight">${badge.label}</span>
                <span class="text-[9px] text-muted">${date ? new Date(date).toLocaleDateString() : "locked"}</span>
              </div>
            `;
          })}
        </div>
      </section>
    `;
  },

  render() {
    return html`
      <div class="block w-full h-full overflow-y-auto bg-surface">
        <div class="max-w-[900px] mx-auto px-8 pt-6 pb-16 flex flex-col gap-4">
          <header class="flex flex-col gap-0.5">
            <h1 class="m-0 text-2xl font-semibold text-default tracking-tight">Goals</h1>
            <p class="m-0 text-[13px] text-muted">Targets, milestones and the streak that keeps you shipping.</p>
          </header>
          <div class="grid grid-cols-2 gap-3 max-md:grid-cols-1">
            ${this._renderLevelHeader()}
            ${this._renderStreak()}
          </div>
          ${this._renderGoals()}
          ${this._renderLadders()}
          ${this._renderAchievements()}
        </div>
      </div>
    `;
  },
});
