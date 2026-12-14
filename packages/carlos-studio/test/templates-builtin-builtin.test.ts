// node-only
import { done, eq, eqn, ok, throws } from "@lightstart/test/assert.ts";
import BUILTINS from "../data/builtin-templates.js";
import KINDS from "../data/template-kinds.js";
import { docFromModule } from "../templates/doc/library.js";
import { fillTemplate } from "../templates/doc/fill.js";
import { kindData, sampleData, TEMPLATE_ID_RE } from "../templates/doc/kind.js";
import { validateTemplate } from "../templates/doc/validate.js";
import { LAYOUT_KEYS, MARKUP_KEYS } from "../templates/doc/markup.js";
import { validateScene } from "../format/validate.js";
import { DEFAULT_BG } from "../templates/defaults.js";

/** JSON with object keys sorted, so a deep comparison ignores key order like deepEqual did. */
const __json = (v) => JSON.stringify(v, (_k, x) => (x && typeof x === "object" && !Array.isArray(x)) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x);

async function main() {


const kinds = new Map(KINDS.map((kind) => [kind.id, kind]));
const BUNDLED = Object.values(DEFAULT_BG);
const docs = new Map(BUILTINS.map((module) => [module.manifest.id, docFromModule(module)]));
const CTX = { social: { cta: { enabled: true, text: "Follow for more", handle: "" }, elementDefaults: {} }, profile: { handle: "tester", defaultHashtags: [] } };

/** @param {string} id @returns {import("../types.ts").TemplateResolved | null} */
const resolve = (id) => {
  const doc = docs.get(id);
  const kind = doc ? kinds.get(doc.manifest.kind) ?? null : null;
  return doc ? { doc, kind, data: (inputs) => (kind ? kindData(kind, inputs) : inputs) } : null;
};

/**
 * A kind's data from inputs the way the studio makes it: defaults, derive, then prepare.
 * @param {import("../types.ts").TemplateKind} kind
 * @param {Record<string, unknown>} inputs
 */
const dataFor = async (kind, inputs) => {
  const base = kindData(kind, inputs);
  return kind.prepare ? { ...base, ...(await kind.prepare(base, structuredClone(CTX))) } : base;
};

/**
 * A scene's validation errors, less those about the bundled stock photos,
 * which resolve against the app in a browser and are file URLs in node.
 * @param {import("../types.ts").Timeline} scene
 * @param {string} label
 */
const sceneErrors = (scene, label) => {
  const bundled = new Set(scene.layers.filter((layer) => BUNDLED.includes(String(layer.src))).map((layer) => layer.id));
  return validateScene(scene, label).errors.filter((error) => ![...bundled].some((id) => error.includes(`(${id})`)));
};

{

  {
  const __t = "have unique ids, each of a kind the studio has";

    const ids = BUILTINS.map((module) => module.manifest.id);
    eq(__t + " #1", __json(ids.filter((id, i) => ids.indexOf(id) !== i)), __json([]));
    for (const module of BUILTINS) {
      ok(__t + " #2", (TEMPLATE_ID_RE).test(String(module.manifest.id)));
      ok(__t + " #3" + ": " + String(`${module.manifest.id}: no kind "${module.manifest.kind}"`), kinds.has(module.manifest.kind));
    }
  
}

  for (const module of BUILTINS) {
    const doc = docFromModule(module);
    const kind = /** @type {import("../types.ts").TemplateKind} */ (kinds.get(doc.manifest.kind));
    const lists = Object.keys(kind.sample).filter((key) => Array.isArray(kind.sample[key]));
    {
  const __t = `${doc.manifest.id} is plain data, validates, and fills its sample the same every time`;

      eq(__t + " #1" + ": " + String("a built-in is copied as JSON"), __json(JSON.parse(JSON.stringify(module))), __json(module));
      eq(__t + " #2", __json(validateTemplate(doc, kind).errors), __json([]));
      const first = fillTemplate(doc, await dataFor(kind, sampleData(kind)), { kind, resolve });
      eq(__t + " #3", __json(first.warnings), __json([]));
      eq(__t + " #4", __json(first.missing), __json([]));
      eq(__t + " #5" + ": " + String("a fill is deterministic"), __json(fillTemplate(doc, await dataFor(kind, sampleData(kind)), { kind, resolve })), __json(first));
      for (const [name, output] of Object.entries(first.outputs))
        output.pages.forEach((page, i) => eq(__t + " #6", __json(sceneErrors(page, `${name}[${i}]`)), __json([])));
    
}

    {
  const __t = `${doc.manifest.id} fills its lists empty, of one and of many, and leaves no markup behind`;

      for (const length of [0, 1, 12]) {
        const filled = fillTemplate(doc, await dataFor(kind, sampleData(kind, Object.fromEntries(lists.map((key) => [key, length])))), { kind, resolve });
        eq(__t + " #1" + ": " + String(`lists of ${length}`), __json(filled.warnings.filter((w) => !/pages filled, the first \d+ are kept/.test(w))), __json([]));
        for (const [name, output] of Object.entries(filled.outputs))
          output.pages.forEach((page, i) => {
            const where = `${name}[${i}] with lists of ${length}`;
            eq(__t + " #2" + ": " + String(where), __json(sceneErrors(page, where)), __json([]));
            const left = [
              ...["repeat", "showIf"].filter((key) => key in page),
              ...["bind", "when"].filter((key) => key in page.meta),
              ...page.layers.flatMap((layer) => [...MARKUP_KEYS, ...LAYOUT_KEYS].filter((key) => key in layer).map((key) => `${layer.id}.${key}`)),
            ];
            eq(__t + " #3" + ": " + String(`${where} keeps no markup`), __json(left), __json([]));
          });
      }
    
}
  }

}

}
await main();
done();
