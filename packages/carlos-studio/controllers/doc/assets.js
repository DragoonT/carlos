/**
 * The decoded media behind the open document (image bitmaps, GIF frames,
 * video sources) plus the brand-token resolution the preview and the render
 * read: `assets` is the map, reassigned whenever an asset lands or the
 * document closes, so a canvas bound to it redraws.
 */
import { defineMixin } from "@lightstart/light/controller";
import studio from "../studio.js";
import { brandRevision, onRevision } from "../../signals.js";
import { resolveProjectAssetUri } from "../../timeline/ops.js";
import { listAssetSources, listGifSources, listVideoClips, preloadSolidIcons } from "../../clips/index.js";
import { decodeGifAsset } from "../../lib/gif.js";
import { preloadProjectFonts } from "../../fonts/loader.js";
import { brandHash, resolveTokensInScene } from "../../lib/brand-tokens.js";
import { createVideoSource, disposeVideoSource } from "../../render/video-sources.js";
import { getFs } from "./shared.js";
import { fetchLibraryBlob } from "../../render/library-media.js";

/** @import { StudioDocController } from "../controller-types.d.ts" */

/** @import { Timeline, BrandKit } from "../../types.ts" */

/** @param {import("../../types.ts").StudioFs} fs @param {string} slug @param {string} src */
const decodeImageAsset = async (fs, slug, src) => {
  let blob = await fetchLibraryBlob(src);
  if (blob === null && (/^https?:\/\//.test(src) || src.startsWith("/"))) {
    const res = await fetch(src).catch(() => null);
    blob = res?.ok ? await res.blob() : null;
  } else if (blob === null) {
    const uri = resolveProjectAssetUri(slug, src);
    blob = await fs.readFileAsBlob?.(uri);
  }
  if (!blob) return null;
  try { return await createImageBitmap(blob); } catch { return null; }
};

export const docAssets = defineMixin(/** @satisfies {ThisType<StudioDocController>} */ ({
  props: {
    assets: /** @type {Map<string, any>} */ (/** @type {unknown} */ (null)),
    assetsReady: false,
    brandKit: /** @type {BrandKit | null} */ (null),
  },
  _brandHash: "",
  _resolved: /** @type {Timeline | null} */ (null),
  _resolvedFor: /** @type {Timeline | null} */ (null),
  _resolvedKey: "",
  _resolvedPages: /** @type {Timeline[] | null} */ (null),

  connected() {
    this.assets = new Map();
    this.$own(onRevision(brandRevision, () => this.reloadBrand()));
  },

  publishAssets() {
    this.assets = new Map(this.assets);
  },

  async reloadBrand() {
    this.brandKit = await studio.brandKit();
    this._brandHash = brandHash(this.brandKit);
    this._resolved = null;
    if (this.activeTimeline) await this.loadAssets().catch(() => {});
    this.publishAssets();
  },

  /**
   * The scene the canvas draws: brand tokens resolved, and in template mode
   * the sample filled in place.
   * @returns {Timeline | null}
   */
  resolvedTimeline() {
    if (!this.activeTimeline) return null;
    const key = `${this._brandHash || "none"}|${this.templatePreviewKey()}`;
    if (this._resolved && this._resolvedFor === this.activeTimeline && this._resolvedPages === this.pages && this._resolvedKey === key) return this._resolved;
    this._resolved = resolveTokensInScene(this.templatePreviewScene() ?? this.activeTimeline, this.brandKit);
    this._resolvedFor = this.activeTimeline;
    this._resolvedPages = this.pages;
    this._resolvedKey = key;
    return this._resolved;
  },

  async loadAssets() {
    const fs = getFs();
    const tl = this.resolvedTimeline();
    if (!fs || !tl) return;
    await preloadSolidIcons(tl);
    await preloadProjectFonts(tl);
    for (const src of listAssetSources(tl)) {
      if (this.assets.has(src)) continue;
      const bmp = await decodeImageAsset(fs, this.activeSlug, src);
      if (bmp) this.assets.set(src, bmp);
    }
    for (const src of listGifSources(tl)) {
      if (this.assets.has(src)) continue;
      const entry = await decodeGifAsset(fs, this.activeSlug, src);
      if (entry) this.assets.set(src, entry);
    }
    this.assetsReady = true;
    this.publishAssets();
    this.loadVideoAssets();
  },

  async loadVideoAssets() {
    const fs = getFs();
    const tl = this.resolvedTimeline();
    if (!fs || !tl) return;
    for (const vc of listVideoClips(tl)) {
      if (this.assets.has(vc.src)) continue;
      const blob = (await fetchLibraryBlob(vc.src)) ?? (await fs.readFileAsBlob?.(resolveProjectAssetUri(this.activeSlug, vc.src)));
      if (!blob) continue;
      try {
        this.assets.set(vc.src, await createVideoSource(blob));
        this.syncVideos();
        this.publishAssets();
      } catch (e) {
        console.warn("[studio] preview video source failed:", e);
      }
    }
  },

  disposeVideoAssets() {
    for (const entry of this.assets.values())
      if (entry?.type === "video") disposeVideoSource(entry);
  },

  clearAssets() {
    this.disposeVideoAssets();
    for (const bmp of this.assets.values())
      try { bmp.close?.(); } catch {}
    this.assets = new Map();
    this._resolved = null;
    this.assetsReady = false;
  },
}));
