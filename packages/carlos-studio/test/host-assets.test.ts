// node-only
import { done, eq, eqn, ok } from "@lightstart/test/assert.ts";
import { adminConfig, configureFiles } from "../host/index.js";
import type { FileEntry, FilesBackend } from "../host/types.ts";
import {
  ASSET_DRAG_TYPE,
  assetUrl,
  assetUrls,
  filterAssets,
  guessMime,
  hasAssetDrag,
  iconForKind,
  kindForExt,
  loadThumbs,
  mediaRoot,
  probeMediaMetadata,
  readAssetDrag,
  revokeAll,
  revokeAssetUrl,
  setAssetDrag,
} from "../host/assets.js";

let serial = 0;
const live = new Set<string>();
const revoked: string[] = [];
URL.createObjectURL = (): string => {
  const url = `blob:test/${++serial}`;
  live.add(url);
  return url;
};
URL.revokeObjectURL = (url: string): void => {
  live.delete(url);
  revoked.push(url);
};

eq("kindForExt: an image", kindForExt("png"), "image");
eq("kindForExt: a video", kindForExt("mkv"), "video");
eq("kindForExt: audio", kindForExt("opus"), "audio");
eq("kindForExt: anything else", kindForExt("pdf"), "other");
eq("guessMime: a known extension", guessMime("m4v"), "video/x-m4v");
eq("guessMime: a fallback", guessMime("xyz", "application/zip"), "application/zip");
eq("guessMime: no fallback", guessMime("xyz"), "application/octet-stream");
eq("iconForKind: video", iconForKind("video"), "film");
eq("iconForKind: audio", iconForKind("audio"), "audio-lines");
eq("iconForKind: unknown", iconForKind("carousel"), "file");

const ASSETS = [
  {
    hash: "a1", kind: "image", title: "Feira stall at night", ext: "png", size: 500,
    createdAt: "2026-07-20T10:00:00Z", derivedVia: "generate",
    generation: { prompt: "same fruit stall, but at night under warm string lights", model: "atlas" },
    derivedFrom: ["a0"],
  },
  {
    hash: "a0", kind: "image", title: "Feira stall", ext: "png", size: 900,
    createdAt: "2026-07-19T10:00:00Z", derivedVia: "generate",
    generation: { prompt: "a wooden fruit stall at a Rio street market", model: "atlas" },
  },
  {
    hash: "v1", kind: "video", title: "Market walkthrough", ext: "mp4", size: 8000,
    createdAt: "2026-07-21T10:00:00Z", transcript: true,
    searchText: "olha esse abacaxi, três reais",
    referenceSets: ["ana-creator"],
  },
  {
    hash: "s1", kind: "audio", title: "Walkthrough audio", ext: "m4a", size: 200,
    createdAt: "2026-07-18T10:00:00Z", derivedVia: "extract-audio", derivedFrom: ["v1"],
  },
  { hash: "i1", kind: "image", title: "Uploaded photo", ext: "jpg", size: 300, createdAt: "2026-07-22T10:00:00Z" },
].map((row) => ({ source: "library", ...row }));

eqn("filterAssets: kind narrows", filterAssets(ASSETS, { kind: "image" }).length, 3);
eqn("filterAssets: all keeps everything", filterAssets(ASSETS, { kind: "all" }).length, 5);
eq("filterAssets: search reaches the transcript",
  filterAssets(ASSETS, { query: "abacaxi" }).map((a) => a.hash).join(","), "v1");
eq("filterAssets: search reaches the generation prompt",
  filterAssets(ASSETS, { query: "string lights" }).map((a) => a.hash).join(","), "a1");
eq("filterAssets: origin generated",
  filterAssets(ASSETS, { origin: "generated" }).map((a) => a.hash).join(","), "a1,a0");
eq("filterAssets: origin derived",
  filterAssets(ASSETS, { origin: "derived" }).map((a) => a.hash).join(","), "s1");
eq("filterAssets: origin imported",
  filterAssets(ASSETS, { origin: "imported" }).map((a) => a.hash).join(","), "v1,i1");
eqn("filterAssets: hasTranscript", filterAssets(ASSETS, { hasTranscript: true }).length, 1);
eqn("filterAssets: referenceSet", filterAssets(ASSETS, { referenceSet: "ana-creator" }).length, 1);
eqn("filterAssets: a missing referenceSet", filterAssets(ASSETS, { referenceSet: "nope" }).length, 0);
eq("filterAssets: filters combine",
  filterAssets(ASSETS, { kind: "image", origin: "generated", query: "feira" }).map((a) => a.hash).join(","), "a1,a0");
eqn("filterAssets: empty input", filterAssets([], {}).length, 0);

const MIXED = [
  { source: "library", uri: "l1", kind: "image", title: "Beach" },
  { source: "library", uri: "l2", kind: "video", title: "Walk" },
  { source: "render", uri: "r1", kind: "video", projectName: "Launch reel", title: "launch-final" },
  { source: "project", uri: "", kind: "video", disabled: true, projectName: "Beach trip", title: "hidden title" },
];
eq("filterAssets: source", filterAssets(MIXED, { source: "render" }).map((a) => a.uri).join(","), "r1");
eq("filterAssets: acceptKinds keeps a disabled placeholder",
  filterAssets(MIXED, { acceptKinds: ["image"] }).map((a) => a.uri).join(","), "l1,");
eq("filterAssets: a kind chip hides disabled rows",
  filterAssets(MIXED, { kind: "video" }).map((a) => a.uri).join(","), "l2,r1");
eq("filterAssets: a disabled row is searched by project name",
  filterAssets(MIXED, { query: "hidden" }).length, 0);

const transfer = (): DataTransfer => {
  const data = new Map<string, string>();
  return {
    effectAllowed: "none",
    get types() { return [...data.keys()]; },
    setData: (type: string, value: string) => { data.set(type, value); },
    getData: (type: string) => data.get(type) ?? "",
  } as unknown as DataTransfer;
};

{
  const dt = transfer();
  setAssetDrag(dt, { uri: "file:///media/_library/a.png", kind: "image", ext: "png" });
  ok("setAssetDrag: marks the transfer", hasAssetDrag(dt));
  eq("setAssetDrag: copy is the effect", dt.effectAllowed, "copy");
  eq("setAssetDrag: one item travels as an array",
    JSON.stringify(readAssetDrag(dt)), JSON.stringify([{ uri: "file:///media/_library/a.png", kind: "image", ext: "png" }]));
  setAssetDrag(dt, [{ uri: "a" }, { uri: "b" }]);
  eq("setAssetDrag: many items", (readAssetDrag(dt) || []).map((item) => String(item.uri)).join(","), "a,b");
  const wrong = transfer();
  eq("hasAssetDrag: a transfer without the type", hasAssetDrag(wrong), false);
  eq("readAssetDrag: a transfer without the type", readAssetDrag(wrong), null);
  wrong.setData(ASSET_DRAG_TYPE, "{not json");
  eq("readAssetDrag: malformed JSON", readAssetDrag(wrong), null);
  wrong.setData(ASSET_DRAG_TYPE, "[]");
  eq("readAssetDrag: an empty array", readAssetDrag(wrong), null);
  const custom = transfer();
  setAssetDrag(custom, [{ uri: "x" }], "application/x-sprite");
  eq("setAssetDrag: a custom type is not the asset type", hasAssetDrag(custom), false);
  eq("readAssetDrag: a custom type", (readAssetDrag(custom, "application/x-sprite") || []).length, 1);
}

const storage = new Map<string, Blob>();
const reads: string[] = [];
const backend: FilesBackend = {
  async read(_path: string): Promise<string | null> { return null; },
  async readBlob(path: string): Promise<Blob | null> {
    reads.push(path);
    return storage.get(path) ?? null;
  },
  async write(path: string, content: string | Blob): Promise<void> {
    storage.set(path, content instanceof Blob ? content : new Blob([content]));
  },
  async delete(path: string): Promise<void> { storage.delete(path); },
  async list(_dir: string): Promise<FileEntry[]> { return []; },
  async exists(path: string): Promise<boolean> { return storage.has(path); },
};
configureFiles(backend);
adminConfig.value = { title: "Admin", folders: ["social"], tools: { studio: { root: "social" } } };

eq("mediaRoot: the tool config's root", mediaRoot(), "social");

async function main(): Promise<void> {
  {
    storage.set("social/media/a.png", new Blob(["a"], { type: "image/png" }));
    const url = await assetUrl("file:///media/a.png");
    ok("assetUrl: a file uri becomes an object URL", url.startsWith("blob:test/"));
    eq("assetUrl: the path goes through the root", reads[reads.length - 1], "social/media/a.png");
    eq("assetUrl: a second call answers the cache", await assetUrl("file:///media/a.png"), url);
    eqn("assetUrl: one read for two calls", reads.filter((path) => path === "social/media/a.png").length, 1);
    eq("assetUrl: http passes through", await assetUrl("https://cdn.test/a.png"), "https://cdn.test/a.png");
    eq("assetUrl: an unreadable uri answers empty", await assetUrl("file:///media/missing.png"), "");
    eq("assetUrl: an empty uri answers empty", await assetUrl(""), "");

    storage.set("social/media/b.png", new Blob(["b"], { type: "image/png" }));
    const urls = await assetUrls(["file:///media/a.png", "file:///media/b.png", "file:///media/none.png"]);
    eq("assetUrls: every readable uri", Object.keys(urls).sort().join(","), "file:///media/a.png,file:///media/b.png");

    const before = revoked.length;
    revokeAssetUrl("file:///media/a.png");
    ok("revokeAssetUrl: revokes the cached URL", revoked.length === before + 1 && revoked[revoked.length - 1] === url);
    const fresh = await assetUrl("file:///media/a.png");
    ok("revokeAssetUrl: the next read is fresh", fresh !== url);
    revokeAll();
    ok("revokeAll: revokes a live URL", revoked.includes(fresh));
  }

  {
    storage.set("social/media/i1.png", new Blob(["i"], { type: "image/png" }));
    storage.set("social/media/v1.poster.jpg", new Blob(["p"], { type: "image/jpeg" }));
    const thumbs = await loadThumbs([
      { source: "library", uri: "file:///media/i1.png", kind: "image" },
      { source: "library", uri: "file:///media/v1.mp4", kind: "video", companions: { poster: { uri: "file:///media/v1.poster.jpg" } } },
      { source: "library", uri: "file:///media/a1.mp3", kind: "audio" },
      { source: "library", uri: "file:///media/d1.png", kind: "image", disabled: true },
    ]);
    eq("loadThumbs: images and posters", Object.keys(thumbs).sort().join(","), "file:///media/i1.png,file:///media/v1.mp4");
    ok("loadThumbs: a poster becomes an object URL", thumbs["file:///media/v1.mp4"]?.startsWith("blob:test/") === true);
  }

  {
    const meta = await probeMediaMetadata(new Blob(["x"], { type: "video/mp4" }), "video");
    eq("probeMediaMetadata: node answers an empty fallback", JSON.stringify(meta), "{}");
    const unknown = await probeMediaMetadata(new Blob(["x"], { type: "application/pdf" }), "other");
    eq("probeMediaMetadata: an unsupported kind", JSON.stringify(unknown), "{}");
  }

  done();
}

await main();
