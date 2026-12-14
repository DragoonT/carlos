/**
 * Lottie asset decoding for the studio renderer. lottie-web's CANVAS renderer would not paint to
 * an offscreen canvas in our render loop, so we drive its SVG renderer instead and rasterize each
 * frame's SVG to an ImageBitmap up front (vector SVG always rasterizes via an <img>). The result is
 * a frame-addressable entry: `lottieFrameAt(entry, localT)` (`lib/lottie.js`) returns the bitmap
 * for the clip-local time: works identically in preview and export.
 *
 * lottie-web (a CDN/esm.sh module) is lazy-loaded only in the browser at render time, kept out of
 * the static import graph so the Node-side MCP/validator chain never ESM-loads an `https://` URL.
 */
/**
 * @type {Promise<{
 *   loadAnimation: (opts: {
 *     container: HTMLElement,
 *     renderer: string,
 *     loop: boolean,
 *     autoplay: boolean,
 *     animationData: unknown,
 *     rendererSettings?: { preserveAspectRatio?: string },
 *   }) => {
 *     isLoaded?: boolean,
 *     totalFrames?: number,
 *     frameRate?: number,
 *     addEventListener: (event: string, cb: () => void) => void,
 *     goToAndStop: (frame: number, isFrame: boolean) => void,
 *     destroy: () => void,
 *   },
 * } | undefined> | null}
 */
let _lottiePromise = null;
const getLottie = () => (_lottiePromise ||= import("../vendor/lottie-web.js").then((m) => m.default));

/** @param {SVGElement} svgEl @param {number} w @param {number} h */
const svgToBitmap = async (svgEl, w, h) => {
  const clone = /** @type {SVGElement} */ (svgEl.cloneNode(true));
  clone.setAttribute("width", String(w));
  clone.setAttribute("height", String(h));
  const str = new XMLSerializer().serializeToString(clone);
  const url = URL.createObjectURL(new Blob([str], { type: "image/svg+xml" }));
  try {
    const img = await new Promise((res, rej) => {
      const i = new Image();
      i.onload = () => res(i);
      i.onerror = rej;
      i.src = url;
    });
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    /** @type {CanvasRenderingContext2D} */ (c.getContext("2d")).drawImage(/** @type {any} */ (img), 0, 0, w, h);
    return await createImageBitmap(c);
  } catch { return null; }
  finally { URL.revokeObjectURL(url); }
};

/**
 * Build a frame-addressable Lottie entry from parsed animation JSON.
 * @param {{ w?: number, h?: number, op?: number, ip?: number, fr?: number, [k: string]: unknown }} json parsed Lottie animation data (the .json file contents)
 * @returns {Promise<{type:"lottie", w:number, h:number, totalFrames:number, frameRate:number, frames:ImageBitmap[], painted:boolean} | null>}
 */
export const decodeLottieAsset = async (json) => {
  if (!json || typeof json !== "object" || typeof document === "undefined") return null;
  let container = null;
  try {
    const lottie = await getLottie();
    if (!lottie?.loadAnimation) { console.warn("[studio/lottie] vendor module has no loadAnimation"); return null; }
    const w = json.w || 512, h = json.h || 512;
    container = document.createElement("div");
    container.style.cssText = `position:fixed;left:-99999px;top:0;width:${w}px;height:${h}px;pointer-events:none;`;
    document.body.appendChild(container);
    const anim = lottie.loadAnimation({
      container,
      renderer: "svg",
      loop: false,
      autoplay: false,
      animationData: json,
      rendererSettings: { preserveAspectRatio: "xMidYMid meet" },
    });
    await new Promise((resolve) => {
      if (anim.isLoaded) return resolve(undefined);
      anim.addEventListener("DOMLoaded", () => resolve(undefined));
      setTimeout(() => resolve(undefined), 200);
    });
    const svgEl = container.querySelector("svg");
    const totalFrames = anim.totalFrames || Math.max(1, Math.round(((json.op || 0) - (json.ip || 0))));
    const frameRate = anim.frameRate || json.fr || 30;
    const cap = Math.min(Math.max(1, Math.round(totalFrames)), 120);
    const frames = [];
    if (svgEl)
      for (let f = 0; f < cap; f++) {
        anim.goToAndStop(f, true);
        const bmp = await svgToBitmap(svgEl, w, h);
        if (bmp) frames.push(bmp);
      }
    try { anim.destroy(); } catch { }
    container.remove();
    container = null;
    const painted = frames.length > 0;
    if (!painted) console.warn("[studio/lottie] SVG rasterization produced no frames");
    return { type: "lottie", w, h, totalFrames, frameRate, frames, painted };
  } catch (e) {
    try { container?.remove(); } catch { }
    console.warn("[studio/lottie] decode failed:", e instanceof Error ? e.message : e);
    return null;
  }
};

/**
 * Free a decoded Lottie entry's frame bitmaps (anim/container are disposed during decode).
 * @param {{ frames?: ImageBitmap[] } | null | undefined} entry
 */
export const destroyLottie = (entry) => {
  try { for (const f of entry?.frames || []) f.close?.(); } catch { }
};
