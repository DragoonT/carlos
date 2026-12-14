/** Where an idea is on its way to a post. */
export type IdeaStage = "captured" | "scripted" | "filming" | "studio" | "done";

/** The format an idea is meant for; empty until it is decided. */
export type IdeaFormat = "reel" | "carousel" | "image" | "story" | "";

/** Where an idea came from. */
export type IdeaSource = "manual" | "inbox" | "hook" | "series";

/** One shot of an idea's shot list. */
export interface ShotListItem {
  text: string;
  done: boolean;
}

/** An idea record, `ideas/<slug>.md` (type `idea`, extensions/planning/lib/ideas.js). */
export interface Idea {
  id: string;
  type: "idea";
  slug?: string;
  title: string;
  stage: IdeaStage;
  hook: string;
  topic: string;
  accountId: string;
  format: IdeaFormat;
  scriptId: string;
  shotList: ShotListItem[];
  projectSlug: string;
  postId: string;
  seriesId: string;
  editionAt: string;
  source: IdeaSource;
  thoughtId: string;
  score: number | null;
  createdAt: string | null;
  updatedAt: string | null;
  body: string;
}

/** A hook's verdict in the hook library; empty when none is given. */
export type HookVerdict = "keep" | "kill" | "scale" | "";

/** One row of the `strategy/hooks-library` note (extensions/planning/lib/hooks.js). */
export interface HookRow {
  hook: string;
  posts: number;
  /** Reach against the account average, `1.4` for 1.4x; null when unknown. */
  reach: number | null;
  verdict: HookVerdict;
}

/** A hook row measured against the posts that used it. */
export interface HookStat extends HookRow {
  /** Average reach of the posts that used the hook; null when none of them has a snapshot. */
  avgReach: number | null;
}

/** A strategy document, `strategy/<slug>.md` (type `strategy`, units/planning/lib/strategy.js). */
export interface StrategyDoc {
  id: string;
  slug: string;
  type: string;
  title: string;
  tags: string[];
  template: string;
  body: string;
}
