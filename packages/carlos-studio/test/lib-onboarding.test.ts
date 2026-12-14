// node-only
import { done, eq, eqn, ok, throws } from "@lightstart/test/assert.ts";
import { FINALE_LINKS, FLAG_IDS, GATED_ROOTS, LOOKS, MAX_NICHES, NICHES, STEPS, allTrueFlags, computeState, flagsOf, inferGraduated, lookById, presetKit, toggled } from "../lib/onboarding.js";

/** JSON with object keys sorted, so a deep comparison ignores key order like deepEqual did. */
const __json = (v) => JSON.stringify(v, (_k, x) => (x && typeof x === "object" && !Array.isArray(x)) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x);

async function main() {


const TABS = ["insights", "inbox"];
const fresh = { dismissed: false, skipped: {} };

{
  const __t = "a fresh workspace hides every progressive tab and gated root, and the first step is current";

  const s = computeState({}, fresh, TABS);
  eq(__t + " #1", String(s.current), String("brand"));
  eq(__t + " #2", __json(s.hiddenTabs), __json(TABS));
  eq(__t + " #3", __json(s.hiddenRoots), __json(GATED_ROOTS));
  eq(__t + " #4", String(s.graduated), String(false));
  eq(__t + " #5", String(s.flags.fileTree), String(false));
  ok(__t + " #6", FLAG_IDS.every((f) => s.flags[f] === false));

}

{
  const __t = "a done step reveals what it declares; a skipped one reveals the same";

  const done = computeState({ brand: true }, fresh, TABS);
  eq(__t + " #1", String(done.current), String("positioning"));
  eq(__t + " #2" + ": " + String("brand earns the insights tab"), __json(done.hiddenTabs), __json(["inbox"]));
  ok(__t + " #3", !done.hiddenRoots.includes("branding") && !done.hiddenRoots.includes("accounts"));
  eq(__t + " #4" + ": " + String("a revealed root shows the file tree"), String(done.flags.fileTree), String(true));
  const skipped = computeState({}, { ...fresh, skipped: { brand: true } }, TABS);
  eq(__t + " #5", __json(skipped.hiddenTabs), __json(done.hiddenTabs));
  eq(__t + " #6", __json(skipped.steps[0]), __json({ id: "brand", done: false, skipped: true }));

}

{
  const __t = "graduating reveals everything regardless of the steps";

  const s = computeState({}, { ...fresh, graduated: true }, TABS);
  eq(__t + " #1", __json(s.hiddenTabs), __json([]));
  eq(__t + " #2", __json(s.hiddenRoots), __json([]));
  eq(__t + " #3", __json(s.flags), __json(allTrueFlags()));
  eq(__t + " #4" + ": " + String("the steps themselves are still reported"), String(s.current), String("brand"));

}

{
  const __t = "dismissed is carried through, and every step done leaves no current step";

  const s = computeState({ brand: true, positioning: true, look: true }, { ...fresh, dismissed: true }, TABS);
  eq(__t + " #1", String(s.dismissed), String(true));
  eq(__t + " #2", String(s.current), String(null));
  eq(__t + " #3" + ": " + String("look and positioning earn no tab"), __json(s.hiddenTabs), __json(["inbox"]));

}

{
  const __t = "flagsOf: no state means everything visible";

  eq(__t + " #1", __json(flagsOf(null)), __json(allTrueFlags()));
  eq(__t + " #2", __json(flagsOf(computeState({}, fresh, TABS)).library), __json(false));

}

{
  const __t = "inferGraduated: dismissed, or most steps already done";

  eq(__t + " #1", String(inferGraduated({}, false)), String(false));
  eq(__t + " #2", String(inferGraduated({}, true)), String(true));
  eq(__t + " #3", String(inferGraduated({ brand: true }, false)), String(false));
  eq(__t + " #4", String(inferGraduated({ brand: true, look: true }, false)), String(true));
  eq(__t + " #5", String(STEPS.length), String(3));

}

{
  const __t = "every look preset is a complete brand choice: the five colour roles and both font roles";

  const roles = ["primary", "secondary", "accent", "background", "text"];
  for (const look of LOOKS) {
    eq(__t + " #1" + ": " + String(look.id), __json(look.colors.map((c) => c.role)), __json(roles));
    eq(__t + " #2" + ": " + String(look.id), __json(look.fonts.map((f) => f.role)), __json(["heading", "body"]));
    eq(__t + " #3", String(lookById(look.id)), String(look));
  }
  eq(__t + " #4", String(lookById("nope")), String(null));
  const kit = presetKit(LOOKS[0]);
  eq(__t + " #5", String(kit.colors), String(LOOKS[0].colors));
  eq(__t + " #6", __json(kit.logos), __json([]));

}

{
  const __t = "the niche list has no duplicates, and every finale link opens something";

  eq(__t + " #1", String(new Set(NICHES).size), String(NICHES.length));
  ok(__t + " #2", MAX_NICHES < NICHES.length);
  for (const link of FINALE_LINKS) ok(__t + " #3" + ": " + String(link.label), link.action.uri || link.action.command);

}

{
  const __t = "toggled adds, removes, and refuses past the cap";

  eq(__t + " #1", __json(toggled([], "a")), __json(["a"]));
  eq(__t + " #2", __json(toggled(["a", "b"], "a")), __json(["b"]));
  eq(__t + " #3" + ": " + String("a full list stays as it is"), __json(toggled(["a", "b"], "c", 2)), __json(["a", "b"]));
  eq(__t + " #4" + ": " + String("removal always works"), __json(toggled(["a", "b"], "a", 2)), __json(["b"]));

}

}
await main();
done();
