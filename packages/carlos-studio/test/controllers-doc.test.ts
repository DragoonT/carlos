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

  await doc.addClip({ type: "shape", shape: "rect" });
  const editClip = doc.selectedClip;
  ok("the edit clip is selected", editClip !== null);
  const editClipId = editClip?.id ?? "";
  await doc.updateClip(editClipId, { start: 1000, duration: 4000 });
  const clipStart = () => Number(doc.activeTimeline?.layers.find((layer) => layer.id === editClipId)?.start);
  const clipDuration = () => Number(doc.activeTimeline?.layers.find((layer) => layer.id === editClipId)?.duration);

  doc.selectClips([], "set");
  eq("trim with nothing selected does nothing", String(doc.trimSelectionToPlayhead("start")), "null");
  eq("move with nothing selected does nothing", String(doc.moveSelectionToPlayhead()), "null");

  doc.selectClip(editClipId);
  doc.setPlayhead(2000);
  let stepCount = labels().length;
  await doc.trimSelectionToPlayhead("start");
  eq("trim start moves the start to the playhead", String(clipStart()), "2000");
  eq("trim start shortens the clip", String(clipDuration()), "3000");
  eq("trim start is one history step", String(labels().length), String(stepCount + 1));
  await doc.undo();
  await tick();
  eq("undo restores the clip start", String(clipStart()), "1000");
  eq("undo restores the clip duration", String(clipDuration()), "4000");

  doc.selectClip(editClipId);
  doc.setPlayhead(3000);
  stepCount = labels().length;
  await doc.trimSelectionToPlayhead("end");
  eq("trim end moves the end to the playhead", String(clipDuration()), "2000");
  eq("trim end is one history step", String(labels().length), String(stepCount + 1));
  await doc.undo();
  await tick();
  eq("undo restores the trimmed end", String(clipDuration()), "4000");

  doc.selectClip(editClipId);
  doc.setPlayhead(1000);
  eq("a playhead at the clip edge trims nothing", String(doc.trimSelectionToPlayhead("start")), "null");

  doc.selectClip(editClipId);
  doc.setPlayhead(5000);
  stepCount = labels().length;
  await doc.moveSelectionToPlayhead();
  eq("move puts the clip start at the playhead", String(clipStart()), "5000");
  eq("move is one history step", String(labels().length), String(stepCount + 1));
  await doc.undo();
  await tick();
  eq("undo restores the moved clip", String(clipStart()), "1000");

  await doc.dispose();
  await studio.dispose();
  done();
};

await main();
