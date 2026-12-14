/**
 * The weekly review note: the week's real numbers in its body and the three
 * sections the Reviews page edits. The note keeps the old `reviews/` path,
 * frontmatter and markdown shape.
 */
import { history } from "../../../../host/index.js";
import { compactNumber, formatER, kpis, latestSnapshot, objectiveMetric } from "../../../../lib/social-metrics.js";
import { weekOf } from "../../../../social/lib/week.js";
import { parseMarkdown, serializeMarkdown } from "../../../../lib/markdown.js";
import { projectPath, readText, writeText } from "../../../../social/lib/storage.js";
import social from "../../../../social/controllers/social.js";
import studio from "../../../../controllers/studio.js";
import { REVIEW_SECTIONS, weekNumber, weekRange } from "../../lib/review-note.js";
import { loadReviews } from "../../lib/reviews.js";

/** @import { Post } from "../../../../social/types.ts" */

/**
 * @param {Post[]} posts
 * @param {string} [day] a "YYYY-MM-DD" in the week; the current week otherwise
 */
export const weeklyReviewBody = (posts, day) => {
  const tz = studio.audienceTz();
  const week = weekOf(day || new Date().toISOString(), tz);
  const from = Date.parse(week.from);
  const to = Date.parse(week.to);
  const recent = (posts || []).filter((post) => {
    const at = Date.parse(post.postedAt || "");
    return post.status === "posted" && at >= from && at < to;
  });
  const k = kpis(posts || [], tz);
  const cadenceTarget = studio.positioningCached()?.cadence?.postsPerWeek;
  const postLines = recent
    .map((post) => {
      const snap = latestSnapshot(post);
      let stats = snap ? `${compactNumber(snap.views)} views` : "no metrics yet";
      const objective = objectiveMetric(post);
      if (objective && objective.key !== "views") stats += `, ${objective.formatted} ${objective.label.toLowerCase()}`;
      return `- ${post.title || "Untitled"} (${stats})`;
    })
    .join("\n");
  const cadence = cadenceTarget ? ` of ${cadenceTarget} planned` : "";
  const sections = REVIEW_SECTIONS.map(({ heading }) => `## ${heading}\n\n-\n`).join("\n");

  return `## This week

- Posts published: ${recent.length}${cadence}
- All-time average: ${compactNumber(k.avgViews)} views and ${formatER(k.avgER)} engagement over ${k.withMetrics} measured posts

### Published this week

${postLines || "- Nothing published this week."}

${sections}`;
};

/**
 * The start of the week holding a day, in the audience timezone.
 * @param {string} [day]
 */
export const reviewWeekOf = (day) => weekOf(day || new Date().toISOString(), studio.audienceTz()).start;

/**
 * Write the review note of a week (the current one by default) unless it has
 * one, and answer where it lives.
 * @param {{ week?: string }} [options]
 * @returns {Promise<{ path: string, week: string, created: boolean }>}
 */
export const createWeeklyReview = async ({ week = reviewWeekOf() } = {}) => {
  const reviews = await loadReviews((day) => weekOf(day, studio.audienceTz()).start);
  const existing = reviews.find((entry) => entry.week === week);
  if (existing) return { path: existing.path, week, created: false };
  const base = `reviews/${week}-weekly`;
  let path = base;
  let n = 2;
  while ((await readText(`${path}.md`)) !== null) path = `${base}-${n++}`;
  const record = {
    id: path.split("/").pop(),
    type: "review",
    title: `Week ${weekNumber(week)}, ${weekRange(week)}`,
    week,
    tags: ["review"],
    body: weeklyReviewBody(social.listPosts(), week),
  };
  await history.snapshot([projectPath(`${path}.md`)], "Start the weekly review", () => writeText(`${path}.md`, serializeMarkdown(record)));
  return { path, week, created: true };
};

/** @param {string} path @returns {Promise<Record<string, unknown> | null>} */
const readReview = async (path) => {
  const source = await readText(`${path}.md`);
  return source === null ? null : parseMarkdown(source);
};

/**
 * Replace the three sections in an existing note body.
 * @param {string} path
 * @param {(body: string) => string} change
 * @returns {Promise<void>}
 */
export const editReviewBody = async (path, change) => {
  const current = await readReview(path);
  if (!current) throw new Error(`The review "${path}" is missing.`);
  const next = { ...current, body: change(String(current.body || "")) };
  await history.snapshot([projectPath(`${path}.md`)], "Save the review", () => writeText(`${path}.md`, serializeMarkdown(next)));
};
