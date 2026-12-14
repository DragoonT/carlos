/**
 * The pure core of progressive onboarding: the steps a new workspace walks
 * through, what each reveals, and the reveal state computed from which steps
 * are done, which were skipped, and whether the person graduated. The
 * controller detects the steps and applies the state; this module can be
 * tested without either.
 */

/** @import { BrandColor, BrandFont, LookPreset, OnboardingRecord, OnboardingState, OnboardingStepDef } from "../types.ts" */

export const GATED_ROOTS = [
  "branding",
  "strategy",
  "accounts",
  "itineraries",
  "posts",
  "projects",
  "media",
  "library",
  "partnerships",
  "jobs",
  "START-HERE.md",
];

export const FLAG_IDS = [
  "calendar",
  "quickAccess",
  "favorites",
  "library",
  "quickActionsRow",
  "templatesRow",
  "latestRow",
  "postsRow",
  "statsRow",
  "workspaceAlert",
  "fileTree",
];

/** @type {OnboardingStepDef[]} */
export const STEPS = [
  {
    id: "brand",
    icon: "palette",
    shortLabel: "Name",
    kind: "intro",
    title: "Name and handle",
    why: "Shown on everything you make.",
    reveals: { tabs: ["insights"], roots: ["branding", "accounts"], flags: [] },
  },
  {
    id: "positioning",
    icon: "target",
    shortLabel: "Topics",
    kind: "niche",
    title: "Topics",
    why: "Up to three.",
    reveals: { tabs: [], roots: ["strategy"], flags: [] },
  },
  {
    id: "look",
    icon: "swatch-book",
    shortLabel: "Look",
    kind: "look",
    title: "Look",
    why: "Colors and fonts. Change anytime.",
    reveals: { tabs: [], roots: [], flags: [] },
  },
];

export const INTRO_PLATFORMS = ["instagram", "tiktok", "youtube"];

export const MAX_NICHES = 3;

export const NICHES = [
  "Adventure",
  "Budget travel",
  "Luxury",
  "Food and drink",
  "Vanlife",
  "Digital nomad",
  "Family travel",
  "Solo travel",
  "Photography",
  "Culture and history",
  "Beaches and islands",
  "Tech",
];

/** @type {LookPreset[]} */
export const LOOKS = [
  {
    id: "golden-hour",
    name: "Golden Hour",
    colors: [
      { name: "Gold", value: "#E8A13C", role: "primary" },
      { name: "Warm black", value: "#221B12", role: "secondary" },
      { name: "Gold", value: "#E8A13C", role: "accent" },
      { name: "Night", value: "#191510", role: "background" },
      { name: "Cream", value: "#F4EDDF", role: "text" },
    ],
    fonts: [
      { role: "heading", family: "Playfair Display", weights: [600, 700] },
      { role: "body", family: "Manrope", weights: [400, 700] },
    ],
  },
  {
    id: "coastal",
    name: "Coastal",
    colors: [
      { name: "Aqua", value: "#4FC3D9", role: "primary" },
      { name: "Deep sea", value: "#0E2233", role: "secondary" },
      { name: "Aqua", value: "#4FC3D9", role: "accent" },
      { name: "Midnight", value: "#0A1926", role: "background" },
      { name: "Foam", value: "#EAF5F9", role: "text" },
    ],
    fonts: [
      { role: "heading", family: "Space Grotesk", weights: [500, 700] },
      { role: "body", family: "Manrope", weights: [400, 700] },
    ],
  },
  {
    id: "wild-trail",
    name: "Wild Trail",
    colors: [
      { name: "Terracotta", value: "#D96C3F", role: "primary" },
      { name: "Forest", value: "#26312A", role: "secondary" },
      { name: "Terracotta", value: "#D96C3F", role: "accent" },
      { name: "Moss night", value: "#1C2521", role: "background" },
      { name: "Sand", value: "#F1EDE2", role: "text" },
    ],
    fonts: [
      { role: "heading", family: "Lora", weights: [500, 700] },
      { role: "body", family: "Poppins", weights: [400, 600] },
    ],
  },
  {
    id: "neon-nights",
    name: "Neon Nights",
    colors: [
      { name: "Neon pink", value: "#E84A7F", role: "primary" },
      { name: "Ink", value: "#191024", role: "secondary" },
      { name: "Neon pink", value: "#E84A7F", role: "accent" },
      { name: "Void", value: "#120C1B", role: "background" },
      { name: "Ice", value: "#F4F1FA", role: "text" },
    ],
    fonts: [
      { role: "heading", family: "Anton", weights: [400] },
      { role: "body", family: "Manrope", weights: [400, 700] },
    ],
  },
];

export const FINALE_LINKS = [
  { label: "New reel", icon: "clapperboard", action: { command: "studio.newMedia", args: { kind: "video" } } },
  { label: "New carousel", icon: "layers", action: { command: "studio.newMedia", args: { kind: "carousel" } } },
  { label: "New image", icon: "image", action: { command: "studio.newMedia", args: { kind: "image" } } },
  { label: "Plan a trip", icon: "map", action: { uri: "templates://detail/itinerary" } },
];

/** @param {string} id */
export const lookById = (id) => LOOKS.find((l) => l.id === id) ?? null;

/** A brand kit carrying only a preset's colors and fonts, for a preview render. @param {LookPreset} look @returns {{ identity: {}, voice: {}, logos: [], colors: BrandColor[], fonts: BrandFont[] }} */
export const presetKit = (look) => ({ identity: {}, voice: {}, logos: [], colors: look.colors, fonts: look.fonts });

/**
 * The list with `item` added or removed; a full list stays as it is.
 * @param {string[]} list @param {string} item @param {number} [max]
 */
export const toggled = (list, item, max = Infinity) => {
  if (list.includes(item)) return list.filter((x) => x !== item);
  return list.length < max ? [...list, item] : list;
};

/** @returns {Record<string, boolean>} */
export const allTrueFlags = () => Object.fromEntries(FLAG_IDS.map((f) => [f, true]));

/** The flags a view reads: everything visible until there is a state to say otherwise. @param {OnboardingState | null | undefined} state */
export const flagsOf = (state) => (state ? state.flags : allTrueFlags());

/**
 * A workspace that never recorded whether it graduated is treated as graduated
 * when the person dismissed the guide or had already done most of the steps.
 * @param {Record<string, boolean>} detected @param {boolean} dismissed
 */
export const inferGraduated = (detected, dismissed) =>
  dismissed || STEPS.filter((s) => detected[s.id]).length >= 2;

/**
 * @param {Record<string, boolean>} detected which steps the content says are done
 * @param {OnboardingRecord} record what the person chose: skipped, dismissed, graduated
 * @param {string[]} progressiveTabs the tabs the app keeps hidden until earned
 * @returns {OnboardingState}
 */
export const computeState = (detected, record, progressiveTabs) => {
  const steps = STEPS.map((s) => ({ id: s.id, done: !!detected[s.id], skipped: !!record.skipped?.[s.id] }));
  const graduated = !!record.graduated;
  const revealed = new Set(steps.filter((st) => st.done || st.skipped).map((st) => st.id));
  const grantedTabs = new Set();
  const grantedRoots = new Set();
  const flags = Object.fromEntries(FLAG_IDS.map((f) => [f, false]));
  for (const def of STEPS) {
    if (!revealed.has(def.id)) continue;
    for (const t of def.reveals.tabs) grantedTabs.add(t);
    for (const r of def.reveals.roots) grantedRoots.add(r);
    for (const f of def.reveals.flags) flags[f] = true;
  }
  if (graduated) for (const f of FLAG_IDS) flags[f] = true;
  flags.fileTree = graduated || grantedRoots.size > 0;
  return {
    steps,
    current: steps.find((st) => !st.done && !st.skipped)?.id ?? null,
    graduated,
    dismissed: !!record.dismissed,
    hiddenTabs: graduated ? [] : progressiveTabs.filter((t) => !grantedTabs.has(t)),
    hiddenRoots: graduated ? [] : GATED_ROOTS.filter((r) => !grantedRoots.has(r)),
    flags,
  };
};
