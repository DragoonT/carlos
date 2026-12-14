/**
 * WebGL2 effect pass (studio/0.1). GPU fragment-shader effects that the cheap CSS `filters[]`
 * can't do: parametric color grading, chroma-key, vignette, grain, duotone, sharpen. Runs on the
 * Canvas2D output (whole scene or a single layer) as a ping-pong shader chain and returns a canvas
 * the caller draws back: so it sits behind the same `renderFrame` seam and **preview == export**.
 *
 * Hand-rolled WebGL2, no deps. A single offscreen context + canvas is reused across frames. Effects
 * are declared as `{ id, params }`; unknown ids are skipped (additive → off-by-default, parity-safe).
 * Effect params are keyframe-able via `effects[i].<param>` (resolved upstream by keyframes.js).
 */

/** @type {WebGL2RenderingContext | null} */
let _gl = null;
/** @type {HTMLCanvasElement | null} */
let _canvas = null;
let _warnedNoGL = false;
const _programs = new Map();
/** @type {WebGLFramebuffer | null} */
let _fboA = null;
/** @type {WebGLFramebuffer | null} */
let _fboB = null;
/** @type {WebGLTexture | null} */
let _texA = null;
/** @type {WebGLTexture | null} */
let _texB = null;
/** @type {WebGLTexture | null} */
let _srcTex = null;
/** @type {WebGLVertexArrayObject | null} */
let _vao = null;
let _fbDim = { w: 0, h: 0 };

const VERT = `#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main(){ v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }`;

const FRAG_HEAD = `#version 300 es
precision highp float;
in vec2 v_uv;
uniform sampler2D u_tex;
uniform vec2 u_texel;
out vec4 fragColor;`;

const EFFECTS = /** @type {Record<string, { uniforms: string[], defaults: Record<string, number>, body: string }>} */ ({
  "color-grade": {
    uniforms: ["exposure", "brightness", "contrast", "saturation", "temperature", "tint", "vibrance"],
    defaults: { exposure: 0, brightness: 0, contrast: 0, saturation: 0, temperature: 0, tint: 0, vibrance: 0 },
    body: `
      uniform float exposure, brightness, contrast, saturation, temperature, tint, vibrance;
      void main(){
        vec4 c = texture(u_tex, v_uv);
        vec3 col = c.rgb;
        col *= pow(2.0, exposure);
        col += brightness;
        col += vec3(temperature * 0.1, tint * 0.1, -temperature * 0.1);
        col = (col - 0.5) * (1.0 + contrast) + 0.5;
        float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
        col = mix(vec3(l), col, 1.0 + saturation);
        float mx = max(col.r, max(col.g, col.b));
        float mn = min(col.r, min(col.g, col.b));
        float sat = mx - mn;
        col = mix(vec3(dot(col, vec3(0.2126, 0.7152, 0.0722))), col, 1.0 + vibrance * (1.0 - sat));
        fragColor = vec4(clamp(col, 0.0, 1.0), c.a);
      }`,
  },
  "chroma-key": {
    uniforms: ["keyR", "keyG", "keyB", "similarity", "smoothness", "spill"],
    defaults: { keyR: 0, keyG: 1, keyB: 0, similarity: 0.4, smoothness: 0.1, spill: 0.1 },
    body: `
      uniform float keyR, keyG, keyB, similarity, smoothness, spill;
      void main(){
        vec4 c = texture(u_tex, v_uv);
        vec3 key = vec3(keyR, keyG, keyB);
        float d = distance(c.rgb, key);
        float a = smoothstep(similarity, similarity + smoothness + 0.0001, d);
        vec3 col = c.rgb;
        float g = (col.g - max(col.r, col.b));
        if (g > 0.0) col.g -= g * spill;
        fragColor = vec4(col, c.a * a);
      }`,
  },
  "vignette": {
    uniforms: ["amount", "radius", "softness"],
    defaults: { amount: 0.5, radius: 0.75, softness: 0.45 },
    body: `
      uniform float amount, radius, softness;
      void main(){
        vec4 c = texture(u_tex, v_uv);
        float d = distance(v_uv, vec2(0.5));
        float v = smoothstep(radius, radius - softness - 0.0001, d);
        fragColor = vec4(c.rgb * mix(1.0, v, amount), c.a);
      }`,
  },
  "grain": {
    uniforms: ["amount", "seed"],
    defaults: { amount: 0.08, seed: 0 },
    body: `
      uniform float amount, seed;
      float rand(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + seed) * 43758.5453); }
      void main(){
        vec4 c = texture(u_tex, v_uv);
        float n = rand(v_uv) - 0.5;
        fragColor = vec4(clamp(c.rgb + n * amount, 0.0, 1.0), c.a);
      }`,
  },
  "duotone": {
    uniforms: ["darkR", "darkG", "darkB", "lightR", "lightG", "lightB", "amount"],
    defaults: { darkR: 0.05, darkG: 0.03, darkB: 0.2, lightR: 1, lightG: 0.85, lightB: 0.3, amount: 1 },
    body: `
      uniform float darkR, darkG, darkB, lightR, lightG, lightB, amount;
      void main(){
        vec4 c = texture(u_tex, v_uv);
        float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
        vec3 duo = mix(vec3(darkR, darkG, darkB), vec3(lightR, lightG, lightB), l);
        fragColor = vec4(mix(c.rgb, duo, amount), c.a);
      }`,
  },
  "sharpen": {
    uniforms: ["amount"],
    defaults: { amount: 0.5 },
    body: `
      uniform float amount;
      void main(){
        vec4 c = texture(u_tex, v_uv);
        vec3 sum = c.rgb * (1.0 + 4.0 * amount);
        sum -= texture(u_tex, v_uv + vec2(u_texel.x, 0.0)).rgb * amount;
        sum -= texture(u_tex, v_uv - vec2(u_texel.x, 0.0)).rgb * amount;
        sum -= texture(u_tex, v_uv + vec2(0.0, u_texel.y)).rgb * amount;
        sum -= texture(u_tex, v_uv - vec2(0.0, u_texel.y)).rgb * amount;
        fragColor = vec4(clamp(sum, 0.0, 1.0), c.a);
      }`,
  },
});

/** Effect ids this pass understands (for the validator / UI). */
export const EFFECT_IDS = Object.keys(EFFECTS);

/**
 * @param {string} key
 * @param {string} label
 * @param {number} min
 * @param {number} max
 * @param {number} step
 * @param {number} def
 * @param {string} [suffix]
 */
const r = (key, label, min, max, step, def, suffix) => ({ key, label, min, max, step, default: def, suffix });

/**
 * UI metadata for the props-panel effect pickers (label, icon, slider params). Kept separate from
 * the render-critical EFFECTS so adding controls never risks the shader pipeline. Color-valued
 * params (chroma key color, duotone colors) keep their defaults for v1: only numeric params here.
 */
export const EFFECT_UI = /** @type {Record<string, { label: string, icon: string, params: Array<{ key: string, label: string, min: number, max: number, step: number, default: number, suffix?: string }> }>} */ ({
  "color-grade": { label: "Color grade", icon: "palette", params: [
    r("exposure", "Exposure", -2, 2, 0.01, 0), r("brightness", "Brightness", -0.5, 0.5, 0.01, 0),
    r("contrast", "Contrast", -1, 1, 0.01, 0), r("saturation", "Saturation", -1, 1, 0.01, 0),
    r("temperature", "Temperature", -1, 1, 0.01, 0), r("tint", "Tint", -1, 1, 0.01, 0),
    r("vibrance", "Vibrance", -1, 1, 0.01, 0),
  ] },
  "chroma-key": { label: "Chroma key", icon: "wand-2", params: [
    r("similarity", "Similarity", 0, 1, 0.01, 0.4), r("smoothness", "Smoothness", 0, 0.5, 0.01, 0.1),
    r("spill", "Spill removal", 0, 1, 0.01, 0.1),
  ] },
  "vignette": { label: "Vignette", icon: "circle", params: [
    r("amount", "Amount", 0, 1, 0.01, 0.5), r("radius", "Radius", 0, 1.2, 0.01, 0.75),
    r("softness", "Softness", 0, 1, 0.01, 0.45),
  ] },
  "grain": { label: "Film grain", icon: "grip", params: [r("amount", "Amount", 0, 0.5, 0.01, 0.08)] },
  "duotone": { label: "Duotone", icon: "contrast", params: [r("amount", "Amount", 0, 1, 0.01, 1)] },
  "sharpen": { label: "Sharpen", icon: "triangle", params: [r("amount", "Amount", 0, 2, 0.01, 0.5)] },
});

/** Look up an effect's UI metadata by id (or null). @param {string} id */
export const getEffect = (id) => EFFECT_UI[id] ? { id, ...EFFECT_UI[id] } : null;
/** All effects with UI metadata, for the picker. */
export const EFFECT_LIST = Object.keys(EFFECT_UI).map((id) => ({ id, ...EFFECT_UI[id] }));
/** Default param values for a freshly-added effect. @param {string} id */
export const effectDefaultParams = (id) => {
  const out = /** @type {Record<string, number>} */ ({});
  for (const p of EFFECT_UI[id]?.params || []) out[p.key] = p.default;
  return out;
};

const ensureGL = () => {
  if (_gl) return _gl;
  if (typeof document === "undefined") return null;
  _canvas = document.createElement("canvas");
  _gl = _canvas.getContext("webgl2", { premultipliedAlpha: false, preserveDrawingBuffer: true });
  if (!_gl) return null;
  const gl = _gl;
  _vao = gl.createVertexArray();
  gl.bindVertexArray(_vao);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  return gl;
};

/**
 * @param {WebGL2RenderingContext} gl
 * @param {string} src
 * @param {number} type
 */
const compile = (gl, src, type) => {
  const sh = /** @type {WebGLShader} */ (gl.createShader(type));
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.warn("[studio/gl] shader error:", gl.getShaderInfoLog(sh));
    gl.deleteShader(sh);
    return null;
  }
  return sh;
};

/**
 * @param {WebGL2RenderingContext} gl
 * @param {string} id
 */
const getProgram = (gl, id) => {
  if (_programs.has(id)) return _programs.get(id);
  const def = EFFECTS[id];
  const vs = compile(gl, VERT, gl.VERTEX_SHADER);
  const fs = compile(gl, FRAG_HEAD + def.body, gl.FRAGMENT_SHADER);
  if (!vs || !fs) { _programs.set(id, null); return null; }
  const prog = /** @type {WebGLProgram} */ (gl.createProgram());
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.bindAttribLocation(prog, 0, "a_pos");
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.warn("[studio/gl] link error:", gl.getProgramInfoLog(prog));
    _programs.set(id, null);
    return null;
  }
  const uniforms = /** @type {Record<string, WebGLUniformLocation | null>} */ ({});
  for (const u of [...def.uniforms, "u_tex", "u_texel"]) uniforms[u] = gl.getUniformLocation(prog, u);
  const entry = { prog, uniforms, def };
  _programs.set(id, entry);
  return entry;
};

/**
 * @param {WebGL2RenderingContext} gl
 * @param {number} w
 * @param {number} h
 */
const makeTex = (gl, w, h) => {
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return tex;
};

/**
 * @param {WebGL2RenderingContext} gl
 * @param {number} w
 * @param {number} h
 */
const ensureTargets = (gl, w, h) => {
  if (_fbDim.w === w && _fbDim.h === h && _fboA) return;
  _texA = makeTex(gl, w, h); _texB = makeTex(gl, w, h); _srcTex = _srcTex || gl.createTexture();
  _fboA = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, _fboA);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, _texA, 0);
  _fboB = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, _fboB);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, _texB, 0);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  _fbDim = { w, h };
};

/**
 * Run a GL effect chain over `srcCanvas` and return the WebGL canvas with the result (same dims).
 * Returns `srcCanvas` unchanged if WebGL2 is unavailable or no effect is recognized.
 * @param {HTMLCanvasElement|OffscreenCanvas} srcCanvas
 * @param {Array<{id:string, params?:Record<string, number>}>} effects
 * @param {{width:number,height:number}} meta
 * @param {number} [t] frame time (ms): seeds time-varying effects (grain)
 * @returns {HTMLCanvasElement|OffscreenCanvas}
 */
export const applyEffects = (srcCanvas, effects, meta, t = 0) => {
  const list = (effects || []).filter((e) => e && EFFECTS[e.id]);
  if (!list.length) return srcCanvas;
  const gl = ensureGL();
  if (!gl) {
    if (!_warnedNoGL) { console.warn("[studio/gl] WebGL2 unavailable; effects skipped"); _warnedNoGL = true; }
    return srcCanvas;
  }
  const w = meta.width, h = meta.height;
  const canvas = /** @type {HTMLCanvasElement} */ (_canvas);
  if (canvas.width !== w) canvas.width = w;
  if (canvas.height !== h) canvas.height = h;
  ensureTargets(gl, w, h);
  gl.bindVertexArray(_vao);
  gl.disable(gl.BLEND);
  gl.viewport(0, 0, w, h);

  gl.bindTexture(gl.TEXTURE_2D, _srcTex);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, srcCanvas);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);

  let inputTex = _srcTex;
  let pingFbo = _fboA, pingTex = _texA, pongFbo = _fboB, pongTex = _texB;
  list.forEach((effect, i) => {
    const entry = getProgram(gl, effect.id);
    if (!entry) return;
    const last = i === list.length - 1;
    gl.bindFramebuffer(gl.FRAMEBUFFER, last ? null : pingFbo);
    gl.useProgram(entry.prog);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, inputTex);
    gl.uniform1i(entry.uniforms.u_tex, 0);
    if (entry.uniforms.u_texel) gl.uniform2f(entry.uniforms.u_texel, 1 / w, 1 / h);
    const params = { ...entry.def.defaults, ...(effect.params || {}) };
    if ("seed" in entry.def.defaults && (effect.params?.seed == null)) params.seed = (t % 1000) / 1000;
    for (const u of entry.def.uniforms) {
      const loc = entry.uniforms[u];
      if (loc != null) gl.uniform1f(loc, Number(params[u]) || 0);
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    inputTex = pingTex;
    [pingFbo, pongFbo] = [pongFbo, pingFbo];
    [pingTex, pongTex] = [pongTex, pingTex];
  });
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return canvas;
};

export default { applyEffects, EFFECT_IDS };
