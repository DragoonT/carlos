/**
 * @file The Video e2e's episode: a real 48 s video with sound and a 48 s sound,
 * both made by GStreamer in a temporary home, scanned into a real Library with
 * the episode's transcript, and a Video project whose clips point at the
 * library items by the addresses Video maps to their hashes.
 */
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Library } from "../../src/library.ts";

export const FORMAT = "studio/0.1";

export const EPISODE_WORDS = [
  ["Welcome", 0.4, 0.8], ["to", 0.85, 1.0], ["the", 1.05, 1.2], ["demo.", 1.25, 1.8],
  ["Now", 2.1, 2.4], ["we", 2.45, 2.55], ["start", 2.6, 3.0], ["here.", 3.05, 3.5],
  ["Here", 3.8, 4.1], ["is", 4.15, 4.3], ["the", 4.35, 4.5], ["result.", 4.55, 5.1],
  ["It", 5.4, 5.6], ["works", 5.65, 6.05], ["well.", 6.1, 6.6], ["Everything", 6.9, 7.4],
  ["is", 7.45, 7.6], ["done.", 7.9, 8.4], ["and", 8.7, 8.9], ["checked.", 8.95, 9.5],
  ["That", 9.7, 9.85], ["all.", 9.9, 10.1], ["Um,", 11.0, 11.3], ["so", 11.3, 11.6],
  ["we", 11.9, 12.1], ["write", 12.15, 12.6], ["HTML.", 12.65, 13.1], ["With", 13.4, 13.7],
  ["careful", 13.75, 14.2], ["markup", 14.25, 14.7], ["the", 14.75, 14.9], ["page", 14.95, 15.3],
  ["reads", 15.35, 15.7], ["cleanly.", 15.75, 16.3], ["Each", 16.6, 16.9], ["section", 16.95, 17.4],
  ["stays", 17.45, 17.8], ["simple.", 17.85, 18.3], ["So", 18.6, 18.75], ["markup.", 18.8, 19.3],
  ["Then", 20.1, 20.5], ["CSS", 20.55, 20.95], ["styles", 21.0, 21.4], ["the", 21.45, 21.55],
  ["layout.", 21.6, 22.2], ["Every", 22.5, 22.9], ["block", 22.95, 23.25], ["aligns.", 23.3, 23.7],
  ["Uh,", 24.0, 24.4], ["the", 24.7, 24.85], ["grid", 24.9, 25.3], ["keeps", 25.35, 25.75],
  ["things", 25.8, 26.15], ["tidy.", 26.2, 26.6], ["Ask", 26.9, 27.1], ["for", 27.15, 27.3],
  ["a", 27.35, 27.45], ["change", 27.5, 27.9], ["and", 27.95, 28.1], ["see", 28.15, 28.35],
  ["it", 28.4, 28.5], ["flow.", 28.55, 29.1], ["Hmm,", 29.4, 29.8], ["smooth", 30.1, 30.5],
  ["motion", 30.55, 30.95], ["feels", 31.0, 31.35], ["natural.", 31.4, 32.0], ["The", 32.3, 32.45],
  ["page", 32.5, 32.8], ["stays", 32.85, 33.2], ["responsive.", 33.25, 34.0], ["Every", 34.3, 34.6],
  ["spacing", 34.65, 35.15], ["value", 35.2, 35.55], ["fits", 35.6, 35.85], ["the", 35.9, 36.0],
  ["screen.", 36.05, 36.6], ["Nothing", 36.9, 37.3], ["jumps", 37.35, 37.75], ["or", 37.8, 37.9],
  ["overflows.", 37.95, 38.5], ["The", 38.8, 38.95], ["layout", 39.0, 39.35], ["holds.", 39.4, 39.8],
  ["That's", 41.0, 41.4], ["the", 41.45, 41.55], ["whole", 41.6, 41.9], ["episode,", 41.95, 42.4],
  ["done", 42.45, 42.8], ["in", 42.85, 42.95], ["under", 43.0, 43.3], ["a", 43.35, 43.4],
  ["minute.", 43.45, 43.95], ["Thanks", 44.25, 44.65], ["for", 44.7, 44.8], ["watching.", 44.85, 45.4],
  ["See", 45.7, 45.85], ["you", 45.9, 46.05], ["next", 46.1, 46.35], ["time.", 46.4, 46.9],
].map(([text, start, end]) => ({ text: String(text), start: Number(start), end: Number(end) }));

export const EPISODE_BEATS: Array<[string, number, number]> = [
  ["hook", 0, 4000],
  ["result-a", 4000, 11000],
  ["html", 11000, 19000],
  ["css", 19000, 41000],
  ["result-b", 41000, 48000],
];

export interface EpisodeWord {
  text: string;
  start: number;
  end: number;
}

interface CaptionPageWord {
  text: string;
  start: number;
  end: number;
}

interface CaptionPage {
  start: number;
  end: number;
  words: CaptionPageWord[];
}

export interface EpisodeTimeline {
  format: string;
  meta: { width: number; height: number; fps: number; duration: number; background: string };
  layers: Array<Record<string, unknown>>;
}

export interface EpisodeProject {
  slug: string;
  name: string;
  kind: string;
  createdAt: string;
  updatedAt: string;
}

const buildCaptionPages = (words: readonly EpisodeWord[]): CaptionPage[] => {
  const pages: CaptionPage[] = [];
  let current: CaptionPage | null = null;
  for (const word of words) {
    const startMs = Math.round(word.start * 1000);
    const endMs = Math.round(Math.max(word.end, word.start + 0.12) * 1000);
    const entry = { text: word.text, start: startMs, end: endMs };
    const chars = current ? current.words.reduce((n, w) => n + w.text.length + 1, 0) : 0;
    const fresh = !current || current.words.length >= 4 || chars + word.text.length > 26 || startMs - current.end > 700;
    if (fresh || current === null) {
      current = { start: startMs, end: endMs, words: [entry] };
      pages.push(current);
    } else {
      current.words.push(entry);
      current.end = endMs;
    }
  }
  for (let i = 0; i < pages.length; i += 1) {
    const page = pages[i];
    if (page === undefined) continue;
    const next = pages[i + 1];
    page.end = next ? Math.min(next.start, page.end + 350) : page.end + 350;
  }
  return pages;
};

export const episodeTimeline = (videoSrc: string, musicSrc: string, videoHash: string): EpisodeTimeline => {
  const screen = EPISODE_BEATS.map(([id, start, end]) => ({
    id,
    type: "video",
    name: "screen",
    src: videoSrc,
    start,
    duration: end - start,
    in: start,
    out: end,
  }));
  const captions = {
    id: "captions",
    type: "captions",
    start: 0,
    duration: 48000,
    pages: buildCaptionPages(EPISODE_WORDS),
    box: { x: 0.5, y: 0.78, w: 0.86, anchor: "center" },
    preset: "bold-karaoke",
    fontFamily: "Plus Jakarta Sans",
    fontWeight: 800,
    fontSize: 64,
    color: "#ffffff",
    highlightColor: "#ffd60a",
    strokeColor: "#000000",
    strokeWidth: 6,
    bgColor: "",
    animationStyle: "karaoke",
    source: { hash: videoHash, inMs: 0, windowMs: 48000 },
  };
  const music = {
    id: "music",
    type: "audio",
    name: "music",
    src: musicSrc,
    start: 0,
    duration: 48000,
    in: 0,
    out: 48000,
    gain: 1,
  };
  return {
    format: FORMAT,
    meta: { width: 1080, height: 1920, fps: 30, duration: 48000, background: "#0a0a0a" },
    layers: [...screen, captions, music],
  };
};

export interface VideoEpisodeFixture {
  root: string;
  home: string;
  state: string;
  library: Library;
  videoHash: string;
  musicHash: string;
  timeline: EpisodeTimeline;
  projectDir: string;
  projectPath: string;
  timelinePath: string;
  timelineText: string;
  dispose: () => void;
}

export type VideoEpisodeResult =
  | { ok: true; fixture: VideoEpisodeFixture }
  | { ok: false; reason: string };

const hasElement = (element: string): boolean => {
  const result = spawnSync("gst-inspect-1.0", [element], { encoding: "utf8" });
  return result.status === 0;
};

const gstLaunch = (args: string[]): { ok: boolean; message: string } => {
  const result = spawnSync("gst-launch-1.0", ["-q", ...args], { encoding: "utf8", timeout: 120000 });
  if (result.error !== undefined) return { ok: false, message: result.error.message };
  if (result.status !== 0) return { ok: false, message: (result.stderr || result.stdout || "gst-launch failed").trim().split("\n").slice(-3).join(" | ") };
  return { ok: true, message: "" };
};

export const createVideoEpisodeFixture = async (): Promise<VideoEpisodeResult> => {
  if (!hasElement("videotestsrc") || !hasElement("audiotestsrc") || !hasElement("mp4mux") || !hasElement("audioconvert")) {
    return { ok: false, reason: "GStreamer is missing videotestsrc, audiotestsrc, mp4mux or audioconvert" };
  }
  const videoEncoder = ["x264enc", "openh264enc"].find(hasElement);
  if (videoEncoder === undefined) return { ok: false, reason: "GStreamer has neither x264enc nor openh264enc" };
  const audioEncoder = ["voaacenc", "avenc_aac"].find(hasElement);
  if (audioEncoder === undefined) return { ok: false, reason: "GStreamer has neither voaacenc nor avenc_aac" };
  if (!hasElement("audioresample")) return { ok: false, reason: "GStreamer is missing audioresample" };

  const root = mkdtempSync(join(tmpdir(), "carlos-video-episode-"));
  const home = join(root, "home");
  const state = join(root, "state");
  const videos = join(home, "Videos");
  const musicDir = join(home, "Music");
  const projectDir = join(videos, "Projects", "dead-zones");
  mkdirSync(projectDir, { recursive: true });
  mkdirSync(musicDir, { recursive: true });

  const videoPath = join(videos, "episode.mp4");
  const musicPath = join(musicDir, "night-lines.m4a");
  const videoEncoderPipeline = videoEncoder === "x264enc"
    ? "x264enc speed-preset=ultrafast key-int-max=30 ! video/x-h264,profile=baseline"
    : "openh264enc";
  const combined = [
    "videotestsrc", "num-buffers=1440", "!", "video/x-raw,width=720,height=1280,framerate=30/1", "!",
    ...videoEncoderPipeline.split(" "), "!",
    "mp4mux", "name=m", "!", "filesink", "location=" + videoPath,
    "audiotestsrc", "num-buffers=1125", "samplesperbuffer=2048", "wave=sine", "freq=440", "!",
    "audioconvert", "!", "audioresample", "!", "audio/x-raw,rate=48000,channels=2", "!", audioEncoder, "!", "m.audio_%u",
  ];
  const madeVideo = gstLaunch(combined);
  if (!madeVideo.ok) {
    rmSync(root, { recursive: true, force: true });
    return { ok: false, reason: "GStreamer could not make the 48 s video: " + madeVideo.message };
  }
  const madeMusic = gstLaunch([
    "audiotestsrc", "num-buffers=1125", "samplesperbuffer=2048", "wave=sine", "freq=330", "!",
    "audioconvert", "!", "audioresample", "!", "audio/x-raw,rate=48000,channels=2", "!", audioEncoder, "!",
    "mp4mux", "name=m", "!", "filesink", "location=" + musicPath,
  ]);
  if (!madeMusic.ok) {
    rmSync(root, { recursive: true, force: true });
    return { ok: false, reason: "GStreamer could not make the 48 s sound: " + madeMusic.message };
  }

  const library = new Library({ home, dir: state });
  await library.scan();
  await library.probe();
  const videoItem = library.lookup("Videos/episode.mp4");
  const musicItem = library.lookup("Music/night-lines.m4a");
  if (videoItem === null || musicItem === null) {
    rmSync(root, { recursive: true, force: true });
    return { ok: false, reason: "the library did not index the episode's video and music" };
  }
  library.setTranscript(videoItem.hash, {
    language: "en",
    engine: "fixture",
    model: "fixture",
    text: EPISODE_WORDS.map((word) => word.text).join(" "),
    words: EPISODE_WORDS,
  });

  const timeline = episodeTimeline("/library/" + videoItem.hash, "/library/" + musicItem.hash, videoItem.hash);
  const project: EpisodeProject = {
    slug: "dead-zones",
    name: "Dead Zones",
    kind: "video",
    createdAt: "2026-12-01T10:00:00.000Z",
    updatedAt: "2026-12-01T10:00:00.000Z",
  };
  const timelineText = JSON.stringify(timeline, null, 2);
  const projectPath = join(projectDir, "project.json");
  const timelinePath = join(projectDir, "timeline.json");
  writeFileSync(projectPath, JSON.stringify(project, null, 2));
  writeFileSync(timelinePath, timelineText);

  return {
    ok: true,
    fixture: {
      root,
      home,
      state,
      library,
      videoHash: videoItem.hash,
      musicHash: musicItem.hash,
      timeline,
      projectDir,
      projectPath,
      timelinePath,
      timelineText,
      dispose: () => rmSync(root, { recursive: true, force: true }),
    },
  };
};
