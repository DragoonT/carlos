/** @import { BrandKit, BrandColor } from "../types.ts" */

/**
 * The brand kit record: where it lives (a content record at branding/brand-kit,
 * markdown sidecar with flow-style YAML frontmatter, so it gets undo,
 * type-index discovery and workspace sync for free), the URIs of its tab
 * (`studio://brand`), and the shape a read normalizes to. Reading and writing
 * it is the studio controller's (`getBrandKit`, `mutateBrandKit`).
 */

export const BRAND_PATH = "branding/brand-kit";
export const LEGACY_BRAND_PATH = "planning/brand";
export const BRAND_URI = "studio://brand";
export const brandUri = (path = BRAND_PATH) => (path === BRAND_PATH ? BRAND_URI : `${BRAND_URI}/${path}`);
/** @param {string} uri */
export const brandPathFromUri = (uri) => uri.replace(/^studio:\/\/brand\/?/, "") || BRAND_PATH;

const COLOR_ROLES = ["primary", "secondary", "accent", "background", "text", "muted"];

/** @param {BrandColor[]} colors */
const withColorRoles = (colors) => {
  const used = new Set(colors.map((c) => c.role).filter(Boolean));
  let next = 0;
  return colors.map((c) => {
    if (c.role) return c;
    while (next < COLOR_ROLES.length && used.has(COLOR_ROLES[next])) next++;
    const role = COLOR_ROLES[next] || "";
    if (role) { used.add(role); next++; }
    return { ...c, role };
  });
};

/**
 * A stored brand kit record in the shape every reader takes, each colour
 * given a role; null when there is no record.
 * @param {Record<string, unknown> | null} record
 */
export const normalizeBrandKit = (record) => {
  if (!record) return null;
  return /** @type {BrandKit} */ ({
    identity: record.identity || { handle: "", name: "", bio: "", mission: "" },
    voice: record.voice || { tone: [], do: [], dont: [] },
    colors: withColorRoles(Array.isArray(record.colors) ? record.colors : []),
    fonts: Array.isArray(record.fonts) ? record.fonts : [],
    logos: Array.isArray(record.logos) ? record.logos : [],
    body: record.body || "",
  });
};

/**
 * The record a workspace without a brand kit at `path` starts from.
 * @param {string} path
 */
export const blankBrandKit = (path) => ({
  id: path.split("/").pop(),
  slug: path.split("/").pop(),
  type: "brand-kit",
  title: "Brand Kit",
  identity: { handle: "", name: "", bio: "", mission: "" },
  voice: { tone: [], do: [], dont: [] },
  colors: [],
  fonts: [],
  logos: [],
  body: "",
});

export { COLOR_ROLES };
