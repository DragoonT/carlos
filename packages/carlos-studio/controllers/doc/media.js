/**
 * Document operations over a clip's source media that reach past the
 * timeline: reading a library asset's transcript to build a captions clip,
 * rebuilding an existing captions clip's pages from it, and extracting a
 * video's audio into the library as an aligned track. The transcript reads and
 * the import go through the host library; this fragment owns the busy flags, the
 * timeline writes and the notifications.
 */
import { defineMixin } from "@lightstart/light/controller";
import { library } from "../library.js";
import { open } from "../../uri.js";
import { captionsClipForMediaClip, pagesForWindow } from "../../lib/captions-build.js";
import { findClipObj, getFs, notify } from "./shared.js";

/** @import { StudioDocController } from "../controller-types.d.ts" */

/** @import { Layer, CaptionsClip, CaptionPage } from "../../types.ts" */

/** @param {unknown} e */
const errorText = (e) => String(e instanceof Error ? e.message : e);

export const docMedia = defineMixin(/** @satisfies {ThisType<StudioDocController>} */ ({
  props: {
    captionsBusy: false,
    detachingAudio: false,
  },

  /** @param {Layer} clip */
  async generateCaptions(clip) {
    const { src } = /** @type {{ src?: string }} */ (clip);
    if (!src || this.captionsBusy) return;
    this.captionsBusy = true;
    try {
      const hash = library.libraryHashFromUri(src);
      if (!hash) throw new Error("Captions need a library asset as the clip source.");
      const transcript = /** @type {{ words?: Array<{ text: string, start: number, end: number }> } | null} */ (await library.readTranscript(hash));
      if (!transcript?.words?.length) {
        open(`library://asset/${hash}`);
        notify({ title: "No transcript yet", body: "Opened the asset. Run Transcribe there first, then generate captions.", level: "warn" });
        return;
      }
      const captions = captionsClipForMediaClip(clip, /** @type {{ words: Array<{ text: string, start: number, end: number }> }} */ (transcript), { sourceHash: hash });
      if (!captions) throw new Error("No transcript words fall inside this clip's window.");
      this.addClip({ type: "captions", clip: captions });
      notify({ title: "Captions added", body: `${captions.pages.length} caption pages, karaoke style. Tweak in the Properties panel.` });
    } catch (e) {
      notify({ title: "Generate captions failed", body: errorText(e), level: "error" });
    } finally {
      this.captionsBusy = false;
    }
  },

  /** @param {CaptionsClip} clip */
  async regenerateCaptions(clip) {
    const src = clip?.source;
    if (!src?.hash) return;
    const transcript = /** @type {{ words: Array<{ text: string, start: number, end: number }> } | null} */ (await library.readTranscript(src.hash));
    const pages = transcript ? pagesForWindow(transcript, src.inMs, src.windowMs) : null;
    if (!pages) return void notify({ title: "Regenerate failed", body: "The source transcript is missing or empty.", level: "warn" });
    this.setCaptionPages(clip.id, pages);
    notify({ title: "Captions regenerated", body: `${pages.length} pages rebuilt from the transcript.` });
  },

  /** @param {string} id @param {CaptionPage[]} pages */
  setCaptionPages(id, pages) {
    const clip = findClipObj(this.activeTimeline, id);
    if (!clip) return;
    const sorted = [...pages].sort((a, b) => a.start - b.start);
    const lastEnd = sorted.length ? Math.max(...sorted.map((p) => p.end)) : 0;
    /** @type {Partial<CaptionsClip>} */
    const patch = { pages: sorted };
    if (lastEnd > (clip.duration || 0)) patch.duration = lastEnd;
    return this.updateClip(id, patch);
  },

  /** @param {Layer} clip */
  async detachAudio(clip) {
    const fs = getFs();
    const { src, in: inMs = 0 } = /** @type {{ src?: string, in?: number }} */ (clip);
    if (!fs || typeof src !== "string" || this.detachingAudio) return;
    this.detachingAudio = true;
    try {
      const blob = await fs.readFileAsBlob(src);
      if (!blob) throw new Error("Could not read the video source.");
      const { extractAudioBlob } = await import("../../lib/audio-extract.js");
      const { blob: audioBlob, ext } = await extractAudioBlob(blob, { format: "m4a" });
      const entry = await library.importToLibrary({
        blob: audioBlob,
        name: `audio-${Date.now()}.${ext}`,
        metadata: {
          title: "Detached audio",
          kind: "audio",
          derivedFrom: [library.libraryHashFromUri(src)].filter(Boolean),
          derivedVia: "extract-audio",
        },
      });
      await this.addClipsAt([{
        uri: entry.uri,
        kind: "audio",
        ext,
        patch: { start: clip.start, duration: clip.duration, in: inMs, out: inMs + (clip.duration || 0) },
      }], clip.start);
      notify({ title: "Audio detached", body: "Extracted to the library and added as an aligned track." });
    } catch (e) {
      notify({ title: "Detach audio failed", body: errorText(e), level: "error" });
    } finally {
      this.detachingAudio = false;
    }
  },
}));
