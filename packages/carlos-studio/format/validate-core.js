/**
 * The one validator for the studio/0.1 scene format (see ./SPEC.md). Pure
 * and zero-dep: the vocabulary (layer types, animation/filter ids, fonts,
 * shapes, transitions, easings, media URI prefix) is injected, so the app
 * entry feeds it live registry facts while the Claude-skill CLI feeds it the
 * generated snapshot: one implementation, two shells.
 *
 * A `token:<ns>.<key>|<fallback>` font family (lib/brand-tokens.js) resolves
 * against the active Brand Kit at render time, so it passes the font check
 * without being in FONTS.
 */

/** The on-disk document format id every scene carries. */
export const FORMAT = "studio/0.1";

const ANCHORS = new Set([
  "top-left", "top", "top-right", "left", "center",
  "right", "bottom-left", "bottom", "bottom-right",
]);
const BLEND_MODES = new Set([
  "normal", "source-over", "multiply", "screen", "overlay", "darken", "lighten",
  "color-dodge", "color-burn", "hard-light", "soft-light", "difference",
  "exclusion", "hue", "saturation", "color", "luminosity",
]);
const KF_PROPS = new Set([
  "x", "y", "w", "h", "opacity", "rotation", "scale", "volume", "speed",
  "dx", "dy", "textReveal",
]);
const MASK_TYPES = new Set(["alpha", "luma", "shape"]);
const PROJECT_KINDS = new Set(["video", "image", "carousel", "audio"]);
const AUDIO_EXTENSION = "carlos:audio";

/** @param {unknown} v @returns {v is number} */
const num = (v) => typeof v === "number" && Number.isFinite(v);

/** @param {unknown} v @returns {v is Record<string, unknown>} */
const isObj = (v) => v !== null && typeof v === "object";

/** @param {unknown} v @returns {v is unknown[]} */
const isArr = Array.isArray;

/** @param {unknown} v @returns {v is string} */
const isToken = (v) => typeof v === "string" && v.startsWith("token:");

/** @param {string} s */
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");

/** @returns {{ errors: string[], warnings: string[] }} */
export const makeResult = () => ({ errors: [], warnings: [] });

/**
 * @param {{
 *   LAYER_TYPES: string[], ANIMATION_IDS: string[], FILTER_IDS: string[],
 *   FONTS: string[], SHAPES: string[], TRANSITIONS: string[],
 *   EASING_NAMES?: string[], MEDIA_URI_PREFIX: string,
 * }} facts
 */
export const createValidator = (facts) => {
  const LAYER_TYPES = new Set(facts.LAYER_TYPES);
  const ANIMATION_IDS = new Set(facts.ANIMATION_IDS);
  const FILTER_IDS = new Set(facts.FILTER_IDS);
  const FONTS = new Set(facts.FONTS);
  const SHAPES = new Set(facts.SHAPES);
  const TRANSITIONS = new Set(facts.TRANSITIONS);
  const EASINGS = new Set(facts.EASING_NAMES || []);
  const MEDIA_URI = new RegExp(`^${escapeRe(facts.MEDIA_URI_PREFIX)}`);
  const MEDIA_OR_HTTP = new RegExp(`^(${escapeRe(facts.MEDIA_URI_PREFIX)}|https?://|/(?!/))`);

  /**
   * @param {unknown} box
   * @param {string} where
   * @param {(m: string) => void} err
   * @param {(m: string) => void} warn
   */
  const validateBox = (box, where, err, warn) => {
    if (box == null) return;
    if (!isObj(box)) return err(`${where}: box must be an object`);
    for (const k of ["x", "y"])
      if (!num(box[k])) err(`${where}: box.${k} must be a number (normalized 0–1)`);
    for (const k of ["w", "h"])
      if (box[k] != null && (!num(box[k]) || box[k] < 0)) err(`${where}: box.${k} must be a number >= 0 when present`);
    if (box.anchor != null && !ANCHORS.has(String(box.anchor))) err(`${where}: bad box.anchor "${box.anchor}"`);
    for (const k of ["x", "y"])
      if (num(box[k]) && (box[k] < -0.5 || box[k] > 1.5)) warn(`${where}: box.${k} (${box[k]}) far outside 0–1 (off-canvas)`);
  };

  /**
   * Template markup (SPEC §12) checked for shape. What an expression means is
   * the template validator's to check, against the kind it fills.
   * @param {Record<string, unknown>} node
   * @param {string} where
   * @param {(m: string) => void} err
   */
  const validateMarkup = (node, where, err) => {
    const cond = node.showIf;
    if (cond !== undefined && typeof cond !== "string" && !(isArr(cond) && cond.every((/** @type {unknown} */ t) => typeof t === "string")))
      err(`${where}: showIf must be a condition or a list of them`);
    const bind = node.bind;
    if (bind !== undefined)
      if (!isObj(bind) || isArr(bind)) err(`${where}: bind must map props to expressions`);
      else
        for (const [prop, b] of Object.entries(bind))
          if (typeof b !== "string" && !(isObj(b) && !isArr(b) && (b.path === undefined || typeof b.path === "string")))
            err(`${where}: bind.${prop} must be an expression or { path, map, fallback }`);
    const repeat = node.repeat;
    if (repeat !== undefined && (!isObj(repeat) || typeof repeat.over !== "string" || !repeat.over))
      err(`${where}: repeat needs over, the path of a list`);
    for (const key of ["cycle", "at", "stack", "flow", "attach"])
      if (node[key] !== undefined && (!isObj(node[key]) || isArr(node[key]))) err(`${where}: ${key} must be an object`);
    for (const key of ["when", "highlight"])
      if (node[key] !== undefined && !isArr(node[key])) err(`${where}: ${key} must be a list of rules`);
    if (node.keep !== undefined && typeof node.keep !== "boolean") err(`${where}: keep must be true or false`);
  };

  /**
   * @param {unknown} scene
   * @param {string} [label]
   * @param {{ errors: string[], warnings: string[] }} [out]
   */
  const validateScene = (scene, label = "scene", out = makeResult()) => {
    /** @param {string} m */
    const err = (m) => out.errors.push(m);
    /** @param {string} m */
    const warn = (m) => out.warnings.push(m);
    if (!scene || !isObj(scene)) { err(`${label}: not an object`); return out; }
    if (scene.format !== FORMAT) err(`${label}: format must be "${FORMAT}"`);

    const meta = scene.meta;
    if (!meta || !isObj(meta)) { err(`${label}: missing meta`); return out; }
    const extensions = isObj(scene.extensions) ? scene.extensions : {};
    const audio = isObj(extensions[AUDIO_EXTENSION]) ? /** @type {Record<string, unknown>} */ (extensions[AUDIO_EXTENSION]) : null;
    const isAudio = audio !== null || meta.sampleRate !== undefined;
    if (!num(meta.duration) || meta.duration <= 0) err(`${label}: meta.duration must be a positive number`);
    if (!isAudio)
      for (const k of ["width", "height", "fps"])
        if (!num(meta[k]) || meta[k] <= 0) err(`${label}: meta.${k} must be a positive number`);
    if (meta.sampleRate !== undefined && (!num(meta.sampleRate) || meta.sampleRate <= 0))
      err(`${label}: meta.sampleRate must be a positive number`);
    if (audio !== null) {
      const cuts = audio.cuts;
      if (cuts !== undefined)
        if (!isArr(cuts)) err(`${label}: ${AUDIO_EXTENSION}.cuts must be an array`);
        else cuts.forEach((/** @type {unknown} */ value, /** @type {number} */ ci) => {
          const cut = isObj(value) ? value : null;
          if (!cut || !num(cut.start) || !num(cut.end) || cut.start < 0 || cut.end <= cut.start)
            err(`${label}: ${AUDIO_EXTENSION}.cuts[${ci}] needs numbers with 0 <= start < end (ms)`);
        });
      const noise = audio.noise;
      if (noise !== undefined)
        if (!isObj(noise)) err(`${label}: ${AUDIO_EXTENSION}.noise must be an object`);
        else {
          if (noise.on !== undefined && typeof noise.on !== "boolean") err(`${label}: ${AUDIO_EXTENSION}.noise.on must be true or false`);
          if (noise.strength !== undefined && (!num(noise.strength) || noise.strength < 0 || noise.strength > 1))
            err(`${label}: ${AUDIO_EXTENSION}.noise.strength must be 0 to 1`);
        }
    }
    validateMarkup(scene, label, err);
    if (meta.bind !== undefined || meta.when !== undefined) validateMarkup({ bind: meta.bind, when: meta.when }, `${label}.meta`, err);
    const pageRepeat = scene.repeat;
    if (isObj(pageRepeat) && pageRepeat.per !== undefined && (!Number.isInteger(pageRepeat.per) || Number(pageRepeat.per) < 1))
      err(`${label}: repeat.per must be a whole number from 1`);

    const layers = scene.layers;
    if (!isArr(layers)) { err(`${label}: layers must be an array`); return out; }
    const markers = scene.markers;
    if (markers !== undefined)
      if (!isArr(markers)) err(`${label}: markers must be an array`);
      else markers.forEach((/** @type {unknown} */ m, i) => {
        if (!isObj(m) || typeof m.id !== "string" || !m.id || !num(m.ms) || m.ms < 0) err(`${label}.markers[${i}]: a marker needs a string id and a non-negative ms`);
      });

    /** @type {Set<string>} */
    const ids = new Set();
    const groupIds = new Set(layers
      .filter((/** @type {unknown} */ l) => isObj(l) && l.type === "group")
      .map((/** @type {Record<string, unknown>} */ l) => l.id));
    const allIds = new Set(layers
      .map((/** @type {unknown} */ l) => isObj(l) ? l.id : undefined)
      .filter(Boolean));

    layers.forEach((/** @type {unknown} */ rawLayer, i) => {
      const l = isObj(rawLayer) ? rawLayer : null;
      const where = `${label}.layers[${i}]${l?.id ? ` (${l.id})` : ""}`;
      if (!l) return err(`${where}: not an object`);
      if (!l.id || typeof l.id !== "string") err(`${where}: missing string id`);
      else if (ids.has(l.id)) err(`${where}: duplicate id "${l.id}"`);
      else ids.add(l.id);
      if (!LAYER_TYPES.has(String(l.type))) return err(`${where}: unknown type "${l.type}"`);
      if (l.parentId && !groupIds.has(l.parentId)) warn(`${where}: parentId "${l.parentId}" has no group layer`);
      validateMarkup(l, where, err);
      if (l.type === "group") return;

      if (l.type !== "audio") {
        if (!num(l.start) || l.start < 0) err(`${where}: start must be >= 0 (ms)`);
        if (!num(l.duration) || l.duration <= 0) err(`${where}: duration must be > 0 (ms)`);
        if (num(l.start) && num(l.duration) && l.start + l.duration > Number(meta.duration) + 1)
          warn(`${where}: extends past meta.duration (${l.start + l.duration} > ${meta.duration}); never rendered past the end`);
      }
      validateBox(l.box, where, err, warn);
      if (l.fit != null && !["cover", "contain", "blur-pad"].includes(String(l.fit))) err(`${where}: bad fit "${l.fit}"`);

      if (l.type === "video") {
        const slotBound = !!l.slot;
        if (!slotBound && typeof l.src !== "string") err(`${where}: video needs src (string; "" allowed for placeholder) or a slot`);
        else if (!slotBound && l.src && !MEDIA_URI.test(String(l.src))) err(`${where}: video src must be a ${facts.MEDIA_URI_PREFIX}... URI (https video not supported)`);
        const span = Number(l.out ?? 0) - Number(l.in ?? 0);
        if (l.out != null && l.loopMode !== "boomerang" && span < Number(l.duration || 0))
          warn(`${where}: out - in (${span}) < duration (${l.duration}); the clip holds on its last frame`);
        for (const key of ["transitionIn", "transitionOut"]) {
          const t = isObj(l[key]) ? l[key] : null;
          if (l[key] && !TRANSITIONS.has(String(t?.type))) err(`${where}: ${key}.type "${t?.type}" unknown`);
        }
      }

      if ((l.type === "image" || l.type === "gif") && l.src && !l.slot && !MEDIA_OR_HTTP.test(String(l.src)))
        err(`${where}: ${l.type} src must be ${facts.MEDIA_URI_PREFIX}..., an https URL, or a path the app serves (/...)`);

      if (l.type === "audio") {
        const boundSrc = isObj(l.bind) && !isArr(l.bind) && l.bind.src !== undefined && !l.src;
        if (!boundSrc && (!l.src || !MEDIA_URI.test(String(l.src)))) err(`${where}: audio needs a ${facts.MEDIA_URI_PREFIX}... src`);
        if (!num(l.start) || l.start < 0) err(`${where}: start must be >= 0`);
        const hasSpan = l.out !== undefined || l.in !== undefined;
        if (hasSpan) {
          if ((Number(l.out ?? 0) - Number(l.in ?? 0)) <= 0) err(`${where}: out - in must be > 0`);
        } else if (!num(l.duration) || l.duration <= 0) err(`${where}: audio needs duration > 0 (or out > in)`);
        if (l.trimStart !== undefined && (!num(l.trimStart) || l.trimStart < 0)) err(`${where}: trimStart must be a number >= 0`);
        if (l.gain !== undefined && !num(l.gain)) err(`${where}: gain must be a number`);
        for (const key of ["fadeIn", "fadeOut"])
          if (l[key] !== undefined && (!num(l[key]) || l[key] < 0)) err(`${where}: ${key} must be a number >= 0`);
      }

      if (l.type === "text") {
        if (typeof l.text !== "string" || !l.text.length) err(`${where}: text needs non-empty text`);
        if (l.fontFamily && !isToken(l.fontFamily) && !FONTS.has(String(l.fontFamily))) err(`${where}: unknown font "${l.fontFamily}"`);
        if (/—/.test(String(l.text || ""))) warn(`${where}: em-dash in text (house style: use colon/comma/period)`);
        if (l.textTransform != null && !["none", "uppercase", "lowercase"].includes(String(l.textTransform)))
          err(`${where}: textTransform must be none, uppercase or lowercase`);
        if (l.autoFit != null) {
          const fit = isObj(l.autoFit) ? l.autoFit : null;
          if (!fit) err(`${where}: autoFit must be an object`);
          else {
            if (fit.maxLines != null && (!Number.isInteger(fit.maxLines) || Number(fit.maxLines) < 0)) err(`${where}: autoFit.maxLines must be a whole number >= 0`);
            if (fit.minSize != null && (!num(fit.minSize) || fit.minSize <= 0)) err(`${where}: autoFit.minSize must be a positive number`);
            if (fit.sizes != null && (!isArr(fit.sizes) || fit.sizes.some((/** @type {unknown} */ n) => !num(n) || Number(n) <= 0)))
              err(`${where}: autoFit.sizes must be positive numbers`);
          }
        }
        if (l.spans != null)
          if (!isArr(l.spans) || !l.spans.length) err(`${where}: spans must be a non-empty array when present`);
          else l.spans.forEach((/** @type {unknown} */ rawSpan, /** @type {number} */ si) => {
            const s = isObj(rawSpan) ? rawSpan : null;
            if (typeof s?.text !== "string") err(`${where}: spans[${si}] needs string text`);
            if (s?.fontFamily && !isToken(s.fontFamily) && !FONTS.has(String(s.fontFamily))) err(`${where}: spans[${si}] unknown font "${s.fontFamily}"`);
          });
      }

      if (l.type === "captions")
        if (!isArr(l.pages) || !l.pages.length) err(`${where}: captions need a non-empty pages[]`);
        else l.pages.forEach((/** @type {unknown} */ rawPage, /** @type {number} */ pi) => {
          const p = isObj(rawPage) ? rawPage : null;
          if (!num(p?.start) || !num(p?.end) || p.end <= p.start) err(`${where}: pages[${pi}] needs numeric start < end (ms, clip-relative)`);
          if (!isArr(p?.words) || !p.words.length) err(`${where}: pages[${pi}] needs words[]`);
        });

      if (l.type === "shape" && l.shape && !SHAPES.has(String(l.shape))) err(`${where}: unknown shape "${l.shape}"`);
      if (l.type === "scene")
        if (!l.scene || !isObj(l.scene)) err(`${where}: nested scene needs a scene object`);
        else validateScene(l.scene, `${where}.scene`, out);

      for (const rawAnim of /** @type {unknown[]} */ (l.animations) || []) {
        const a = isObj(rawAnim) ? rawAnim : null;
        if (!ANIMATION_IDS.has(String(a?.presetId))) err(`${where}: unknown animation presetId "${a?.presetId}"`);
        const r = a?.range;
        const okRange = ["in", "out", "ambient"].includes(String(r)) || (r != null && isObj(r) && num(r.start) && num(r.duration) && r.duration > 0);
        if (!okRange) err(`${where}: animation range must be in|out|ambient or {start,duration}`);
        const params = isObj(a?.params) ? a.params : null;
        if (params?.duration != null && Number(params.duration) <= 0) err(`${where}: animation duration must be > 0 (omit the animation instead)`);
      }
      for (const rawFilter of /** @type {unknown[]} */ (l.filters) || []) {
        const f = isObj(rawFilter) ? rawFilter : null;
        if (!FILTER_IDS.has(String(f?.id))) err(`${where}: unknown filter id "${f?.id}"`);
      }

      if (l.blend != null && l.blend !== "" && !BLEND_MODES.has(String(l.blend))) err(`${where}: unknown blend mode "${l.blend}"`);

      if (l.mask != null)
        if (!isObj(l.mask)) err(`${where}: mask must be an object`);
        else {
          const mask = l.mask;
          if (!MASK_TYPES.has(String(mask.type))) err(`${where}: mask.type must be alpha|luma|shape`);
          if (mask.source != null && !allIds.has(mask.source)) err(`${where}: mask.source "${mask.source}" matches no layer id`);
          if (mask.source === l.id) err(`${where}: mask.source cannot be the layer itself`);
        }

      for (const rawEffect of /** @type {unknown[]} */ (l.effects) || []) {
        const e = isObj(rawEffect) ? rawEffect : null;
        if (!e?.id || typeof e.id !== "string") err(`${where}: effect needs a string id`);
      }

      for (const [ki, rawKf] of (/** @type {unknown[]} */ (l.keyframes) || []).entries()) {
        const kf = isObj(rawKf) ? rawKf : null;
        const kw = `${where}.keyframes[${ki}]`;
        if (!kf?.prop || typeof kf.prop !== "string") { err(`${kw}: needs a string prop`); continue; }
        if (!KF_PROPS.has(kf.prop) && !/^(effects|filters)\[\d+\]\./.test(kf.prop))
          warn(`${kw}: prop "${kf.prop}" not a known animatable property`);
        if (!isArr(kf.channel) || !kf.channel.length) { err(`${kw}: needs a non-empty channel[]`); continue; }
        let prevT = -Infinity;
        kf.channel.forEach((/** @type {unknown} */ rawPoint, /** @type {number} */ j) => {
          const k = isObj(rawPoint) ? rawPoint : null;
          if (!num(k?.t) || k.t < 0) err(`${kw}.channel[${j}]: t must be a number >= 0`);
          else if (k.t < prevT) err(`${kw}.channel[${j}]: t must be non-decreasing`);
          else prevT = k.t;
          if (!num(k?.value)) err(`${kw}.channel[${j}]: value must be a number`);
          if (k?.easing != null && EASINGS.size && !EASINGS.has(String(k.easing))) warn(`${kw}.channel[${j}]: unknown easing "${k.easing}"`);
          if (k?.bezier != null && (!isArr(k.bezier) || k.bezier.length !== 4 || !k.bezier.every(num)))
            err(`${kw}.channel[${j}]: bezier must be 4 numbers`);
        });
      }
    });

    for (const rawFilter of /** @type {unknown[]} */ (scene.filters) || []) {
      const f = isObj(rawFilter) ? rawFilter : null;
      if (!FILTER_IDS.has(String(f?.id))) err(`${label}: unknown scene filter id "${f?.id}"`);
    }

    const bg = scene.beatGrid;
    if (bg != null)
      if (!isObj(bg)) err(`${label}: beatGrid must be an object`);
      else {
        if (bg.bpm != null && (!num(bg.bpm) || bg.bpm <= 0)) err(`${label}: beatGrid.bpm must be > 0`);
        if (bg.beats != null && (!isArr(bg.beats) || !bg.beats.every(num))) err(`${label}: beatGrid.beats must be numbers`);
      }

    return out;
  };

  /**
   * @param {unknown} project
   * @param {{ errors: string[], warnings: string[] }} [out]
   */
  const validateProject = (project, out = makeResult()) => {
    /** @param {string} m */
    const err = (m) => out.errors.push(m);
    if (!project || !isObj(project)) { err("project.json: not an object"); return out; }
    if (!project.slug) err("project.json: missing slug");
    if (!project.name) err("project.json: missing name");
    if (project.kind && !PROJECT_KINDS.has(String(project.kind))) err(`project.json: bad kind "${project.kind}"`);
    return out;
  };

  return { makeResult, validateScene, validateProject };
};
