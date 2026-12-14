/**
 * Template validation: a document checked against its kind. Every scene as
 * authored must pass the scene validator, every piece of markup must parse,
 * and every path it reads must be one the kind declares.
 */
import { FORMAT } from "../../format/validate-core.js";
import { validateScene } from "../../format/validate.js";
import { declaredVariables, isDeclaredPath, TEMPLATE_ID_RE } from "./kind.js";
import { conditionPaths, isPath, parseExpr, parseTerm, placeholdersIn, RESERVED_BIND_TARGETS } from "./markup.js";

/** @import { Layer, TemplateDoc, TemplateKind, TemplatePage, TemplateRepeat, VariableSpec } from "../../types.ts" */

const PAGE_ONLY = new Set(["$page", "$pages", "$first", "$last"]);
const LOOSE_PLACEHOLDER = /\{\s*(\$?[A-Za-z_][\w.$-]*(?:\s*\|\|\s*\$?[A-Za-z_][\w.$-]*)*\s*\|[^{}]*)\}/g;

/** @param {unknown} v @returns {v is Record<string, unknown>} */
const isRecord = (v) => !!v && typeof v === "object" && !Array.isArray(v);

/** @param {unknown} v @returns {v is TemplateRepeat} */
const isRepeat = (v) => isRecord(v) && typeof v.over === "string";

/**
 * Placeholders that look like expressions but do not parse, such as an unknown filter.
 * @param {unknown} text
 * @returns {string[]}
 */
export const brokenPlaceholders = (text) => {
  if (typeof text !== "string") return [];
  return [...text.matchAll(LOOSE_PLACEHOLDER)].filter((m) => !parseExpr(m[1])).map((m) => m[0]);
};

const NUMERIC_OPS = new Set([">", "<", ">=", "<="]);
const EDGES = ["top", "center", "bottom"];

/**
 * @param {unknown} condition
 * @returns {string | null}
 */
const conditionIssue = (condition) => {
  if (condition === undefined) return null;
  const terms = Array.isArray(condition) ? condition : [condition];
  if (!terms.length) return "an empty condition";
  for (const term of terms) {
    if (typeof term !== "string" || !term.trim()) return "a condition term must be text";
    const { lhs, op, rhs } = parseTerm(term);
    if (!parseExpr(lhs)) return `"${term}" is not a condition`;
    if (NUMERIC_OPS.has(op) && (!rhs.trim() || !Number.isFinite(Number(rhs)))) return `"${term}" compares with ${op}, which needs a number`;
  }
  return null;
};

/** @param {string} expr */
const exprPaths = (expr) => parseExpr(expr)?.path.split("||").map((p) => p.trim()) ?? [];

/**
 * The placeholder paths in the string values of an object.
 * @param {unknown} obj
 * @returns {string[]}
 */
const valuePlaceholders = (obj) => (isRecord(obj) ? Object.values(obj).flatMap((v) => placeholdersIn(v)) : []);

/**
 * The paths a set of binds reads.
 * @param {unknown} binds
 * @returns {string[]}
 */
const bindPaths = (binds) => {
  if (!isRecord(binds)) return [];
  return Object.values(binds).flatMap((bind) => exprPaths(typeof bind === "string" ? bind : isRecord(bind) && typeof bind.path === "string" ? bind.path : ""));
};

/**
 * The paths a list of `when` rules reads: conditions and placeholders in set values.
 * @param {unknown} rules
 * @returns {string[]}
 */
const whenPaths = (rules) => (Array.isArray(rules)
  ? rules.flatMap((rule) => (isRecord(rule) ? [...conditionPaths(rule.if), ...valuePlaceholders(rule.set)] : []))
  : []);

/**
 * The paths highlight rules read: what they match, their conditions, and
 * placeholders in their style and set values.
 * @param {unknown} rules
 * @returns {string[]}
 */
const highlightPaths = (rules) => (Array.isArray(rules)
  ? rules.flatMap((rule) => (isRecord(rule)
    ? [...(typeof rule.match === "string" ? exprPaths(rule.match) : []), ...conditionPaths(rule.if), ...valuePlaceholders(rule.style), ...valuePlaceholders(rule.set)]
    : []))
  : []);

/**
 * The paths a layer reads in the scope it fills in: binds, `when` rules,
 * text and highlights. Its condition is read apart, since a repeated layer
 * checks it before it repeats.
 * @param {Layer} layer
 * @returns {string[]}
 */
const valuePaths = (layer) => [
  ...bindPaths(layer.bind),
  ...whenPaths(layer.when),
  ...(layer.type === "text" ? [...placeholdersIn(layer.text), ...(layer.spans ?? []).flatMap((span) => placeholdersIn(span.text)), ...highlightPaths(layer.highlight)] : []),
];

/**
 * @param {unknown} binds
 * @param {(m: string) => void} err
 */
const checkBinds = (binds, err) => {
  if (binds === undefined) return;
  if (!isRecord(binds)) return err("bind must map props to expressions");
  for (const [prop, bind] of Object.entries(binds)) {
    if (RESERVED_BIND_TARGETS.has(prop.split(".")[0])) err(`bind cannot set "${prop}"`);
    const expr = typeof bind === "string" ? bind : isRecord(bind) ? bind.path : undefined;
    if (typeof expr !== "string" || !parseExpr(expr)) err(`bind.${prop}: "${String(expr)}" is not an expression`);
    if (isRecord(bind) && bind.map !== undefined && !isRecord(bind.map)) err(`bind.${prop}: map must be an object`);
  }
};

/**
 * @param {unknown} props
 * @param {string} where
 * @param {(m: string) => void} err
 */
const checkSetProps = (props, where, err) => {
  if (!isRecord(props)) return;
  for (const [prop, value] of Object.entries(props)) {
    if (RESERVED_BIND_TARGETS.has(prop.split(".")[0])) err(`${where} cannot set "${prop}"`);
    for (const broken of brokenPlaceholders(value)) err(`${where}: ${broken} does not parse (unknown filter?)`);
  }
};

/**
 * @param {unknown} rules
 * @param {(m: string) => void} err
 */
const checkWhen = (rules, err) => {
  if (rules === undefined) return;
  if (!Array.isArray(rules)) return err("when must be a list of { if, set } rules");
  rules.forEach((rule, i) => {
    if (!isRecord(rule) || !isRecord(rule.set)) return err(`when[${i}] needs set, the props it sets`);
    if (rule.if === undefined) err(`when[${i}] needs if, the condition it sets them on`);
    const issue = conditionIssue(rule.if);
    if (issue) err(`when[${i}].if: ${issue}`);
    checkSetProps(rule.set, `when[${i}]`, err);
  });
};

/**
 * @param {Layer} layer
 * @param {(m: string) => void} err
 */
const checkHighlight = (layer, err) => {
  const rules = layer.highlight;
  if (rules === undefined) return;
  if (layer.type !== "text") return err("highlight belongs on a text");
  if (!Array.isArray(rules)) return err("highlight must be a list of rules");
  rules.forEach((rule, i) => {
    const at = `highlight[${i}]`;
    if (!isRecord(rule)) return err(`${at} must be an object`);
    if ((rule.lines === undefined) === (rule.match === undefined)) err(`${at} needs one of match or lines`);
    if (rule.match !== undefined && (typeof rule.match !== "string" || !parseExpr(rule.match))) err(`${at}.match must be an expression`);
    if (rule.lines !== undefined && !(["first", "last", "rest"].includes(String(rule.lines)) || (Array.isArray(rule.lines) && rule.lines.every(Number.isInteger))))
      err(`${at}.lines must be first, last, rest or a list of line indexes`);
    if (!isRecord(rule.style)) err(`${at} needs style, the span props it gives`);
    else for (const broken of Object.values(rule.style).flatMap((v) => brokenPlaceholders(v))) err(`${at}.style: ${broken} does not parse (unknown filter?)`);
    if (rule.set !== undefined && !isRecord(rule.set)) err(`${at}.set must be an object`);
    checkSetProps(rule.set, `${at}.set`, err);
    const issue = conditionIssue(rule.if);
    if (issue) err(`${at}.if: ${issue}`);
  });
};

/**
 * A repeat's placement: exactly one of step, slots or spread. A layer that
 * flows in a stack needs none, since the stack places its clones, and
 * neither does a repeat in time.
 * @param {Record<string, unknown>} repeat
 * @param {boolean} stacked
 * @param {(m: string) => void} err
 */
const checkPlace = (repeat, stacked, err) => {
  const place = isRecord(repeat.place) ? repeat.place : null;
  if (repeat.place !== undefined && !place) return err("repeat.place must be an object");
  const modes = place ? ["step", "slots", "spread"].filter((k) => place[k] !== undefined) : [];
  if (!modes.length) {
    if (!stacked) err("repeat.place needs step, slots or spread, or every clone lands on the first");
    return;
  }
  if (modes.length > 1) return err(`repeat.place takes one of step, slots or spread, not ${modes.join(" and ")}`);
  const p = /** @type {Record<string, unknown>} */ (place);
  if (modes[0] === "step") {
    const step = p.step;
    if (!isRecord(step) || (!stacked && ![step.x, step.y].some((v) => Number.isFinite(Number(v)) && Number(v) !== 0)))
      err("repeat.place.step needs an x or a y, or every clone lands on the first");
    if (p.columns !== undefined && (!Number.isInteger(p.columns) || Number(p.columns) < 1)) err("repeat.place.columns must be a whole number from 1");
    return;
  }
  if (modes[0] === "slots") {
    const slots = p.slots;
    if (!Array.isArray(slots) || !slots.length || !slots.every(isRecord)) return err("repeat.place.slots must be a list of { dx, dy, rotation }");
    slots.forEach((slot, i) => {
      for (const key of ["dx", "dy", "rotation"])
        if (slot[key] !== undefined && !Number.isFinite(Number(slot[key]))) err(`repeat.place.slots[${i}].${key} must be a number`);
    });
    return;
  }
  const spread = p.spread;
  if (!isRecord(spread)) return err("repeat.place.spread must be { axis, from, to, at }");
  if (spread.axis !== undefined && !["x", "y"].includes(String(spread.axis))) err("repeat.place.spread.axis must be x or y");
  for (const key of ["from", "to"])
    if (!Number.isFinite(Number(spread[key])) || spread[key] === undefined) err(`repeat.place.spread.${key} must be a number`);
  if (spread.at !== undefined && !(Number(spread.at) >= 0 && Number(spread.at) <= 1)) err("repeat.place.spread.at must be from 0 to 1");
};

/**
 * Markup on one layer checked for shape and grammar.
 * @param {Layer} layer
 * @param {Map<string, Layer>} byId
 * @param {(m: string) => void} err
 */
const checkLayerMarkup = (layer, byId, err) => {
  const issue = conditionIssue(layer.showIf);
  if (issue) err(`showIf: ${issue}`);
  checkBinds(layer.bind, err);
  checkWhen(layer.when, err);
  checkHighlight(layer, err);
  const parent = layer.parentId ? byId.get(layer.parentId) : null;
  if (layer.repeat !== undefined) {
    const repeat = isRecord(layer.repeat) ? layer.repeat : null;
    if (!repeat || typeof repeat.over !== "string" || !repeat.over.split("||").every((part) => isPath(part.trim()))) err("repeat needs `over`, the path of a list");
    else {
      if (repeat.as !== undefined && (typeof repeat.as !== "string" || !/^[A-Za-z_]\w*$/.test(repeat.as))) err("repeat.as must be a plain name");
      for (const key of ["max", "min"])
        if (repeat[key] !== undefined && (!Number.isInteger(repeat[key]) || Number(repeat[key]) < 0)) err(`repeat.${key} must be a whole number`);
      if (repeat.time !== undefined && !["sequence", "split"].includes(String(repeat.time))) err("repeat.time must be sequence or split");
      if (repeat.time === "split" && layer.type === "group") err("repeat.time split cuts one layer's span, so a group's clones run in sequence");
      checkPlace(repeat, (!!parent && isRecord(parent.stack) && isRecord(layer.flow)) || repeat.time !== undefined, err);
    }
  }
  for (const key of ["cycle", "at"])
    if (layer[key] !== undefined && !isRecord(layer[key])) err(`${key} must be an object`);
  if (isRecord(layer.cycle))
    for (const [prop, values] of Object.entries(layer.cycle))
      if (!Array.isArray(values) || !values.length) err(`cycle.${prop} must be a non-empty list`);
  if (isRecord(layer.at))
    for (const key of Object.keys(layer.at))
      if (!/^-?\d+$/.test(key)) err(`at: "${key}" is not a clone index`);
  if (layer.type === "text")
    for (const broken of [...brokenPlaceholders(layer.text), ...(layer.spans ?? []).flatMap((span) => brokenPlaceholders(span.text))])
      err(`${broken} does not parse (unknown filter?)`);
  checkLayout(layer, byId, err);
};

/**
 * `stack`, `flow` and `attach` checked against the page they lay out.
 * @param {Layer} layer
 * @param {Map<string, Layer>} byId
 * @param {(m: string) => void} err
 */
const checkLayout = (layer, byId, err) => {
  if (layer.stack !== undefined) {
    const stack = isRecord(layer.stack) ? layer.stack : null;
    if (layer.type !== "group") err("stack belongs on a group");
    if (!stack) err("stack must be { y, anchor }");
    else {
      if (stack.y !== undefined && !Number.isFinite(Number(stack.y))) err("stack.y must be a number");
      const anchor = stack.anchor;
      if (anchor !== undefined && !["top", "center", "bottom"].includes(String(anchor))) {
        const child = byId.get(String(anchor));
        if (!child || child.parentId !== layer.id) err(`stack.anchor "${anchor}" is not top, center, bottom or one of its children`);
        else if (!isRecord(child.flow)) err(`stack.anchor "${anchor}" names a child outside the flow`);
      }
    }
  }
  if (layer.flow !== undefined)
    if (!isRecord(layer.flow)) err("flow must be an object");
    else
      for (const key of ["before", "after", "charWidth", "leading", "wrap", "height"])
        if (layer.flow[key] !== undefined && !Number.isFinite(Number(layer.flow[key]))) err(`flow.${key} must be a number`);

  if (layer.attach === undefined) return;
  const attach = isRecord(layer.attach) ? layer.attach : null;
  if (!attach || typeof attach.to !== "string" || !attach.to) return err("attach needs to, the id of a layer on the page");
  const target = byId.get(attach.to);
  if (!target) err(`attach.to "${attach.to}" is not a layer on this page`);
  else if (target.id === layer.id) err("a layer cannot attach to itself");
  else {
    const rootOf = (/** @type {Layer} */ l) => (isRepeat(l.repeat) ? l.id : l.parentId && isRepeat(byId.get(l.parentId)?.repeat) ? l.parentId : null);
    const targetRoot = rootOf(target);
    if (targetRoot && targetRoot !== rootOf(layer)) err(`attach.to "${attach.to}" repeats, so only a layer of the same repeat can attach to it`);
    /** @type {Set<string>} */
    const seen = new Set([layer.id]);
    let next = target;
    while (next && isRecord(next.attach)) {
      if (seen.has(next.id)) break;
      seen.add(next.id);
      const to = String(next.attach.to ?? "");
      if (to === layer.id) {
        err(`attach loops back to "${layer.id}"`);
        break;
      }
      next = /** @type {Layer} */ (byId.get(to));
    }
  }
  for (const key of ["edge", "from"])
    if (attach[key] !== undefined && !EDGES.includes(String(attach[key]))) err(`attach.${key} must be top, center or bottom`);
  if (attach.offset !== undefined && !Number.isFinite(Number(attach.offset))) err("attach.offset must be a number");
};

/**
 * A page that references a template checked: the id, the inputs and the
 * output it names, and that it sets no meta of its own. Answers the paths it reads.
 * @param {TemplatePage} page
 * @param {(m: string) => void} err
 * @returns {string[]}
 */
const checkPageRef = (page, err) => {
  const ref = /** @type {Record<string, unknown>} */ (/** @type {unknown} */ (page.template));
  const paths = [];
  if (typeof ref.id !== "string" || !ref.id.trim()) err("template.id must name a template");
  else {
    for (const broken of brokenPlaceholders(ref.id)) err(`template.id: ${broken} does not parse (unknown filter?)`);
    if (!ref.id.includes("{") && !TEMPLATE_ID_RE.test(ref.id)) err(`template.id "${ref.id}" is not a template id`);
    paths.push(...placeholdersIn(ref.id));
  }
  if (typeof ref.inputs === "string") {
    if (!parseExpr(ref.inputs)) err(`template.inputs "${ref.inputs}" is not a path`);
    paths.push(...exprPaths(ref.inputs));
  } else if (isRecord(ref.inputs))
    for (const [key, bind] of Object.entries(ref.inputs)) {
      const expr = typeof bind === "string" ? bind : isRecord(bind) ? bind.path : undefined;
      if (typeof expr !== "string" || !parseExpr(expr)) err(`template.inputs.${key}: "${String(expr)}" is not an expression`);
      else paths.push(...exprPaths(expr));
    }
  else if (ref.inputs !== undefined) err("template.inputs must be a path or a map of expressions");
  if (ref.output !== undefined && (typeof ref.output !== "string" || !ref.output)) err("template.output must name an output");
  if (page.meta?.bind !== undefined || page.meta?.when !== undefined) err("a page that references a template takes its meta from it, so its meta.bind and meta.when do nothing");
  return paths;
};

/**
 * One page of a template checked: its scene, its page markup, then each layer.
 * @param {TemplatePage} page
 * @param {string} where
 * @param {{ carousel: boolean, vars: Map<string, VariableSpec> | null }} ctx
 * @param {{ errors: string[], warnings: string[] }} out
 */
const checkPage = (page, where, { carousel, vars }, out) => {
  /** @param {string} m */
  const err = (m) => out.errors.push(`${where}: ${m}`);
  const scene = validateScene({ ...page, format: FORMAT }, where);
  out.errors.push(...scene.errors);
  out.warnings.push(...scene.warnings);
  const pageIssue = conditionIssue(page.showIf);
  if (pageIssue) err(`showIf: ${pageIssue}`);
  for (const path of conditionPaths(page.showIf))
    if (PAGE_ONLY.has(path)) err(`a page showIf cannot read ${path}, which counts the pages it decides`);
  if (page.repeat !== undefined) {
    const repeat = isRecord(page.repeat) ? page.repeat : null;
    if (!carousel) err("a page repeat needs a carousel output");
    if (!repeat || typeof repeat.over !== "string" || !isPath(repeat.over)) err("the page repeat needs `over`, the path of a list");
    if (repeat?.per !== undefined && (!Number.isInteger(repeat.per) || Number(repeat.per) < 1)) err("the page repeat's per must be a whole number from 1");
  }
  checkBinds(page.meta?.bind, (m) => err(`meta.${m}`));
  checkWhen(page.meta?.when, (m) => err(`meta.${m}`));
  const layers = page.layers ?? [];
  const byId = new Map(layers.map((layer) => [layer.id, layer]));
  /** @param {Layer | null} layer */
  const repeatRoot = (layer) => {
    if (!layer) return null;
    if (isRepeat(layer.repeat)) return layer;
    const parent = layer.parentId ? byId.get(layer.parentId) : null;
    return parent && isRepeat(parent.repeat) ? parent : null;
  };
  /** @param {string} path @param {Layer | null} layer */
  const declared = (path, layer) => {
    if (!vars) return true;
    const repeat = repeatRoot(layer)?.repeat;
    const row = isRepeat(repeat) ? { as: repeat.as || "item", list: vars.get(repeat.over.split("||")[0].trim().split(".")[0]) ?? null } : null;
    return isDeclaredPath(vars, path, row);
  };
  if (isRecord(page.template) && !layers.length)
    for (const path of checkPageRef(page, err)) if (!declared(path, null)) err(`template reads "${path}", which the kind does not declare`);
  const pageRepeat = isRecord(page.repeat) && typeof page.repeat.over === "string" ? page.repeat.over : null;
  if (pageRepeat && !declared(pageRepeat, null)) err(`the page repeats over "${pageRepeat}", which the kind does not declare`);
  for (const path of conditionPaths(page.showIf)) if (!PAGE_ONLY.has(path) && !declared(path, null)) err(`showIf reads "${path}", which the kind does not declare`);
  for (const path of bindPaths(page.meta?.bind)) if (!declared(path, null)) err(`meta.bind reads "${path}", which the kind does not declare`);
  for (const path of whenPaths(page.meta?.when)) if (!declared(path, null)) err(`meta.when reads "${path}", which the kind does not declare`);
  for (const layer of layers) {
    const at = `${where} (${layer.id})`;
    const parent = layer.parentId ? byId.get(layer.parentId) : null;
    checkLayerMarkup(layer, byId, (m) => out.errors.push(`${at}: ${m}`));
    if (parent && isRecord(parent.repeat) && layer.repeat !== undefined) out.errors.push(`${at}: a repeat inside a repeated group is not supported`);
    const repeat = isRepeat(layer.repeat) ? layer.repeat : null;
    if (vars && repeat) {
      const [head, ...fallbacks] = repeat.over.split("||").map((part) => part.trim());
      const list = vars.get(head.split(".")[0]);
      for (const part of [head, ...fallbacks])
        if (!declared(part, null)) out.errors.push(`${at}: repeat over "${part}", which the kind does not declare`);
      if (list && list.type !== "list" && declared(head, null)) out.errors.push(`${at}: repeat over "${head}", which is not a list`);
    }
    for (const path of conditionPaths(layer.showIf))
      if (!declared(path, repeat ? null : layer)) out.errors.push(`${at}: showIf reads "${path}", which the kind does not declare`);
    for (const path of valuePaths(layer))
      if (!declared(path, layer)) out.errors.push(`${at}: reads "${path}", which the kind does not declare`);
  }
};

/**
 * The data keys a document reads anywhere: placeholders, binds, conditions,
 * rules, repeats and page references, each path cut to its first key, and
 * a repeat's alias read as the list it repeats over.
 * @param {TemplateDoc} doc
 * @returns {Set<string>}
 */
export const templateReads = (doc) => {
  /** @type {Set<string>} */
  const out = new Set();
  /** @param {string} path @param {Map<string, string>} [aliases] */
  const add = (path, aliases) => {
    for (const part of path.split("||")) {
      const head = part.trim().split(".")[0];
      if (!head || head.startsWith("$")) continue;
      out.add(aliases?.get(head) ?? head);
    }
  };
  for (const output of Object.values(doc.outputs ?? {}))
    for (const page of output.pages ?? []) {
      conditionPaths(page.showIf).forEach((p) => add(p));
      if (isRecord(page.repeat) && typeof page.repeat.over === "string") add(page.repeat.over);
      bindPaths(page.meta?.bind).forEach((p) => add(p));
      whenPaths(page.meta?.when).forEach((p) => add(p));
      if (isRecord(page.template) && !(page.layers ?? []).length) {
        const ref = /** @type {Record<string, unknown>} */ (/** @type {unknown} */ (page.template));
        placeholdersIn(ref.id).forEach((p) => add(p));
        if (typeof ref.inputs === "string") exprPaths(ref.inputs).forEach((p) => add(p));
        else bindPaths(ref.inputs).forEach((p) => add(p));
      }
      const byId = new Map((page.layers ?? []).map((layer) => [layer.id, layer]));
      for (const layer of page.layers ?? []) {
        const root = isRepeat(layer.repeat) ? layer : layer.parentId ? byId.get(layer.parentId) : null;
        const repeat = root && isRepeat(root.repeat) ? root.repeat : null;
        const aliases = repeat ? new Map([[repeat.as || "item", repeat.over.split("||")[0].trim().split(".")[0]]]) : undefined;
        if (isRepeat(layer.repeat)) layer.repeat.over.split("||").forEach((p) => add(p));
        conditionPaths(layer.showIf).forEach((p) => add(p, aliases));
        valuePaths(layer).forEach((p) => add(p, aliases));
      }
    }
  return out;
};

/**
 * A template document checked against its kind: the manifest, one output
 * per kind output with the right project kind, then every page.
 * @param {TemplateDoc} doc
 * @param {TemplateKind | null} kind
 * @returns {{ errors: string[], warnings: string[] }}
 */
export const validateTemplate = (doc, kind) => {
  /** @type {{ errors: string[], warnings: string[] }} */
  const out = { errors: [], warnings: [] };
  const manifest = doc.manifest;
  if (!isRecord(manifest)) {
    out.errors.push("template.json: not an object");
    return out;
  }
  if (typeof manifest.id !== "string" || !TEMPLATE_ID_RE.test(manifest.id)) out.errors.push(`template.json: id "${manifest.id}" must be lowercase words joined by dashes, with at most one "/"`);
  if (typeof manifest.name !== "string" || !manifest.name.trim()) out.errors.push("template.json: missing name");
  if (typeof manifest.kind !== "string" || !manifest.kind) out.errors.push("template.json: missing kind");
  else if (kind && manifest.kind !== kind.id) out.errors.push(`template.json: kind "${manifest.kind}" is not "${kind.id}"`);
  else if (!kind) out.errors.push(`template.json: no template kind "${manifest.kind}" is registered`);
  const vars = kind ? declaredVariables(kind) : null;
  const specs = kind?.outputs ?? {};
  for (const name of Object.keys(specs))
    if (!doc.outputs?.[name]?.pages?.length) out.errors.push(`${name}: the kind has this output, the template does not`);
  for (const [name, output] of Object.entries(doc.outputs ?? {})) {
    const spec = specs[name];
    if (kind && !spec) {
      out.errors.push(`${name}: the kind "${kind.id}" has no such output`);
      continue;
    }
    const outputKind = spec?.kind ?? output.project?.kind;
    if (spec && output.project?.kind && output.project.kind !== spec.kind) out.errors.push(`${name}/project.json: kind "${output.project.kind}" is not "${spec.kind}"`);
    const pages = output.pages ?? [];
    if (outputKind !== "carousel" && pages.length > 1) out.errors.push(`${name}: a ${outputKind} output has one scene, this one has ${pages.length}`);
    pages.forEach((page, i) => checkPage(page, outputKind === "carousel" ? `${name}/pages.json[${i}]` : `${name}/timeline.json`, { carousel: outputKind === "carousel", vars }, out));
  }
  return out;
};
