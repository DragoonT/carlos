// node-only
import { done, eq, ok } from "@lightstart/test/assert.ts";
import { adminConfig, configureFiles, labels } from "../host/index.js";
import { connectStudio } from "../seams.js";
import { MemoryBackend } from "./fixtures/memory-backend.ts";

type Raf = (callback: FrameRequestCallback) => number;
const globals = globalThis as unknown as { requestAnimationFrame?: Raf; cancelAnimationFrame?: (handle: number) => void };

const tick = () => new Promise<void>((resolve) => setTimeout(resolve, 40));

const main = async (): Promise<void> => {
  const backend = new MemoryBackend();
  configureFiles(backend);
  adminConfig.value = { title: "Studio test", folders: ["social"], tools: { studio: { root: "social" } } };
  eq("the root wires", String(await connectStudio()), "null");

  const { default: studio } = await import("../controllers/studio.js");
  const { default: doc } = await import("../controllers/studio-doc.js");
  const made = await studio.createProject({ name: "Doc Test", kind: "video" });
  await doc.open(`studio://project/${made.slug}`);
  await tick();

  eq("open loads the project", doc.activeSlug, made.slug);
  ok("the document has a timeline", doc.activeTimeline !== null);
  const before = doc.activeTimeline?.layers.length ?? 0;

  const steps = labels().length;
  await doc.addClip({ type: "text" });
  const after = doc.activeTimeline?.layers.length ?? 0;
  eq("a clip edit adds one layer", String(after), String(before + 1));
  eq("and lands as one history step", String(labels().length), String(steps + 1));

  await doc.undo();
  await tick();
  eq("undo restores the layer list", String(doc.activeTimeline?.layers.length ?? -1), String(before));
  const onDisk = JSON.parse((await backend.read(`social/media/${made.slug}/timeline.json`)) ?? "null");
  eq("and restores the timeline file", String(Array.isArray(onDisk?.layers) ? onDisk.layers.length : -1), String(before));

  let frame: FrameRequestCallback | null = null;
  const previousRaf = globals.requestAnimationFrame;
  const previousCancel = globals.cancelAnimationFrame;
  globals.requestAnimationFrame = (callback) => {
    frame = callback;
    return 1;
  };
  globals.cancelAnimationFrame = () => {};

  doc.setPlayhead(0);
  await doc.play();
  await tick();
  const callback = frame;
  ok("playback asks for a frame", callback !== null);
  callback?.(0);
  ok("the clock advances under a fake rAF", doc.playheadNow() > 0);
  doc.pause();

  if (previousRaf === undefined) delete globals.requestAnimationFrame;
  else globals.requestAnimationFrame = previousRaf;
  if (previousCancel === undefined) delete globals.cancelAnimationFrame;
  else globals.cancelAnimationFrame = previousCancel;

  await doc.dispose();
  await studio.dispose();
  done();
};

await main();
