/**
 * Platform metadata: icon, character limits, hashtag conventions.
 * Drives the UI hints in the post editor + profile picker.
 */

/** @import { Placement } from "../types.ts" */

export const PLATFORMS = [
  { id: "instagram", label: "Instagram",  icon: "instagram",  captionLimit: 2200, hashtagLimit: 30, defaultHashtags: [] },
  { id: "x",         label: "X (Twitter)", icon: "twitter",   captionLimit: 280,  hashtagLimit: 5,  defaultHashtags: [] },
  { id: "tiktok",    label: "TikTok",     icon: "music-2",    captionLimit: 2200, hashtagLimit: 8,  defaultHashtags: [] },
  { id: "youtube",   label: "YouTube",    icon: "youtube",    captionLimit: 5000, hashtagLimit: 15, defaultHashtags: [] },
  { id: "linkedin",  label: "LinkedIn",   icon: "linkedin",   captionLimit: 3000, hashtagLimit: 5,  defaultHashtags: [] },
  { id: "threads",   label: "Threads",    icon: "at-sign",    captionLimit: 500,  hashtagLimit: 10, defaultHashtags: [] },
  { id: "facebook",  label: "Facebook",   icon: "facebook",   captionLimit: 63206, hashtagLimit: 30, defaultHashtags: [] },
  { id: "custom",    label: "Custom",     icon: "globe",      captionLimit: 0,    hashtagLimit: 0,  defaultHashtags: [] },
];

const BY_ID = new Map(PLATFORMS.map((p) => [p.id, p]));

export const getPlatform = (/** @type {string} */ id) => /** @type {NonNullable<ReturnType<typeof BY_ID.get>>} */ (BY_ID.get(id) || BY_ID.get("custom") || PLATFORMS[PLATFORMS.length - 1]);

export const STATUS_LIST = [
  { id: "draft",     label: "Draft",     variant: "default", icon: "pencil",         color: "var(--text-muted)" },
  { id: "scheduled", label: "Scheduled", variant: "warning", icon: "clock",          color: "#f59e0b" },
  { id: "posted",    label: "Posted",    variant: "success", icon: "circle-check",   color: "#10b981" },
  { id: "failed",    label: "Failed",    variant: "danger",  icon: "circle-x",       color: "#ef4444" },
  { id: "archived",  label: "Archived",  variant: "default", icon: "archive",        color: "var(--text-muted)" },
];

const STATUS_BY_ID = new Map(STATUS_LIST.map((s) => [s.id, s]));
export const getStatus = (/** @type {string} */ id) => /** @type {NonNullable<ReturnType<typeof STATUS_BY_ID.get>>} */ (STATUS_BY_ID.get(id) || STATUS_BY_ID.get("draft") || STATUS_LIST[0]);

/** @type {Array<{ id: Placement, label: string }>} */
export const PLACEMENTS = [
  { id: "feed", label: "Feed" },
  { id: "reel", label: "Reel" },
  { id: "story", label: "Story" },
];
