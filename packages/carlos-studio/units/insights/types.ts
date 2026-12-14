/** The insights unit's shapes: `T` props, and the progression theme. */
export type Prop<V> = import("@lightstart/light/types").TypeDefinition<V>;

/** A resolved progression theme (see progression.js `PRESETS`/`getProgressionTheme`). */
export interface Theme {
  id: string;
  levels: { name: string, icon: string, points: number }[];
  ladders: Record<string, number[]>;
  categories: Record<string, { label: string, icon: string, description: string }>;
}

/** A growth goal (lib/store.js, goals.json). */
export interface Goal {
  id: string;
  metric: string;
  target: number;
  period: string;
  profileId: string | null;
  createdAt: string;
  note?: string;
}

/** The achievements.json shape: unlocked ladder rung ids to their unlock date. */
export interface Achievements {
  unlocked: Record<string, string>;
}

/** Milestone ladder state (see lib/progress.js `milestoneState`). */
export type GrowthState = ReturnType<typeof import("./lib/progress.js").milestoneState>;

/** Score/level state (see lib/progress.js `scoreAndLevel`). */
export type Progression = ReturnType<typeof import("./lib/progress.js").scoreAndLevel>;

/** The three written sections of a weekly review note (lib/review-note.js `readSections`). */
export interface ReviewSections {
  worked: string;
  didNot: string;
  change: string;
}

/** A weekly review note as the insights controller holds it. */
export interface ReviewEntry {
  path: string;
  title: string;
  week: string | null;
  updatedAt: string | null;
  sections: ReviewSections;
}

/** The Results page's headline stats (lib/results.js `periodStats`). */
export type PeriodStats = ReturnType<typeof import("./lib/results.js").periodStats>;

/** What `the app.insights.results()` answers: everything the Results page draws. */
export interface ResultsSummary {
  stats: PeriodStats;
  months: { label: string; value: number }[];
  works: { label: string; ratio: number; n: number }[];
  posts: ReturnType<typeof import("./lib/results.js").rankedPosts>;
}

/** What `the app.insights.weekSummary(start)` answers: the review card's numbers for one week. */
export interface WeekSummary {
  start: string;
  number: number;
  range: string;
  accounts: string;
  posted: number;
  target: number;
  followers: number;
  reach: number;
  reachChange: { delta: string; trend: "up" | "down" | "flat" } | null;
  bestPost: import("../../social/types.ts").Post | null;
  bestReach: number;
  hookPost: import("../../social/types.ts").Post | null;
  editions: number | null;
}
