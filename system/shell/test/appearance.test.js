import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  BACKGROUNDS,
  DEFAULT_BACKGROUND,
  DEFAULT_FONT,
  DEFAULT_MONO_FONT,
  DEFAULT_TILES,
  FONT_FACES,
  FONTS,
  MONO_FONTS,
  TILE_STYLES,
  backgroundFile,
  backgroundOf,
  fontFacesOf,
  fontOf,
  fontStack,
  monoFontFacesOf,
  monoFontOf,
  monoFontStack,
  tileStyleOf,
} from "../src/lib/appearance.js";

describe("appearance", () => {
  it("starts solid, on Dunes in mist, Selawik and Cascadia Code", () => {
    assert.equal(DEFAULT_TILES, "solid");
    assert.equal(DEFAULT_BACKGROUND, "dunes-mist");
    assert.equal(DEFAULT_FONT, "selawik");
    assert.equal(DEFAULT_MONO_FONT, "cascadia-code");
    assert.equal(tileStyleOf(undefined), "solid");
    assert.equal(backgroundOf(undefined), "dunes-mist");
    assert.equal(fontOf(undefined), "selawik");
    assert.equal(monoFontOf(undefined), "cascadia-code");
  });

  it("keeps a known tile style, background and font", () => {
    for (const style of TILE_STYLES) assert.equal(tileStyleOf(style.id), style.id);
    for (const background of BACKGROUNDS) assert.equal(backgroundOf(background.id), background.id);
    for (const font of FONTS) assert.equal(fontOf(font.id), font.id);
    for (const font of MONO_FONTS) assert.equal(monoFontOf(font.id), font.id);
  });

  it("falls back to the defaults for an unknown choice, chosen or saved", () => {
    assert.equal(tileStyleOf("neon"), "solid");
    assert.equal(backgroundOf("neon"), "dunes-mist");
    assert.equal(fontOf("comic"), "selawik");
    assert.equal(monoFontOf("comic"), "cascadia-code");
    assert.equal(monoFontOf(42), "cascadia-code");
    assert.equal(tileStyleOf(null), "solid");
    assert.equal(backgroundOf(42), "dunes-mist");
    assert.equal(fontOf({}), "selawik");
  });

  it("names the wallpaper's file and a font stack with a fallback", () => {
    assert.equal(backgroundFile("veil-nebula"), "veil-nebula.jpg");
    assert.equal(backgroundFile("neon"), "dunes-mist.jpg");
    assert.match(fontStack("geist"), /^"Geist"/);
    assert.match(fontStack("selawik"), /^"Selawik"/);
    assert.match(fontStack("selawik"), /"Noto Sans"/);
    assert.match(fontStack("comic"), /^"Selawik"/);
    assert.equal(fontStack("ubuntu-sans").startsWith('"Ubuntu Sans"'), true);
  });

  it("names a monospace stack with the chosen family first, then the fallbacks", () => {
    assert.match(monoFontStack("dm-mono"), /^"DM Mono", "DejaVu Sans Mono", "Noto Sans Mono", monospace$/);
    assert.match(monoFontStack("cascadia-code"), /^"Cascadia Code"/);
    assert.match(monoFontStack("annotation-mono"), /^"Annotation Mono"/);
    assert.match(monoFontStack("comic"), /^"Cascadia Code"/);
    assert.equal(monoFontOf("ubuntu-sans-mono"), "ubuntu-sans-mono");
  });

  it("gives apps each typeface's family and files, as text and monospace", () => {
    assert.deepEqual(fontFacesOf("selawik").faces[0], { file: "selawkl.ttf", weight: "300" });
    assert.deepEqual(monoFontFacesOf("dm-mono"), {
      family: "DM Mono",
      faces: [
        { file: "dmmono-regular.ttf", weight: "400" },
        { file: "dmmono-medium.ttf", weight: "500" },
      ],
    });
    assert.deepEqual(fontFacesOf("comic"), fontFacesOf("selawik"));
    assert.deepEqual(monoFontFacesOf("comic"), monoFontFacesOf("cascadia-code"));
    for (const entry of [...FONTS, ...MONO_FONTS]) {
      assert.equal(FONT_FACES[entry.id].family, entry.family);
      assert.equal(FONT_FACES[entry.id].faces.length, entry.faces.length);
    }
  });
});
