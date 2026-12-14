/**
 * The insights unit's data: posts, profiles, the accounts' insight days, the
 * weekly review notes, goals, achievements and the milestone and level state.
 * One owner loads it, so a content change runs the unlock detection and its
 * notification once rather than once per mounted view.
 */
import { defineController } from "@lightstart/light/controller";
import { dialogs, toolConfig } from "../../../host/index.js";
import { contentChanged, contentIndexChanged, onChange } from "../../../host/signals.js";
import { whenStudioReady } from "../../../ready.js";
import studio from "../../../controllers/studio.js";
import social from "../../../social/controllers/social.js";
import series from "../../series/controllers/series.js";
import { getProgressionTheme } from "../progression.js";
import { listGoals, readAchievements, saveAchievements, saveGoals, newGoal } from "../lib/store.js";
import { milestoneState, detectUnlocks, scoreAndLevel } from "../lib/progress.js";
import { loadReviews } from "../lib/reviews.js";
import { accountReach, deltaOf, followerTotalAt, monthlyFollowers, periodDays, periodStats, rankedPosts, whatWorks } from "../lib/results.js";
import { weekNumber, weekRange, writeSections } from "../lib/review-note.js";
import { createWeeklyReview, editReviewBody, reviewWeekOf } from "../templates/weekly-review/index.js";
import { readAccountInsights } from "../../../social/lib/insights-store.js";
import { weekOf, weekStats } from "../../../social/lib/week.js";
import { runningUnits } from "../lib/units.js";
import { open } from "../../../uri.js";

/** @import { Goal, Achievements, Theme, GrowthState, Progression, ReviewEntry, ReviewSections, ResultsSummary, WeekSummary } from "../types.ts" */
/** @import { AccountInsightsDay, Post, SocialProfile, SocialExperiment } from "../../../social/types.ts" */

const DAY_MS = 86_400_000;

/** @param {string} key @param {number} n */
const shiftDay = (key, n) => new Date(Date.parse(`${key}T00:00:00Z`) + n * DAY_MS).toISOString().slice(0, 10);

/** @param {SocialProfile[]} profiles */
const accountsLine = (profiles) => {
  if (profiles.length === 1) return `@${String(profiles[0].handle || profiles[0].displayName).replace(/^@+/, "")}`;
  if (profiles.length === 2) return "both accounts";
  return profiles.length ? "all accounts" : "no accounts yet";
};

/** @param {unknown} error */
const messageOf = (error) => (error instanceof Error ? error.message : String(error));

const progressionPreset = () => {
  const insights = /** @type {{ insights?: { preset?: unknown } }} */ (toolConfig("studio")).insights;
  return typeof insights?.preset === "string" ? insights.preset : "creator";
};

export const createInsights = defineController({
  name: "insights",

  props: {
    posts: /** @type {Post[]} */ ([]),
    profiles: /** @type {SocialProfile[]} */ ([]),
    experiments: /** @type {SocialExperiment[]} */ ([]),
    period: "30",
    accountDays: /** @type {Record<string, Record<string, AccountInsightsDay>>} */ ({}),
    reviews: /** @type {ReviewEntry[]} */ ([]),
    selectedWeek: "",
    goals: /** @type {Goal[]} */ ([]),
    achievements: /** @type {Achievements} */ ({ unlocked: {} }),
    theme: /** @type {Theme | null} */ (null),
    growthState: /** @type {GrowthState | null} */ (null),
    progression: /** @type {Progression | null} */ (null),
  },
  sync: { period: { to: "local", key: "insights_period" } },
  _inflight: /** @type {Promise<void> | null} */ (null),
  _restart: false,

  connected() {
    const refresh = () => this.refresh().catch(() => {});
    this.$own([
      contentChanged.on(refresh),
      onChange(contentIndexChanged, refresh),
      social.$state.subscribe("profiles", refresh),
    ]);
    return refresh();
  },

  /** @returns {Promise<void>} */
  refresh() {
    if (this._inflight) {
      this._restart = true;
      return this._inflight;
    }
    this._inflight = (async () => {
      if (!(await whenStudioReady()).ready) return;
      do {
        this._restart = false;
        await this._load();
      } while (this._restart);
    })().finally(() => {
      this._inflight = null;
    });
    return this._inflight;
  },

  async _load() {
    /** @type {Post[]} */
    const posts = social.listPosts();
    /** @type {SocialProfile[]} */
    const profiles = social.listProfiles();
    const [theme, goals, achievements, insights, reviews] = await Promise.all([
      getProgressionTheme(progressionPreset()),
      listGoals(),
      readAchievements(),
      Promise.all(profiles.map((profile) => readAccountInsights(profile.id))),
      loadReviews((day) => reviewWeekOf(day)),
    ]);
    const state = milestoneState(theme, { posts, profiles });

    const fresh = detectUnlocks(state, achievements);
    if (fresh.length) {
      const now = new Date().toISOString();
      for (const badge of fresh) achievements.unlocked[badge.id] = now;
      await saveAchievements(achievements);
      for (const badge of fresh)
        dialogs.notify({ title: `Milestone reached: ${badge.label}`, body: "Logged on your achievements wall.", kind: "info" });
    }

    this.posts = posts;
    this.profiles = profiles;
    this.experiments = social.listExperiments();
    this.accountDays = Object.fromEntries(insights.map((entry) => [entry.profileId, entry.days]));
    this.reviews = reviews;
    this.goals = goals;
    this.achievements = achievements;
    this.theme = theme;
    this.growthState = state;
    this.progression = scoreAndLevel(theme, achievements);
  },

  periodDays() {
    return periodDays(this.period);
  },

  /** @param {string} value */
  setPeriod(value) {
    this.period = String(periodDays(value));
    return this.period;
  },

  _scoped() {
    const profile = social.scopeProfile();
    const posts = this.posts.filter((post) => social.inScope(post));
    const profiles = profile ? this.profiles.filter((entry) => entry.id === profile.id) : this.profiles;
    return { posts, profiles, accounts: profiles.map((entry) => this.accountDays[entry.id] || {}) };
  },

  /**
   * Everything the Results page draws, over the social scope and the period.
   * @param {number} [now]
   * @returns {ResultsSummary}
   */
  results(now = Date.now()) {
    const { posts, profiles, accounts } = this._scoped();
    const days = this.periodDays();
    return {
      stats: periodStats({ posts, profiles, accounts, days, now }),
      months: monthlyFollowers(profiles, now),
      works: whatWorks(posts, { tz: studio.audienceTz() }),
      posts: rankedPosts(posts, now - days * DAY_MS, now + 1),
    };
  },

  currentWeek() {
    return reviewWeekOf();
  },

  /** @param {string} start */
  selectWeek(start) {
    this.selectedWeek = start;
  },

  /**
   * The review card's numbers for the week starting on `start`.
   * @param {string} start
   * @param {number} [now]
   * @returns {WeekSummary}
   */
  weekSummary(start, now = Date.now()) {
    const { posts, profiles, accounts } = this._scoped();
    const tz = studio.audienceTz();
    const week = weekOf(start, tz, 0, now);
    const from = Date.parse(week.from);
    const to = Date.parse(week.to);
    const stats = weekStats({ posts, cadence: studio.positioningCached()?.cadence ?? null, now, tz, day: week.start });
    const keys = week.days.map((day) => day.date);
    const previousKeys = keys.map((key) => shiftDay(key, -7));
    const ranked = rankedPosts(posts, from, to);
    const fromDays = accounts.some((account) => Object.keys(account).length > 0);
    const reach = fromDays ? accountReach(accounts, keys) : ranked.reduce((total, row) => total + row.reach, 0);
    const reachBefore = fromDays
      ? accountReach(accounts, previousKeys)
      : rankedPosts(posts, from - 7 * DAY_MS, from).reduce((total, row) => total + row.reach, 0);
    return {
      start: week.start,
      number: weekNumber(week.start),
      range: weekRange(week.start),
      accounts: accountsLine(profiles),
      posted: stats.posted,
      target: stats.target,
      followers: followerTotalAt(profiles, Math.min(to, now)) - followerTotalAt(profiles, from),
      reach,
      reachChange: deltaOf(reach, reachBefore, "percent"),
      bestPost: ranked[0]?.post ?? null,
      bestReach: ranked[0]?.reach ?? 0,
      hookPost: ranked.find((row) => String(row.post.hook || "").trim())?.post ?? null,
      editions: this._editions(from, to),
    };
  },

  /** @param {number} from @param {number} to */
  _editions(from, to) {
    if (!runningUnits().includes("series")) return null;
    return series
      .listSeries()
      .filter((entry) => social.scope === "all" || entry.accountId === social.scope)
      .flatMap((entry) => series.pastEditions(entry))
      .filter((edition) => {
        const at = Date.parse(edition.publishedAt || edition.at);
        return at >= from && at < to;
      }).length;
  },

  /**
   * Write the three sections into the week's review note, creating the note
   * when the week has none.
   * @param {string} week
   * @param {Partial<ReviewSections>} sections
   */
  async saveReview(week, sections) {
    const { path } = await createWeeklyReview({ week });
    await editReviewBody(path, (body) => writeSections(body, sections));
    await this.refresh();
    return path;
  },

  /**
   * Write this week's review note when it has none and show the Reviews page.
   * @returns {Promise<{ path: string, week: string, created: boolean }>}
   */
  async startWeeklyReview() {
    const result = await createWeeklyReview();
    this.selectWeek(result.week);
    open("insights://reviews");
    return result;
  },

  /** @param {{ metric: string, target: number, period: string }} spec */
  async addGoal(spec) {
    try {
      await saveGoals([...this.goals, newGoal(spec)]);
      await this.refresh();
    } catch (error) {
      dialogs.message(messageOf(error), { kind: "error" });
    }
  },

  /** @param {string} id */
  async removeGoal(id) {
    await saveGoals(this.goals.filter((goal) => goal.id !== id));
    await this.refresh();
  },
});

export default createInsights;
