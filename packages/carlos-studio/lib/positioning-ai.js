/**
 * Positioning AI formats: an AI-context markdown block (the guidance the
 * studio skill injects, and the user can copy into any AI conversation) plus
 * raw JSON. Mirrors brand-ai.js.
 */

/** @import { Positioning } from "../types.ts" */

/** @param {Positioning | null | undefined} p */
export const exportPositioningText = (p) => {
  if (!p) return "";
  const m = p.market || {};
  const guidance = (p.guidance || []).filter(Boolean);
  const lines = [
    "# Positioning / market guidance",
    "",
    "Apply this to everything you write, design, and schedule for me.",
    "",
    `- Currency: ${m.currency || "(not set)"}. Quote all prices and money in ${m.currency || "the configured currency"}.`,
    `- Locale: ${m.locale || "(not set)"}${m.language ? ` (${m.language})` : ""}`,
    `- Target audience region: ${m.audienceRegion || "(not set)"}`,
    `- Timezone: ${p.timezone || "(not set)"}`,
    `- Posting cadence: ${p.cadence?.postsPerWeek ? `${p.cadence.postsPerWeek} posts/week` : "(not set)"}`,
  ];
  if (Array.isArray(p.niches) && p.niches.length)
    lines.push(`- Niches: ${p.niches.join(", ")}`);
  if (guidance.length) {
    lines.push("", "Guidance:");
    for (const g of guidance) lines.push(`- ${g}`);
  }
  lines.push("", `Reflect this market in the copy: mention ${m.currency || "currency"} prices naturally so the platform shows it to the right audience.`);
  return lines.join("\n");
};

/** @param {Positioning | null | undefined} p */
export const exportPositioningJson = (p) => JSON.stringify({
  market: p?.market || {},
  timezone: p?.timezone || "",
  cadence: p?.cadence || {},
  niches: p?.niches || [],
  guidance: p?.guidance || [],
}, null, 2);
