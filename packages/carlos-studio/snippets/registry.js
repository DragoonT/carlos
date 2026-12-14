import headlines from "./headlines.js";
import logos from "./logos.js";
import lowerThirds from "./lower-thirds.js";
import transitions from "./transitions.js";
import backgrounds from "./backgrounds.js";
import imageShowcase from "./image-showcase.js";
import capture from "./capture.js";
import reviewCards from "./review-card.js";
import travel from "./travel.js";
import { listUserSnippets, userSnippetDef } from "./user-snippets.js";

/** @import { Snippet } from "../types.ts" */

const BUILTIN = /** @type {Snippet[]} */ ([
  ...capture,
  ...headlines,
  ...logos,
  ...lowerThirds,
  ...transitions,
  ...backgrounds,
  ...imageShowcase,
  ...reviewCards,
  ...travel,
]);

/**
 * Snapshot all snippets (built-in + user) for the browser. Re-reads
 * user snippets from the content index each call so saves/deletes appear
 * without explicit cache invalidation.
 * @returns {Snippet[]}
 */
export const allSnippets = () => {
  const userDefs = listUserSnippets().map(userSnippetDef);
  return [...BUILTIN, ...userDefs];
};

/** @param {string} id @returns {Snippet | null} */
export const getSnippet = (id) => {
  const builtin = BUILTIN.find((s) => s.id === id);
  if (builtin) return builtin;
  const userRecord = listUserSnippets().find((r) => r.id === id);
  return userRecord ? userSnippetDef(userRecord) : null;
};

export const CATEGORIES = [
  { id: "all",         label: "All",            icon: "layers" },
  { id: "user",        label: "Saved",          icon: "bookmark" },
  { id: "capture",     label: "Capture",        icon: "monitor-dot" },
  { id: "headline",    label: "Headlines",      icon: "type" },
  { id: "logo",        label: "Logo / Brand",   icon: "image" },
  { id: "lower-third", label: "Lower thirds",   icon: "captions" },
  { id: "transition",  label: "Transitions",    icon: "zap" },
  { id: "background",  label: "Backgrounds",    icon: "palette" },
  { id: "image",       label: "Image",          icon: "image" },
  { id: "review",      label: "Review cards",   icon: "message-square-quote" },
  { id: "travel",      label: "Travel",         icon: "plane" },
];
