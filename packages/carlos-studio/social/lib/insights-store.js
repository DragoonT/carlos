/**
 * A profile's Instagram insights, day by day, kept as
 * `<root>/media/_social/insights/<profileId>.json`. A missing or unreadable
 * file reads as no days. Instagram is not ported, so these files are only read
 * and merged by local code.
 */

import { SOCIAL_DIR, readText, writeText, exists } from "./storage.js";

/** @import { AccountInsights, AccountInsightsDay } from "../types.ts" */

/** @param {string} profileId */
export const insightsPath = (profileId) => `${SOCIAL_DIR}/insights/${profileId}.json`;

/** @param {string} profileId @returns {AccountInsights} */
const empty = (profileId) => ({ profileId, pulledAt: null, days: {} });

/** @param {string} profileId @returns {Promise<AccountInsights>} */
export const readAccountInsights = async (profileId) => {
  const path = insightsPath(profileId);
  try {
    if (!(await exists(path))) return empty(profileId);
    const source = await readText(path);
    const data = source === null ? null : /** @type {Record<string, unknown>} */ (JSON.parse(source));
    const days = data?.days;
    return {
      profileId,
      pulledAt: typeof data?.pulledAt === "string" ? data.pulledAt : null,
      days: days && typeof days === "object" && !Array.isArray(days) ? /** @type {Record<string, AccountInsightsDay>} */ (days) : {},
    };
  } catch {
    return empty(profileId);
  }
};

/**
 * Merge freshly pulled days over the stored ones, stamp `pulledAt` and write
 * the file.
 * @param {string} profileId
 * @param {Record<string, AccountInsightsDay>} days
 * @param {string} [now]
 * @returns {Promise<AccountInsights>}
 */
export const mergeAccountInsights = async (profileId, days, now = new Date().toISOString()) => {
  const current = await readAccountInsights(profileId);
  /** @type {Record<string, AccountInsightsDay>} */
  const merged = { ...current.days };
  for (const [day, value] of Object.entries(days)) merged[day] = { ...merged[day], ...value };
  /** @type {AccountInsights} */
  const record = {
    profileId,
    pulledAt: now,
    days: Object.fromEntries(Object.entries(merged).sort(([a], [b]) => a.localeCompare(b))),
  };
  await writeText(insightsPath(profileId), JSON.stringify(record, null, 2));
  return record;
};
