// node-only
import { done, eq, eqn, ok } from "@lightstart/test/assert.ts";
import {
  canRedo,
  canUndo,
  configureFiles,
  files,
  history,
  labels,
  loadHistory,
  saveHistory,
  snapshot,
  steps,
  undo,
  redo,
  undoSince,
  undoTask,
} from "../host/index.js";
import { MemoryFilesBackend } from "../host/memory.js";

/** @param {string} name @param {() => Promise<unknown>} fn @param {string} contains */
const asyncThrows = async (name, fn, contains) => {
  try {
    await fn();
    ok(name, false);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    ok(name + (message.includes(contains) ? "" : ` (message: ${message})`), message.includes(contains));
  }
};

const main = async () => {
  const backend = new MemoryFilesBackend();
  configureFiles(backend);
  history.clear();

  await backend.write("proj/a.txt", "zero");
  const returned = await snapshot(["proj/a.txt"], "Type a", async () => {
    await files.write("proj/a.txt", "one");
    return "result";
  }, { author: "carlos", task: "task-1", summary: { removedMs: 100 } });
  eq("snapshot: still returns fn's result", String(returned), "result");
  eq("snapshot: labels still work", JSON.stringify(labels()), JSON.stringify(["Type a"]));
  const one = steps();
  eqn("steps: one step", one.length, 1);
  eq("steps: id starts at 1", String(one[0].id), "1");
  eq("steps: author from meta", String(one[0].author), "carlos");
  eq("steps: task from meta", String(one[0].task), "task-1");
  eq("steps: summary from meta", JSON.stringify(one[0].summary), JSON.stringify({ removedMs: 100 }));
  ok("steps: time is a number", typeof one[0].time === "number" && one[0].time > 0);

  await snapshot(["proj/a.txt"], "Edit a", async () => {
    await files.write("proj/a.txt", "two");
  });
  const two = steps();
  eq("steps: default author is person", String(two[1].author), "person");
  eq("steps: ids increase", String(two[1].id), "2");
  eq("steps: oldest first", JSON.stringify(two.map((step) => step.label)), JSON.stringify(["Type a", "Edit a"]));

  await snapshot(["proj/a.txt"], "Tool edit", async () => {
    await files.write("proj/a.txt", "three");
  }, { author: "tool", task: "task-2", summary: "changed three" });
  eq("undo: still works", String(await undo()), "true");
  eq("undo: restores the prior contents", await backend.read("proj/a.txt"), "two");
  eq("redo: still works", String(await redo()), "true");
  eq("redo: restores the later contents", await backend.read("proj/a.txt"), "three");

  const since = await undoSince(two[0].id + 1);
  eqn("undoSince: undoes every newer step", since, 2);
  eq("undoSince: file is back at the first step", await backend.read("proj/a.txt"), "one");
  eq("undoSince: remaining step is the oldest", JSON.stringify(labels()), JSON.stringify(["Type a"]));
  eqn("undoSince: later than every step is a no-op", await undoSince(99), 0);
  await undo();
  eq("undo: after undoSince restores zero", await backend.read("proj/a.txt"), "zero");
  await snapshot(["proj/a.txt"], "Fresh", async () => {
    await files.write("proj/a.txt", "fresh");
  });
  eqn("undoSince: zero bound clears the rest", await undoSince(0), 1);
  eq("undoSince: zero restores the original zero", await backend.read("proj/a.txt"), "zero");
  history.clear();

  await backend.write("proj/x.txt", "x0");
  await backend.write("proj/y.txt", "y0");
  await snapshot(["proj/x.txt"], "Carlos x", async () => {
    await files.write("proj/x.txt", "carlos-1");
  }, { author: "carlos", task: "task-conflict" });
  await snapshot(["proj/x.txt"], "Person x", async () => {
    await files.write("proj/x.txt", "person-1");
  }, { author: "person" });
  await snapshot(["proj/x.txt"], "Carlos x again", async () => {
    await files.write("proj/x.txt", "carlos-2");
  }, { author: "carlos", task: "task-conflict" });
  await asyncThrows("undoTask: refuses when another author's later step touches the same file", () => undoTask("task-conflict"), "cannot undo task");
  eq("undoTask: refusal leaves the files alone", await backend.read("proj/x.txt"), "carlos-2");
  eqn("undoTask: refusal leaves every step", steps().length, 3);
  history.clear();

  await backend.write("proj/y.txt", "y0");
  await backend.write("proj/z.txt", "z0");
  await snapshot(["proj/y.txt"], "Carlos y 1", async () => {
    await files.write("proj/y.txt", "y1");
  }, { author: "carlos", task: "task-ok" });
  await snapshot(["proj/z.txt"], "Person z", async () => {
    await files.write("proj/z.txt", "z1");
  }, { author: "person" });
  await snapshot(["proj/y.txt"], "Carlos y 2", async () => {
    await files.write("proj/y.txt", "y2");
  }, { author: "carlos", task: "task-ok" });
  eqn("undoTask: undoes its own steps newest first", await undoTask("task-ok"), 2);
  eq("undoTask: restores its file", await backend.read("proj/y.txt"), "y0");
  eq("undoTask: leaves the other author's file", await backend.read("proj/z.txt"), "z1");
  eq("undoTask: leaves the other step", JSON.stringify(labels()), JSON.stringify(["Person z"]));
  eqn("undoTask: unknown task undoes nothing", await undoTask("nope"), 0);
  await asyncThrows("undoTask: bad task", () => undoTask(""), "non-empty");
  history.clear();

  await backend.write("proj/note.txt", "start");
  await backend.write("proj/media.bin", new Blob(["old-bytes"], { type: "application/octet-stream" }));
  await snapshot(["proj/note.txt", "proj/media.bin"], "Make it", async () => {
    await files.write("proj/note.txt", "finish");
    await files.write("proj/media.bin", new Blob(["new-bytes!"], { type: "video/webm" }));
  }, { author: "carlos", task: "task-save", summary: { before: 48000, after: 45000 } });
  const makeTime = steps()[0].time;
  await snapshot(["proj/note.txt"], "Person note", async () => {
    await files.write("proj/note.txt", "person");
  }, { author: "person", task: "task-save" });
  await history.undo();
  await saveHistory("proj/history.json");
  const savedText = await backend.read("proj/history.json");
  ok("saveHistory: writes JSON the app chose", typeof savedText === "string" && savedText.includes("\"version\": 1"));
  ok("saveHistory: stores blobs as base64", typeof savedText === "string" && savedText.includes("\"kind\": \"blob\"") && !savedText.includes("old-bytes"));
  history.clear();
  eqn("loadHistory: reads the steps back", await loadHistory("proj/history.json"), 2);
  eq("loadHistory: past labels survive", JSON.stringify(labels()), JSON.stringify(["Make it"]));
  const loaded = steps();
  eq("loadHistory: author survives", String(loaded[0].author), "carlos");
  eq("loadHistory: task survives", String(loaded[0].task), "task-save");
  eq("loadHistory: summary survives", JSON.stringify(loaded[0].summary), JSON.stringify({ before: 48000, after: 45000 }));
  eq("loadHistory: time survives", String(loaded[0].time), String(makeTime));
  ok("loadHistory: canUndo is published", canUndo.value === true);
  eq("loadHistory: redo stack survives", String(canRedo.value), "true");
  eq("loadHistory: undo restores text content", String(await history.undo()), "true");
  eq("loadHistory: text after undo", await files.read("proj/note.txt"), "start");
  const blob = await files.readBlob("proj/media.bin");
  eq("loadHistory: blob contents after undo", await blob?.text(), "old-bytes");
  eq("loadHistory: blob type after undo", blob?.type ?? "", "application/octet-stream");
  eq("loadHistory: redo restores text", String(await history.redo()), "true");
  eq("loadHistory: text after redo", await files.read("proj/note.txt"), "finish");
  const newBlob = await files.readBlob("proj/media.bin");
  eq("loadHistory: blob contents after redo", await newBlob?.text(), "new-bytes!");
  eq("loadHistory: blob type after redo", newBlob?.type ?? "", "video/webm");
  history.clear();
  eqn("loadHistory: missing file answers zero", await loadHistory("proj/none.json"), 0);

  await backend.write("proj/bad.json", "{not json");
  await asyncThrows("loadHistory: rejects invalid JSON", () => loadHistory("proj/bad.json"), "not valid JSON");
  await asyncThrows("snapshot: rejects unknown author", () => snapshot(["proj/a.txt"], "Bad", async () => {}, { author: "robot" }), "author must be");

  done();
};

await main();
