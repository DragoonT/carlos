/**
 * The palettes the Brand kit offers: the most liked on Color Hunt of all time,
 * each mapped onto the brand roles by luminance and saturation (the lightest
 * colour is the background, the darkest the text when it is dark enough and the
 * ink otherwise, the most saturated the primary, the next the secondary).
 */

import { parseHex, sameColor } from "@lightstart/components/form/color.js";

/** @import { BrandColor, BrandFont, Palette, TypePairing } from "../types.ts" */

/** @type {Palette[]} */
export const PALETTES = [
  { colors: ["#e3fdfd", "#cbf1f5", "#a6e3e9", "#71c9ce"], likes: 47326, roles: { primary: "#cbf1f5", secondary: "#a6e3e9", background: "#e3fdfd", text: "#1C1A17" } },
  { colors: ["#f9f7f7", "#dbe2ef", "#3f72af", "#112d4e"], likes: 46384, roles: { primary: "#3f72af", secondary: "#dbe2ef", background: "#f9f7f7", text: "#112d4e" } },
  { colors: ["#fff5e4", "#ffe3e1", "#ffd1d1", "#ff9494"], likes: 42201, roles: { primary: "#ff9494", secondary: "#ffe3e1", background: "#fff5e4", text: "#1C1A17" } },
  { colors: ["#ad8b73", "#ceab93", "#e3caa5", "#fffbe9"], likes: 38810, roles: { primary: "#e3caa5", secondary: "#ceab93", background: "#fffbe9", text: "#1C1A17" } },
  { colors: ["#1b262c", "#0f4c75", "#3282b8", "#bbe1fa"], likes: 36194, roles: { primary: "#0f4c75", secondary: "#3282b8", background: "#bbe1fa", text: "#1b262c" } },
  { colors: ["#27374d", "#526d82", "#9db2bf", "#dde6ed"], likes: 36091, roles: { primary: "#526d82", secondary: "#9db2bf", background: "#dde6ed", text: "#27374d" } },
  { colors: ["#08d9d6", "#252a34", "#ff2e63", "#eaeaea"], likes: 35355, roles: { primary: "#ff2e63", secondary: "#08d9d6", background: "#eaeaea", text: "#252a34" } },
  { colors: ["#f38181", "#fce38a", "#eaffd0", "#95e1d3"], likes: 33427, roles: { primary: "#fce38a", secondary: "#f38181", background: "#eaffd0", text: "#1C1A17" } },
  { colors: ["#6096b4", "#93bfcf", "#bdcdd6", "#eee9da"], likes: 31876, roles: { primary: "#93bfcf", secondary: "#6096b4", background: "#eee9da", text: "#1C1A17" } },
  { colors: ["#ffb6b9", "#fae3d9", "#bbded6", "#61c0bf"], likes: 30459, roles: { primary: "#ffb6b9", secondary: "#61c0bf", background: "#fae3d9", text: "#1C1A17" } },
  { colors: ["#8d7b68", "#a4907c", "#c8b6a6", "#f1dec9"], likes: 29954, roles: { primary: "#c8b6a6", secondary: "#a4907c", background: "#f1dec9", text: "#1C1A17" } },
  { colors: ["#f8ede3", "#bdd2b6", "#a2b29f", "#798777"], likes: 28253, roles: { primary: "#bdd2b6", secondary: "#a2b29f", background: "#f8ede3", text: "#1C1A17" } },
  { colors: ["#fff8ea", "#9e7676", "#815b5b", "#594545"], likes: 27931, roles: { primary: "#815b5b", secondary: "#9e7676", background: "#fff8ea", text: "#594545" } },
  { colors: ["#364f6b", "#3fc1c9", "#f5f5f5", "#fc5185"], likes: 27880, roles: { primary: "#fc5185", secondary: "#3fc1c9", background: "#f5f5f5", text: "#364f6b" } },
  { colors: ["#2c3639", "#3f4e4f", "#a27b5c", "#dcd7c9"], likes: 27724, roles: { primary: "#a27b5c", secondary: "#3f4e4f", background: "#dcd7c9", text: "#2c3639" } },
  { colors: ["#f5efe6", "#e8dfca", "#aebdca", "#7895b2"], likes: 26759, roles: { primary: "#e8dfca", secondary: "#7895b2", background: "#f5efe6", text: "#1C1A17" } },
  { colors: ["#edf1d6", "#9dc08b", "#609966", "#40513b"], likes: 26333, roles: { primary: "#9dc08b", secondary: "#609966", background: "#edf1d6", text: "#40513b" } },
  { colors: ["#f67280", "#c06c84", "#6c5b7b", "#355c7d"], likes: 25257, roles: { primary: "#c06c84", secondary: "#6c5b7b", background: "#f67280", text: "#355c7d" } },
  { colors: ["#212121", "#323232", "#0d7377", "#14ffec"], likes: 24656, roles: { primary: "#0d7377", secondary: "#323232", background: "#14ffec", text: "#212121" } },
  { colors: ["#f5f7f8", "#f4ce14", "#495e57", "#45474b"], likes: 23764, roles: { primary: "#f4ce14", secondary: "#495e57", background: "#f5f7f8", text: "#45474b" } },
  { colors: ["#e4f9f5", "#30e3ca", "#11999e", "#40514e"], likes: 22680, roles: { primary: "#11999e", secondary: "#30e3ca", background: "#e4f9f5", text: "#40514e" } },
  { colors: ["#a75d5d", "#d3756b", "#f0997d", "#ffc3a1"], likes: 22126, roles: { primary: "#f0997d", secondary: "#d3756b", background: "#ffc3a1", text: "#a75d5d" } },
  { colors: ["#e23e57", "#88304e", "#522546", "#311d3f"], likes: 21959, roles: { primary: "#88304e", secondary: "#522546", background: "#e23e57", text: "#311d3f" } },
  { colors: ["#fef5ed", "#d3e4cd", "#adc2a9", "#99a799"], likes: 21902, roles: { primary: "#d3e4cd", secondary: "#adc2a9", background: "#fef5ed", text: "#1C1A17" } },
];

/** @type {TypePairing[]} */
export const TYPE_PAIRINGS = [
  { id: "inter-tight", label: "Inter Tight", heading: { family: "Inter Tight", weights: [600, 700] }, body: { family: "Inter", weights: [400, 500] } },
  { id: "playfair", label: "Playfair Display", heading: { family: "Playfair Display", weights: [600, 700] }, body: { family: "Inter", weights: [400, 500] } },
  { id: "space-grotesk", label: "Space Grotesk", heading: { family: "Space Grotesk", weights: [600, 700] }, body: { family: "Inter", weights: [400, 500] } },
  { id: "manrope", label: "Manrope", heading: { family: "Manrope", weights: [600, 700] }, body: { family: "Manrope", weights: [400, 500] } },
];

/** The four roles a palette fills, in the order the Brand kit lists them. */
export const PALETTE_ROLES = /** @type {const} */ (["primary", "secondary", "background", "text"]);

const ROLE_NAMES = { primary: "Primary", secondary: "Secondary", background: "Background", text: "Text" };

/** @param {unknown} role @returns {role is keyof Palette["roles"]} */
export const isPaletteRole = (role) => PALETTE_ROLES.includes(/** @type {keyof Palette["roles"]} */ (role));

/**
 * A palette's likes as a tile shows them: thousands cut to "47k".
 * @param {number} likes
 */
export const likesLabel = (likes) => (likes >= 1000 ? `${Math.floor(likes / 1000)}k` : String(likes));

/**
 * The index of the colour that holds a role: the first one naming it, or -1.
 * @param {BrandColor[]} colors
 * @param {string} role
 */
export const roleColorIndex = (colors, role) => colors.findIndex((color) => color.role === role);

/**
 * Whether a kit's colours are this palette: each of the four roles holds the palette's colour for it.
 * @param {Palette} palette
 * @param {BrandColor[]} colors
 */
export const isPaletteOf = (palette, colors) =>
  PALETTE_ROLES.every((role) => sameColor(colors[roleColorIndex(colors, role)]?.value, palette.roles[role]));

/**
 * A kit's colours with a palette applied: the four roles from the palette, then every existing colour with another role.
 * @param {Palette} palette
 * @param {BrandColor[]} [colors]
 * @returns {BrandColor[]}
 */
export const paletteColors = (palette, colors = []) => [
  ...PALETTE_ROLES.map((role) => ({ name: ROLE_NAMES[role], value: parseHex(palette.roles[role]).hex, role })),
  ...colors.filter((color) => !isPaletteRole(color.role)).map((color) => ({ ...color })),
];

/**
 * A kit's colours with one role set to a value: the colour holding the role changes, or a new one named for it is added.
 * @param {BrandColor[]} colors
 * @param {keyof Palette["roles"]} role
 * @param {string} value
 * @returns {BrandColor[]}
 */
export const withRoleColor = (colors, role, value) => {
  const index = roleColorIndex(colors, role);
  if (index === -1) return [...colors, { name: ROLE_NAMES[role], value, role }];
  return colors.map((color, i) => (i === index ? { ...color, value } : color));
};

/**
 * The indexes of the colours the Roles row does not show: any with another role or none, and a second colour for a role.
 * @param {BrandColor[]} colors
 * @returns {number[]}
 */
export const extraColorIndexes = (colors) =>
  colors.flatMap((color, i) => (isPaletteRole(color.role) && roleColorIndex(colors, color.role || "") === i ? [] : [i]));

/** @param {BrandFont} font */
const fontRole = (font) => font.role || "heading";

/**
 * Whether a kit's fonts are this pairing: its first heading and first body font are the pairing's families.
 * @param {TypePairing} pairing
 * @param {BrandFont[]} fonts
 */
export const isPairingOf = (pairing, fonts) =>
  fonts.find((font) => fontRole(font) === "heading")?.family === pairing.heading.family &&
  fonts.find((font) => fontRole(font) === "body")?.family === pairing.body.family;

/**
 * A kit's fonts with a pairing applied: the pairing's heading and body, then every existing font with another role.
 * @param {TypePairing} pairing
 * @param {BrandFont[]} [fonts]
 * @returns {BrandFont[]}
 */
export const pairingFonts = (pairing, fonts = []) => [
  { role: "heading", family: pairing.heading.family, weights: [...pairing.heading.weights] },
  { role: "body", family: pairing.body.family, weights: [...pairing.body.weights] },
  ...fonts.filter((font) => !["heading", "body"].includes(fontRole(font))).map((font) => ({ ...font })),
];
