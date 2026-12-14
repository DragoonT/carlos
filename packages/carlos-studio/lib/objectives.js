/**
 * Content objectives: what a piece of content is optimized for, with
 * per-objective tips and a live checklist evaluated against real project
 * state. Single source for the creation picker, the editor panel, the
 * Claude-skill guidance and the KPI code. Node-safe and browser-safe.
 */

/**
 * @typedef {{ key: "views"|"likes"|"comments"|"saves"|"shares"|"follows"|"engagementRate", label: string, format: "count"|"percent" }} ObjectiveMetric
 * @typedef {{ id: string, label: string, icon: string, description: string, primaryMetric: ObjectiveMetric, tips: string[], checklist: string[] }} Objective
 * @typedef {{ project?: any, timeline?: any, pages?: any[], post?: any }} ObjectiveCtx
 */

/** @type {Objective[]} */
export const OBJECTIVES = [
  {
    id: "shares",
    label: "Shares",
    icon: "share-2",
    description: "Made to be sent.",
    primaryMetric: { key: "shares", label: "Shares", format: "count" },
    tips: [
      "Lead with a claim worth forwarding.",
      "Ask for the send in the caption.",
      "Short enough to watch twice.",
    ],
    checklist: ["hook-short", "caption-share-ask", "length-snackable", "cta-visible"],
  },
  {
    id: "saves",
    label: "Saves",
    icon: "bookmark",
    description: "Worth keeping.",
    primaryMetric: { key: "saves", label: "Saves", format: "count" },
    tips: [
      "Pack in more than one read can hold.",
      "Ask for the save in the caption.",
      "Number the steps.",
    ],
    checklist: ["depth", "caption-substance", "caption-save-ask", "hook-short"],
  },
  {
    id: "followers",
    label: "Followers",
    icon: "user-plus",
    description: "A reason to come back.",
    primaryMetric: { key: "follows", label: "Follows", format: "count" },
    tips: [
      "Make it one of a series.",
      "Keep the branding mark on.",
      "Ask for the follow once, at the end.",
    ],
    checklist: ["branding-on", "series-set", "caption-follow-ask", "hook-short"],
  },
  {
    id: "views",
    label: "Views",
    icon: "eye",
    description: "Fast reach.",
    primaryMetric: { key: "views", label: "Views", format: "count" },
    tips: [
      "First second decides the scroll.",
      "Cut everything after the point.",
      "Set the cover frame.",
    ],
    checklist: ["hook-very-short", "length-short", "cover-set", "template-used"],
  },
  {
    id: "brand",
    label: "Brand",
    icon: "gem",
    description: "Consistent look and voice.",
    primaryMetric: { key: "engagementRate", label: "ER", format: "percent" },
    tips: [
      "Same template family, same marks.",
      "End the caption with a question.",
      "Keep the handle visible.",
    ],
    checklist: ["branding-on", "title-reminder-on", "template-used", "caption-question"],
  },
];

/**
 * @param {string|null|undefined} id
 * @returns {Objective|null}
 */
export const getObjective = (id) => OBJECTIVES.find((o) => o.id === id) || null;

/** @param {ObjectiveCtx} ctx */
const scenesOf = (ctx) => {
  if (Array.isArray(ctx.pages) && ctx.pages.length) return ctx.pages;
  if (ctx.timeline) return [ctx.timeline];
  return [];
};

/** @param {ObjectiveCtx} ctx */
const firstHookText = (ctx) => {
  const scene = scenesOf(ctx)[0];
  const layer = (scene?.layers || []).find(
    (/** @type {{ type?: string, hidden?: boolean, text?: string }} */ l) => l.type === "text" && !l.hidden && (l.text || "").trim(),
  );
  return layer ? layer.text.trim() : "";
};

const isCarousel = (/** @type {ObjectiveCtx} */ ctx) => ctx.project?.kind === "carousel";
const isVideo = (/** @type {ObjectiveCtx} */ ctx) => ctx.project?.kind === "video";
const caption = (/** @type {ObjectiveCtx} */ ctx) => (ctx.project?.caption || "").trim();
const durationMs = (/** @type {ObjectiveCtx} */ ctx) => ctx.timeline?.meta?.duration || 0;
const slideCount = (/** @type {ObjectiveCtx} */ ctx) => (Array.isArray(ctx.pages) ? ctx.pages.length : 0);

const withinLength = (/** @type {ObjectiveCtx} */ ctx, /** @type {{ minSlides?: number, maxSlides?: number, minMs?: number, maxMs?: number }} */ { minSlides, maxSlides, minMs, maxMs }) => {
  if (isCarousel(ctx)) {
    const n = slideCount(ctx);
    return n >= (minSlides ?? 1) && n <= (maxSlides ?? Infinity);
  }
  const ms = durationMs(ctx);
  return ms >= (minMs ?? 0) && ms <= (maxMs ?? Infinity);
};

const hasRoleLayer = (/** @type {ObjectiveCtx} */ ctx, /** @type {string} */ role) =>
  scenesOf(ctx).some((scene) => (scene?.layers || []).some((/** @type {{ role?: string }} */ l) => l.role === role));

const roleToggledOn = (/** @type {ObjectiveCtx} */ ctx, /** @type {string} */ role) =>
  ctx.project?.elementToggles?.[role] !== false && hasRoleLayer(ctx, role);

/** @type {Record<string, { label: string, applies: (ctx: ObjectiveCtx) => boolean, evaluate: (ctx: ObjectiveCtx) => boolean }>} */
const RULES = {
  "hook-short": {
    label: "Hook under 60 characters",
    applies: (ctx) => scenesOf(ctx).length > 0,
    evaluate: (ctx) => {
      const text = firstHookText(ctx);
      return text.length > 0 && text.length <= 60;
    },
  },
  "hook-very-short": {
    label: "Hook under 40 characters",
    applies: (ctx) => scenesOf(ctx).length > 0,
    evaluate: (ctx) => {
      const text = firstHookText(ctx);
      return text.length > 0 && text.length <= 40;
    },
  },
  "caption-share-ask": {
    label: "Caption asks for the share",
    applies: isCarousel,
    evaluate: (ctx) => /\b(share|send|tag)\b/i.test(caption(ctx)),
  },
  "caption-save-ask": {
    label: "Caption asks for the save",
    applies: isCarousel,
    evaluate: (ctx) => /\bsave\b/i.test(caption(ctx)),
  },
  "caption-follow-ask": {
    label: "Caption asks for the follow",
    applies: isCarousel,
    evaluate: (ctx) => /\bfollow\b/i.test(caption(ctx)),
  },
  "caption-question": {
    label: "Caption ends with a question",
    applies: isCarousel,
    evaluate: (ctx) => caption(ctx).includes("?"),
  },
  "caption-substance": {
    label: "Caption over 150 characters",
    applies: isCarousel,
    evaluate: (ctx) => caption(ctx).length >= 150,
  },
  "length-snackable": {
    label: "5 to 8 slides, or 5 to 30 seconds",
    applies: (ctx) => isCarousel(ctx) || isVideo(ctx),
    evaluate: (ctx) => withinLength(ctx, { minSlides: 5, maxSlides: 8, minMs: 5000, maxMs: 30000 }),
  },
  "length-short": {
    label: "Up to 6 slides, or 5 to 15 seconds",
    applies: (ctx) => isCarousel(ctx) || isVideo(ctx),
    evaluate: (ctx) => withinLength(ctx, { maxSlides: 6, minMs: 5000, maxMs: 15000 }),
  },
  "depth": {
    label: "6 or more slides, or 15 seconds or more",
    applies: (ctx) => isCarousel(ctx) || isVideo(ctx),
    evaluate: (ctx) => withinLength(ctx, { minSlides: 6, minMs: 15000 }),
  },
  "cta-visible": {
    label: "CTA on the last slide",
    applies: (ctx) => scenesOf(ctx).length > 0,
    evaluate: (ctx) => {
      const scenes = scenesOf(ctx);
      const last = scenes[scenes.length - 1];
      return (last?.layers || []).some(
        (/** @type {{ hidden?: boolean, role?: string, type?: string, text?: string }} */ l) =>
          !l.hidden &&
          ((l.role === "branding") ||
            (l.type === "text" && /follow|save|share|link in bio/i.test(l.text || ""))),
      );
    },
  },
  "branding-on": {
    label: "Branding mark on",
    applies: isCarousel,
    evaluate: (ctx) => roleToggledOn(ctx, "branding"),
  },
  "title-reminder-on": {
    label: "Title reminder on",
    applies: isCarousel,
    evaluate: (ctx) => roleToggledOn(ctx, "title-reminder"),
  },
  "cover-set": {
    label: "Cover frame set",
    applies: isVideo,
    evaluate: (ctx) => ctx.project?.coverMs != null,
  },
  "template-used": {
    label: "Template look applied",
    applies: () => true,
    evaluate: (ctx) => !!ctx.project?.templateId,
  },
  "series-set": {
    label: "Part of a series",
    applies: () => true,
    evaluate: (ctx) => !!ctx.post?.series,
  },
};

/**
 * Evaluate the checklist for an objective against live project state.
 * Rules that do not apply to the content kind are omitted.
 * @param {string|null|undefined} objectiveId
 * @param {ObjectiveCtx} ctx
 * @returns {Array<{ id: string, label: string, done: boolean }>}
 */
export const evaluateChecklist = (objectiveId, ctx) => {
  const objective = getObjective(objectiveId);
  if (!objective) return [];
  return objective.checklist
    .map((id) => ({ id, rule: RULES[id] }))
    .filter(({ rule }) => rule && rule.applies(ctx))
    .map(({ id, rule }) => ({ id, label: rule.label, done: !!rule.evaluate(ctx) }));
};

/** Markdown block for the Claude-skill token ({{OBJECTIVES_GUIDE}}). */
export const objectiveGuidanceText = () =>
  OBJECTIVES.map(
    (o) =>
      `- \`${o.id}\` (${o.label}, primary metric: ${o.primaryMetric.label.toLowerCase()}): ${o.tips.join(" ")}`,
  ).join("\n");
