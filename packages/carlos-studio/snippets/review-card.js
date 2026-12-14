/**
 * Review-card snippet: wraps the buildReviewCard primitive so users can
 * drop ad-hoc Google-review-style cards into any project.
 */
import { buildReviewCard, pickAvatarColor, initialFor } from "./review-card-build.js";

export const reviewCard = {
  id: "review-card",
  name: "Review card",
  category: "review",
  icon: "message-square-quote",
  description: "A Google-style review card with reviewer name, star rating, time-ago, and body text.",
  preview: { meta: { width: 1080, height: 1080, background: "#0a0a0a" }, frameMs: 1500 },
  wrapInGroup: true,
  groupName: (/** @type {Record<string, unknown> | undefined} */ inputs) => /** @type {string | undefined} */ (inputs?.name) || "Review card",
  inputs: [
    { key: "name",         label: "Reviewer",     type: "text",     default: "Marcus T.", required: true },
    { key: "rating",       label: "Stars (1–5)", type: "number",   default: 1, min: 1, max: 5, step: 1 },
    { key: "text",         label: "Review text",  type: "longtext", default: "Wouldn't recommend." },
    { key: "timeAgo",      label: "Time ago",     type: "text",     default: "2 months ago" },
    { key: "reviewCount",  label: "Review count", type: "number",   default: 12, min: 0, step: 1 },
    { key: "isLocalGuide", label: "Local Guide badge", type: "boolean" },
    { key: "isNew",        label: "NEW badge",    type: "boolean" },
  ],
  build(/** @type {{ inputs?: Record<string, any>, playheadMs: number, projectMeta?: any, durationMs?: number, placement?: string, size?: string }} */ { inputs = {}, playheadMs, projectMeta, durationMs, placement, size }) {
    const review = {
      ...inputs,
      initial: inputs.name ? initialFor(inputs.name) : (inputs.initial || ""),
      avatarColor: inputs.name
        ? pickAvatarColor(inputs.name)
        : (inputs.avatarColor || pickAvatarColor("Anonymous")),
      isLocalGuide: !!inputs.isLocalGuide,
      isNew: !!inputs.isNew,
      rating: Math.max(1, Math.min(5, Number(inputs.rating) || 1)),
      reviewCount: Number(inputs.reviewCount) || 0,
    };
    return buildReviewCard({
      startMs: playheadMs,
      durationMs: durationMs ?? 3000,
      meta: projectMeta,
      review,
      placement: /** @type {any} */ (placement || "center"),
      size: /** @type {any} */ (size || "solo"),
    });
  },
};

export default [reviewCard];
