// node-only
import { done, eq, eqn, ok } from "@lightstart/test/assert.ts";
import { FORMAT } from "../format/validate-core.js";
import { migrateClip, migrateLayers } from "../timeline/migrate.js";

const META = { width: 1080, height: 1920 };

{
  const out = migrateClip({ type: "text", x: 540, y: 960, maxWidth: 864 }, META);
  eq("a text clip's pixel position becomes a centred normalized box", JSON.stringify(out.box), JSON.stringify({ x: 0.5, y: 0.5, anchor: "center", w: 0.8 }));
  ok("the pixel x field is gone", out.x === undefined);
  ok("the maxWidth field is gone", out.maxWidth === undefined);
}

{
  const out = migrateClip({ type: "text", x: 0.25, y: 0.75 }, META);
  eqn("a normalized x is not divided again", out.box.x, 0.25);
  eqn("a normalized y is not divided again", out.box.y, 0.75);
}

{
  eq("a text clip with no position centres", JSON.stringify(migrateClip({ type: "text" }, META).box), JSON.stringify({ x: 0.5, y: 0.5, anchor: "center" }));
  eqn("captions sit low by convention", migrateClip({ type: "captions" }, META).box.y, 0.78);
}

{
  const out = migrateClip({ type: "image", x: 0, y: 0, width: 540, height: 960 }, META);
  eqn("a box clip is placed by its centre x", out.box.x, 0.25);
  eqn("a box clip is placed by its centre y", out.box.y, 0.25);
  eqn("a box clip keeps its width fraction", out.box.w, 0.5);
  eqn("a box clip keeps its height fraction", out.box.h, 0.5);
}

{
  const clip = { type: "image", src: "a.png" };
  ok("a clip with no geometry at all is left as it is", migrateClip(clip, META) === clip);
}

{
  const clip = { type: "text", box: { x: 0.1, y: 0.2, anchor: "center" }, x: 999 };
  const out = migrateClip(clip, META);
  eq("a clip that already has a box passes through untouched", JSON.stringify(out.box), JSON.stringify({ x: 0.1, y: 0.2, anchor: "center" }));
  eqn("a v2 clip's old x is not rewritten", out.x, 999);
}

{
  const out = migrateClip({ type: "text", font: "700 64px Anton, sans-serif" }, META);
  eqn("a css font string becomes fontSize", out.fontSize, 64);
  eqn("a css font string becomes fontWeight", out.fontWeight, 700);
  eq("a css font string becomes fontFamily", out.fontFamily, "Anton");
  ok("the font string is gone", out.font === undefined);
}

{
  const out = migrateClip({ type: "text", font: "48px 'Playfair Display'" }, META);
  eqn("a font string with no weight keeps the size", out.fontSize, 48);
  eq("a font string with no weight keeps the family, quotes stripped", out.fontFamily, "Playfair Display");
  ok("a font string with no weight leaves fontWeight unset", out.fontWeight === undefined);
}

{
  const out = migrateClip({ type: "text", font: "700 64px Anton", fontSize: 32 }, META);
  eqn("a clip that already carries a fontSize keeps it", out.fontSize, 32);
  eq("a clip that already carries a fontSize keeps its font string", out.font, "700 64px Anton");
}

{
  ok("null comes back as it went in", migrateClip(null, META) === null);
  ok("a string comes back as it went in", migrateClip("nope", META) === "nope");
}

eqn("with no meta a clip is measured against a square default", migrateClip({ type: "image", x: 0, y: 0, width: 540, height: 540 }).box.w, 0.5);

{
  const out = migrateLayers({
    meta: META,
    tracks: [
      { id: "text", clips: [{ id: "t" }] },
      { id: "other", clips: [{ id: "o" }] },
      { id: "bg", clips: [{ id: "b" }] },
      { id: "main", clips: [{ id: "m" }] },
      { id: "fx", clips: [{ id: "f" }] },
    ],
  });
  eq("tracks flatten back to front", JSON.stringify(out.layers.map((l) => l.id)), JSON.stringify(["b", "m", "f", "t", "o"]));
  eq("migrated layers carry the format", out.format, FORMAT);
  ok("migrated layers keep the meta", out.meta === META);
}

{
  const out = migrateLayers({ meta: META, tracks: [{ id: "bg", clips: [{ id: "b" }] }], audio: [{ id: "a", src: "x.mp3" }] });
  eq("audio segments land on top", JSON.stringify(out.layers.map((l) => l.id)), JSON.stringify(["b", "a"]));
  eq("audio segments are typed", out.layers[1].type, "audio");
}

{
  const out = migrateLayers({ meta: META, format: FORMAT, layers: [{ type: "text", x: 540, y: 960 }] });
  eqn("a scene that already has layers keeps them", out.layers.length, 1);
  eq("a scene that already has layers migrates each clip", JSON.stringify(out.layers[0].box), JSON.stringify({ x: 0.5, y: 0.5, anchor: "center" }));
}

{
  const out = migrateLayers({ meta: META, format: "creators/0.1", layers: [] });
  eq("a creators/0.1 scene reads as the current format", out.format, FORMAT);
}

{
  eq("a current format id passes through", migrateLayers({ meta: META, format: FORMAT, layers: [] }).format, FORMAT);
  eq("an unrecognised format id passes through", migrateLayers({ meta: META, format: "other/9", layers: [] }).format, "other/9");
}

{
  eq("an empty legacy scene migrates to an empty layer list", JSON.stringify(migrateLayers({ meta: META }).layers), "[]");
  ok("null migrates to null", migrateLayers(null) === null);
}

done();
