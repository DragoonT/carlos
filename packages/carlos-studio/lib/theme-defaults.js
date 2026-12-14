/**
 * Canonical content design tokens surfaced in the layer editor (color swatches +
 * font picks) when the user has no Brand Kit, or to fill roles the kit omits.
 * Colors/fonts carry `role`s matching `resolveBrandToken`'s `color.<role>` /
 * `font.<role>` lookups, so the editor emits `token:color.<role>|<value>` /
 * `token:font.<role>|<family>` that resolve to these values everywhere and to a
 * real Brand Kit when one is loaded. Pure data, Node-safe.
 */

/** @import { BrandColor, BrandFont } from "../types.ts" */

export const DEFAULT_THEME = /** @type {{ colors: BrandColor[], fonts: BrandFont[] }} */ ({
  colors: [
    { role: "accent", name: "Accent", value: "#FABD2F" },
    { role: "text", name: "Ink", value: "#111111" },
    { role: "background", name: "Background", value: "#FFFFFF" },
    { role: "secondary", name: "Secondary", value: "#1F2937" },
    { role: "muted", name: "Muted", value: "#6B7280" },
  ],
  fonts: [
    { role: "heading", family: "Montserrat" },
    { role: "body", family: "Manrope" },
    { role: "accent", family: "Playfair Display" },
  ],
});
