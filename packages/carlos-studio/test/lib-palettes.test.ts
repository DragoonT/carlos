// node-only
import { done, eq, eqn, ok, throws } from "@lightstart/test/assert.ts";
import { PALETTES, PALETTE_ROLES, TYPE_PAIRINGS, extraColorIndexes, isPairingOf, isPaletteOf, likesLabel, pairingFonts, paletteColors, withRoleColor } from "../lib/palettes.js";

/** JSON with object keys sorted, so a deep comparison ignores key order like deepEqual did. */
const __json = (v) => JSON.stringify(v, (_k, x) => (x && typeof x === "object" && !Array.isArray(x)) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x);

async function main() {


const CANDY = PALETTES.find((palette) => palette.colors.includes("#fc5185"));

{
  const __t = "every palette carries four colours, its likes and a colour for each role, most liked first";

  eq(__t + " #1", String(PALETTES.length), String(24));
  for (const palette of PALETTES) {
    eq(__t + " #2", String(palette.colors.length), String(4));
    eq(__t + " #3", __json(Object.keys(palette.roles).sort()), __json([...PALETTE_ROLES].sort()));
  }
  ok(__t + " #4", PALETTES.every((palette, i) => i === 0 || PALETTES[i - 1].likes >= palette.likes));

}

{
  const __t = "a palette writes the four roles by name and keeps the colours with other roles after them";

  const kit = [
    { name: "Old primary", value: "#000000", role: "primary" },
    { name: "Gold", value: "#e8a13c", role: "accent" },
    { name: "Old text", value: "#111111", role: "text" },
    { name: "Grey", value: "#888888", role: "muted" },
    { name: "Loose", value: "#123456" },
  ];
  eq(__t + " #1", __json(paletteColors(CANDY, kit)), __json([
    { name: "Primary", value: "#fc5185", role: "primary" },
    { name: "Secondary", value: "#3fc1c9", role: "secondary" },
    { name: "Background", value: "#f5f5f5", role: "background" },
    { name: "Text", value: "#364f6b", role: "text" },
    { name: "Gold", value: "#e8a13c", role: "accent" },
    { name: "Grey", value: "#888888", role: "muted" },
    { name: "Loose", value: "#123456" },
  ]));
  eq(__t + " #2" + ": " + String("the kit passed in is left as it was"), String(kit[0].value), String("#000000"));
  eq(__t + " #3" + ": " + String("a role colour is written as lowercase hex"), String(paletteColors(PALETTES[0])[3].value), String("#1c1a17"));

}

{
  const __t = "a kit is the palette when each role holds the palette's colour, in any case";

  const applied = paletteColors(CANDY, []);
  eq(__t + " #1", String(isPaletteOf(CANDY, applied)), String(true));
  eq(__t + " #2", String(isPaletteOf(CANDY, applied.map((color) => ({ ...color, value: String(color.value).toUpperCase() })))), String(true));
  eq(__t + " #3" + ": " + String("a missing role is not a match"), String(isPaletteOf(CANDY, applied.slice(0, 3))), String(false));
  eq(__t + " #4", String(isPaletteOf(PALETTES[0], applied)), String(false));

}

{
  const __t = "a role edit changes the colour that holds it, or adds one named for the role";

  const colors = [{ name: "Brand", value: "#000000", role: "primary" }, { name: "Gold", value: "#e8a13c", role: "accent" }];
  eq(__t + " #1", __json(withRoleColor(colors, "primary", "#fc5185")), __json([{ name: "Brand", value: "#fc5185", role: "primary" }, colors[1]]));
  eq(__t + " #2", __json(withRoleColor(colors, "text", "#364f6b")), __json([...colors, { name: "Text", value: "#364f6b", role: "text" }]));
  eq(__t + " #3", String(colors[0].value), String("#000000"));

}

{
  const __t = "the colours outside the Roles row are the ones with another role, none, or a role already shown";

  const colors = [
    { value: "#000000", role: "primary" },
    { value: "#111111", role: "accent" },
    { value: "#222222", role: "primary" },
    { value: "#333333", role: "" },
    { value: "#444444", role: "text" },
  ];
  eq(__t + " #1", __json(extraColorIndexes(colors)), __json([1, 2, 3]));

}

{
  const __t = "likes read as thousands cut down";

  eq(__t + " #1", String(likesLabel(47326)), String("47k"));
  eq(__t + " #2", String(likesLabel(27931)), String("27k"));
  eq(__t + " #3", String(likesLabel(812)), String("812"));

}

{
  const __t = "a pairing writes the heading and body fonts and keeps an accent font";

  const playfair = TYPE_PAIRINGS.find((pairing) => pairing.id === "playfair");
  const fonts = [
    { role: "heading", family: "Anton", weights: [400] },
    { role: "accent", family: "Caveat", weights: [700] },
    { role: "body", family: "Lora", weights: [400] },
  ];
  const next = pairingFonts(playfair, fonts);
  eq(__t + " #1", __json(next), __json([
    { role: "heading", family: "Playfair Display", weights: [600, 700] },
    { role: "body", family: "Inter", weights: [400, 500] },
    { role: "accent", family: "Caveat", weights: [700] },
  ]));
  eq(__t + " #2", String(isPairingOf(playfair, next)), String(true));
  eq(__t + " #3", String(isPairingOf(playfair, fonts)), String(false));
  eq(__t + " #4", String(isPairingOf(TYPE_PAIRINGS[0], next)), String(false));
  eq(__t + " #5" + ": " + String("a font without a role is a heading"), String(isPairingOf(TYPE_PAIRINGS[3], [{ family: "Manrope" }, { role: "body", family: "Manrope" }])), String(true));

}

}
await main();
done();
