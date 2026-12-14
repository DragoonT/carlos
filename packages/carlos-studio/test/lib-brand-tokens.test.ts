// node-only
import { done, eq, eqn, ok, throws } from "@lightstart/test/assert.ts";
import { brandHash, mergeBrand, resolveBrandToken, resolveTokensInScene } from "../lib/brand-tokens.js";
import { DEFAULT_THEME } from "../lib/theme-defaults.js";

/** JSON with object keys sorted, so a deep comparison ignores key order like deepEqual did. */
const __json = (v) => JSON.stringify(v, (_k, x) => (x && typeof x === "object" && !Array.isArray(x)) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x);

async function main() {


const KIT = {
  colors: [{ role: "accent", name: "Gold", value: "#E8A13C" }, { name: "Sea", value: "#4FC3D9" }],
  fonts: [{ role: "heading", family: "Anton" }],
  logos: [{ name: "Mark", uri: "file:///logo.svg" }],
};

{
  const __t = "a value that is not a token passes through untouched";

  eq(__t + " #1", String(resolveBrandToken("#FABD2F", KIT)), String("#FABD2F"));
  eq(__t + " #2", String(resolveBrandToken(42, KIT)), String(42));
  eq(__t + " #3", String(resolveBrandToken(null, KIT)), String(null));

}

{
  const __t = "a token resolves by role, and by name when no role matches";

  eq(__t + " #1", String(resolveBrandToken("token:color.accent|#000", KIT)), String("#E8A13C"));
  eq(__t + " #2" + ": " + String("the name is matched case-insensitively"), String(resolveBrandToken("token:color.sea|#000", KIT)), String("#4FC3D9"));
  eq(__t + " #3", String(resolveBrandToken("token:font.heading|Inter", KIT)), String("Anton"));

}

{
  const __t = "the fallback answers when the kit has no such token, and an absent kit always falls back";

  eq(__t + " #1", String(resolveBrandToken("token:color.primary|#FABD2F", KIT)), String("#FABD2F"));
  eq(__t + " #2", String(resolveBrandToken("token:color.accent|#FABD2F", null)), String("#FABD2F"));
  eq(__t + " #3" + ": " + String("no fallback means an empty string, not the token"), String(resolveBrandToken("token:color.accent", null)), String(""));

}

{
  const __t = "a logo resolves by name, and primary means the first one";

  eq(__t + " #1", String(resolveBrandToken("token:logo.mark", KIT)), String("file:///logo.svg"));
  eq(__t + " #2", String(resolveBrandToken("token:logo.primary", KIT)), String("file:///logo.svg"));
  eq(__t + " #3", String(resolveBrandToken("token:logo.primary", { logos: [] })), String(""));

}

{
  const __t = "a scene resolves deeply and the original is untouched";

  const scene = {
    meta: { background: "token:color.accent|#000" },
    layers: [
      { id: "t", color: "token:color.accent|#000", fontFamily: "token:font.heading|Inter" },
      { id: "g", gradient: { from: "token:color.accent|#000", to: "#fff" } },
      { id: "s", spans: [{ color: "token:color.accent|#000" }] },
      { id: "i", src: "token:logo.primary" },
    ],
  };
  const out = resolveTokensInScene(scene, KIT);
  eq(__t + " #1", String(out.meta.background), String("#E8A13C"));
  eq(__t + " #2", String(out.layers[0].color), String("#E8A13C"));
  eq(__t + " #3", String(out.layers[0].fontFamily), String("Anton"));
  eq(__t + " #4", String(out.layers[1].gradient.from), String("#E8A13C"));
  eq(__t + " #5" + ": " + String("a literal is left alone"), String(out.layers[1].gradient.to), String("#fff"));
  eq(__t + " #6", String(out.layers[2].spans[0].color), String("#E8A13C"));
  eq(__t + " #7", String(out.layers[3].src), String("file:///logo.svg"));
  eq(__t + " #8" + ": " + String("the caller's scene is not mutated"), String(scene.meta.background), String("token:color.accent|#000"));

}

{
  const __t = "resolving nothing answers nothing";

  eq(__t + " #1", String(resolveTokensInScene(null, KIT)), String(null));
  eq(__t + " #2", String(resolveTokensInScene(undefined, KIT)), String(undefined));

}

{
  const __t = "merging lays the kit over the theme by role, and appends what has no role";

  const merged = mergeBrand(KIT);
  eq(__t + " #1" + ": " + String("the kit wins its role"), String(merged.colors.find((c) => c.role === "accent").value), String("#E8A13C"));
  eq(__t + " #2" + ": " + String("a role the kit omits keeps the theme"), String(merged.colors.find((c) => c.role === "text").value), String("#111111"));
  ok(__t + " #3" + ": " + String("a roleless colour is appended"), merged.colors.some((c) => c.name === "Sea"));
  eq(__t + " #4", __json(merged.logos), __json(KIT.logos));
  eq(__t + " #5" + ": " + String("no kit is the theme itself"), __json(mergeBrand(null).colors), __json(DEFAULT_THEME.colors));

}

{
  const __t = "the hash changes with the brand and is stable for the same one";

  eq(__t + " #1", String(brandHash(KIT)), String(brandHash({ ...KIT })));
  ok(__t + " #2", brandHash(KIT) !== brandHash({ ...KIT, fonts: [{ role: "heading", family: "Lora" }] }));
  eq(__t + " #3", String(brandHash(null)), String("none"));

}

}
await main();
done();
