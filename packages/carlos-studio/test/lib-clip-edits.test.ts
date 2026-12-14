// node-only
import { done, eq, eqn, ok, throws } from "@lightstart/test/assert.ts";
import {
  addKeyframe, addKeyframeChannel, fieldPatch, getPath, listAppend, listPatch, listPatchParams, listRemove,
  patchKeyframe, removeKeyframe, removeKeyframeChannel, setPath,
} from "../lib/clip-edits.js";

/** JSON with object keys sorted, so a deep comparison ignores key order like deepEqual did. */
const __json = (v) => JSON.stringify(v, (_k, x) => (x && typeof x === "object" && !Array.isArray(x)) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x);

async function main() {


const text = (extra = {}) => /** @type {any} */ ({ id: "t1", type: "text", start: 0, duration: 2000, text: "hi", ...extra });

{
  const __t = "fieldPatch: a plain key is a plain patch";

  eq(__t + " #1", __json(fieldPatch(text(), "fontSize", 42)), __json({ fontSize: 42 }));

}

{
  const __t = "fieldPatch: a dotted key writes into the nested object and keeps its siblings";

  const clip = text({ box: { x: 0.2, y: 0.8 } });
  eq(__t + " #1", __json(fieldPatch(clip, "box.x", 0.5)), __json({ box: { x: 0.5, y: 0.8 } }));
  eq(__t + " #2", __json(fieldPatch(text(), "box.w", 1)), __json({ box: { w: 1 } }));

}

{
  const __t = "fieldPatch: a caption preset spreads its style";

  const patch = fieldPatch(/** @type {any} */ ({ id: "c", type: "captions", start: 0, duration: 1 }), "preset", "bold-karaoke");
  eq(__t + " #1", String(patch.preset), String("bold-karaoke"));
  eq(__t + " #2", String(typeof patch.fontFamily), String("string"));
  ok(__t + " #3", "highlightColor" in patch);

}

{
  const __t = "fieldPatch: text with ==markup== becomes spans with the accent, plain text stays text";

  const styled = fieldPatch(text(), "text", "say ==hi== there");
  eq(__t + " #1", String(styled.text), String("say hi there"));
  ok(__t + " #2", Array.isArray(styled.spans) && styled.spans.some((s) => s.color));
  eq(__t + " #3", String(styled.highlightColor), String("#FABD2F"));
  eq(__t + " #4", __json(fieldPatch(text(), "text", "no markup")), __json({ text: "no markup" }));
  const unstyled = fieldPatch(text({ spans: [{ text: "hi", color: "#f00" }], highlightColor: "#f00" }), "text", "plain again");
  eq(__t + " #5", __json(unstyled), __json({ text: "plain again", spans: null, highlightColor: null }));

}

{
  const __t = "setPath and getPath round-trip a dotted path";

  const obj = setPath({ a: { b: 1 } }, "a.c", 2);
  eq(__t + " #1", __json(obj), __json({ a: { b: 1, c: 2 } }));
  eq(__t + " #2", String(getPath(obj, "a.c")), String(2));
  eq(__t + " #3", String(getPath(obj, "x.y")), String(undefined));

}

{
  const __t = "list operations append, remove, patch an item and merge its params";

  const clip = text({ effects: [{ id: "grade", params: { amount: 1 } }, { id: "key" }] });
  eq(__t + " #1", __json(listAppend(clip, "effects", { id: "glow" }).effects.map((e) => e.id)), __json(["grade", "key", "glow"]));
  eq(__t + " #2", __json(listRemove(clip, "effects", 0).effects.map((e) => e.id)), __json(["key"]));
  eq(__t + " #3", __json(listPatch(clip, "effects", 1, { id: "chroma" }).effects[1]), __json({ id: "chroma" }));
  eq(__t + " #4", __json(listPatchParams(clip, "effects", 0, { amount: 2, mix: 0.5 }).effects[0]), __json({ id: "grade", params: { amount: 1, mix: 0.5, amount: 2 } }));
  eq(__t + " #5", __json(listAppend(text(), "animations", { presetId: "pop" })), __json({ animations: [{ presetId: "pop" }] }));

}

{
  const __t = "keyframes: a channel opens at the prop's default across the clip, keys append after the last one";

  const opened = addKeyframeChannel(text(), "opacity");
  eq(__t + " #1", __json(opened.keyframes), __json([{ prop: "opacity", channel: [{ t: 0, value: 1, easing: "easeOut" }, { t: 2000, value: 1 }] }]));
  const withKey = addKeyframe(text({ keyframes: opened.keyframes }), 0);
  eq(__t + " #2", __json(withKey.keyframes[0].channel[2]), __json({ t: 2500, value: 1 }));

}

{
  const __t = "keyframes: a patched time re-sorts the channel, the last key of a channel cannot be removed";

  const clip = text({ keyframes: [{ prop: "dx", channel: [{ t: 0, value: 0 }, { t: 1000, value: 10 }] }] });
  const moved = patchKeyframe(clip, 0, 1, { t: -5 });
  eq(__t + " #1", __json(moved.keyframes[0].channel.map((k) => k.t)), __json([-5, 0]));
  eq(__t + " #2", __json(patchKeyframe(clip, 0, 0, { easing: "linear" }).keyframes[0].channel[0]), __json({ t: 0, value: 0, easing: "linear" }));
  eq(__t + " #3", String(removeKeyframe(clip, 0, 1).keyframes[0].channel.length), String(1));
  const single = text({ keyframes: [{ prop: "dx", channel: [{ t: 0, value: 0 }] }] });
  eq(__t + " #4", String(removeKeyframe(single, 0, 0).keyframes[0].channel.length), String(1));
  eq(__t + " #5", __json(removeKeyframeChannel(clip, 0)), __json({ keyframes: [] }));

}

}
await main();
done();
