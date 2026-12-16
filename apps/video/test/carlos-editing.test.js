import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { clearHistory, configureFiles, history as studioHistory } from "@carlos/studio/host/index.js";
import { MemoryFilesBackend } from "@carlos/studio/host/memory.js";
import { toJsonSchema } from "@lightstart/light/types/json-schema";
import {
  correctionText,
  createTurnControl,
  frameTools,
  runTurn,
  stepsToUndoAfter,
  undoSteps,
} from "../../../packages/carlos-ai/index.ts";
import { setActing, videoTools } from "../src/lib/tools.js";
import { fixture, projectFile, transcript } from "./fixtures/episode.js";

/** @typedef {import("../src/lib/tools.js").VideoSource} VideoSource */
/** @typedef {import("../src/lib/tools.js").Library} Library */
/** @typedef {import("../src/lib/tools.js").History} History */
/** @typedef {import("@lightstart/webmcp").Tool} VideoTool */
/** @typedef {import("../../../packages/carlos-ai/index.ts").Model} Model */
/** @typedef {import("../../../packages/carlos-ai/index.ts").RunTool} RunTool */
/** @typedef {import("../../../packages/carlos-ai/index.ts").StepRecord} StepRecord */
/** @typedef {import("../../../packages/carlos-ai/index.ts").TurnEvent} TurnEvent */
/** @typedef {import("../../../packages/carlos-ai/index.ts").Tool} CarlosTool */
/** @typedef {import("../../../packages/carlos-ai/index.ts").WebMcpTool} WebMcpTool */
/** @typedef {import("../../../packages/carlos-ai/index.ts").WebMcpResult} WebMcpResult */
/** @typedef {import("../../../packages/carlos-ai/index.ts").WebMcpOwner} WebMcpOwner */

const SLUG = "dead-zones";
const REQUEST = "cut the ums, tighten it and make the music quieter when I talk";
const FRAME = "video-frame";
/** @type {WebMcpOwner} */
const OWNER = { kind: "app", id: "video", origin: "http://video.apps.localhost:8471" };

/** @returns {{ library: Library }} */
const fakeLibrary = () => ({
  library: {
    libraryHashFromUri: (uri) => (uri.includes("episode.mp4") ? "abc123" : null),
    readTranscript: async (hashOrUri) => (hashOrUri === "abc123" ? structuredClone(transcript) : null),
  },
});

/** @returns {{ reverted: { emitted: Array<{ uri: string }>, emit: (event: { uri: string }) => void } }} */
const fakeReverted = () => {
  /** @type {Array<{ uri: string }>} */
  const emitted = [];
  return {
    reverted: {
      emitted,
      emit: (event) => {
        emitted.push(event);
      },
    },
  };
};

/**
 * Video's tools, the real Studio history over an in-memory files backend, and the WebMCP frame
 * listing the backend would hand Carlos.
 * With `editor`, the project is open in an editor that answers `readProject` from the copy it
 * loaded, as Studio's open document does, until the tools reload it.
 * @param {{ onCall?: (name: string, input: unknown, signal?: AbortSignal) => Promise<void> | void, editor?: boolean }} [options]
 */
const setup = async (options = {}) => {
  const files = new MemoryFilesBackend();
  configureFiles(files);
  clearHistory();
  await files.write(projectFile(SLUG, "timeline.json"), JSON.stringify(fixture()));

  /** @param {string} slug @returns {Promise<import("@carlos/studio/types.ts").Timeline>} */
  const timelineOf = async (slug) => {
    const data = await video.readProject({ slug });
    if (!data.timeline) throw new Error(`project "${slug}" has no timeline`);
    return data.timeline;
  };

  /** @type {string | null} */
  let open = options.editor ? await files.read(projectFile(SLUG, "timeline.json")) : null;
  let reloads = 0;
  /** @param {string} slug @returns {Promise<boolean>} */
  const reload = async (slug) => {
    if (open === null || slug !== SLUG) return false;
    open = await files.read(projectFile(slug, "timeline.json"));
    reloads += 1;
    return true;
  };

  /** @type {VideoSource} */
  const video = {
    listProjects: async () => [{ slug: SLUG, name: "Dead Zones", kind: "video", updatedAt: "2026-12-14T10:00:00.000Z" }],
    readProject: async ({ slug }) => {
      const text = open !== null && slug === SLUG ? open : await files.read(projectFile(slug, "timeline.json"));
      return {
        slug,
        project: { slug, name: "Dead Zones", kind: "video" },
        timeline: text === null ? null : JSON.parse(text),
      };
    },
    createProject: async () => ({ slug: "made", kind: "video", ok: true }),
    startProjectRender: () => ({ id: "render-1", slug: SLUG, started: true }),
    renderStatus: async () => ({ rendering: null, renders: [] }),
    writeTimeline: async ({ slug, timeline }) => {
      await files.write(projectFile(slug, "timeline.json"), JSON.stringify(timeline));
    },
    deleteProject: async () => {},
  };

  const { library } = fakeLibrary();
  const { reverted } = fakeReverted();
  const history = /** @type {History} */ (/** @type {unknown} */ (studioHistory));
  const raw = videoTools(video, { history, library, projectFile, reverted, reload });

  /** @type {WebMcpTool[]} */
  const listed = raw.map((entry) => {
    const schema = toJsonSchema(entry.input);
    if ("problem" in schema) throw new Error(`${entry.name}: ${schema.problem}`);
    return {
      frame: FRAME,
      owner: OWNER,
      name: entry.name,
      title: entry.title ?? entry.name,
      description: entry.description,
      inputSchema: schema,
      outputSchema: null,
      annotations: {
        readOnly: entry.annotations?.readOnly === true,
        consequential: entry.annotations?.consequential === true,
        untrustedContent: false,
      },
    };
  });

  /** @type {string[]} */
  const calls = [];
  /**
   * @param {string} _frame
   * @param {string} name
   * @param {string} inputJson
   * @param {number} _timeoutMs
   * @param {AbortSignal} [signal]
   * @returns {Promise<WebMcpResult>}
   */
  const call = async (_frame, name, inputJson, _timeoutMs, signal) => {
    calls.push(name);
    const entry = raw.find((tool) => tool.name === name);
    if (entry === undefined) return { status: "error", output: "", error: `no Video tool named "${name}"` };
    try {
      const input = JSON.parse(inputJson);
      await options.onCall?.(name, input, signal);
      const result = await entry.execute(input, { signal: signal ?? new AbortController().signal });
      return { status: "completed", output: JSON.stringify(result), error: "" };
    } catch (error) {
      return { status: "error", output: "", error: error instanceof Error ? error.message : String(error) };
    }
  };

  const framed = frameTools(listed, { call, trusted: () => true });
  assert.deepEqual(framed.skipped, []);
  /** @type {Map<string, CarlosTool>} */
  const byName = new Map(framed.tools.map((tool) => [tool.name, tool]));
  /** @type {import("../../../packages/carlos-ai/index.ts").Environment} */
  const env = {
    act: async () => null,
    contacts: async () => [],
    apps: async () => [],
    openApp: async () => {},
    readings: async () => ({}),
  };

  /** @param {string} name @param {unknown} input @returns {Promise<Record<string, unknown>>} */
  const invoke = async (name, input) => {
    const tool = byName.get(name);
    assert.ok(tool, `tool ${name} is offered`);
    const outcome = await tool.run(env, input);
    assert.notEqual(outcome.isError, true, outcome.text);
    return JSON.parse(outcome.text);
  };

  return {
    video,
    files,
    raw,
    framed,
    env,
    calls,
    reverted,
    invoke,
    reloads: () => reloads,
    timeline: () => timelineOf(SLUG),
  };
};

/**
 * @param {{ name: string, input: unknown, after?: () => void }[]} calls
 * @returns {{ model: Model, seen: Array<{ name: string, text: string, isError: boolean }>, text: () => string }}
 */
const scripted = (calls) => {
  /** @type {Array<{ name: string, text: string, isError: boolean }>} */
  const seen = [];
  let turnText = "";
  /** @type {Model} */
  const model = {
    answeredBy: "the test model",
    async *turn(text, _tools, runTool) {
      turnText = text;
      for (const call of calls) {
        const outcome = await runTool(call.name, call.input);
        seen.push({ name: call.name, text: outcome.text, isError: outcome.isError === true });
        call.after?.();
      }
      yield { type: "text", text: "Okay." };
      yield { type: "done" };
    },
  };
  return { model, seen, text: () => turnText };
};

/**
 * @param {Awaited<ReturnType<typeof setup>>} studio
 * @param {Model} model
 * @param {{ text?: string, task?: string, control?: ReturnType<typeof createTurnControl>, signal?: AbortSignal, onEvent?: (event: TurnEvent) => void | Promise<void> }} [options]
 * @returns {Promise<TurnEvent[]>}
 */
const turn = async (studio, model, options = {}) => {
  /** @type {TurnEvent[]} */
  const events = [];
  setActing(options.task ?? "t1");
  try {
    const iterator = runTurn({
      text: options.text ?? REQUEST,
      model,
      tools: studio.framed.tools,
      env: studio.env,
      locked: false,
      confirm: async () => true,
      ...(options.control === undefined ? {} : { control: options.control }),
      ...(options.signal === undefined ? {} : { signal: options.signal }),
    });
    for await (const event of iterator) {
      events.push(event);
      await options.onEvent?.(event);
    }
  } finally {
    setActing(null);
  }
  return events;
};

/** @param {TurnEvent[]} events @returns {StepRecord[]} */
const recordsOf = (events) => {
  const done = events.at(-1);
  assert.equal(done?.type, "done");
  return done?.type === "done" ? done.steps : [];
};

/** @param {string} text @returns {Record<string, unknown>} */
const parsed = (text) => /** @type {Record<string, unknown>} */ (JSON.parse(text));

/**
 * @param {import("@carlos/studio/types.ts").Timeline} timeline
 * @returns {string[]}
 */
const captionWords = (timeline) =>
  timeline.layers.flatMap((layer) =>
    layer.type === "captions" && Array.isArray(/** @type {{ pages?: Array<{ words?: Array<{ text?: string }> }> }} */ (layer).pages)
      ? /** @type {{ pages?: Array<{ words?: Array<{ text?: string }> }> }} */ (layer).pages?.flatMap((page) => (page.words ?? []).map((word) => String(word.text ?? ""))) ?? []
      : [],
  );

describe("Carlos editing Video through its WebMCP tools", () => {
  it("keeps every step's change while the project is open in the editor, each step reading the last one's", async () => {
    const studio = await setup({ editor: true });
    await studio.invoke("video__remove_fillers", { slug: SLUG });
    await studio.invoke("video__tighten_pauses", { slug: SLUG, longer_than: 0.6, keep: 0.25 });
    await studio.invoke("video__duck_music", { slug: SLUG });
    const text = await studio.files.read(projectFile(SLUG, "timeline.json"));
    const onDisk = /** @type {import("@carlos/studio/types.ts").Timeline} */ (JSON.parse(text ?? "null"));
    assert.ok(Number(onDisk.meta?.duration) < 46000, "the cuts are kept: " + String(onDisk.meta?.duration));
    assert.ok(!captionWords(onDisk).includes("Um,"), "the fillers stay cut");
    assert.ok(onDisk.layers.some((layer) => Array.isArray(/** @type {{ keyframes?: unknown[] }} */ (layer).keyframes)), "and the music is ducked");
    assert.equal(studio.reloads(), 3);
  });

  it("runs the three editing tools as task t1 and shortens the 48 s episode to about 45 s", async () => {
    const studio = await setup();
    const model = scripted([
      { name: "video__remove_fillers", input: { slug: SLUG } },
      { name: "video__tighten_pauses", input: { slug: SLUG, longer_than: 0.6, keep: 0.25 } },
      { name: "video__duck_music", input: { slug: SLUG } },
    ]);

    const events = await turn(studio, model.model);
    assert.equal(events.at(-1)?.type, "done");
    assert.deepEqual(model.seen.map((entry) => entry.isError), [false, false, false]);

    const answers = model.seen.map((entry) => parsed(entry.text));
    assert.deepEqual(answers.map((answer) => answer.changed), ["remove_fillers", "tighten_pauses", "duck_music"]);
    for (const answer of answers) {
      assert.match(String(answer.before), /^\d+:\d{2}$/);
      assert.match(String(answer.after), /^\d+:\d{2}$/);
    }
    assert.equal(answers[0].before, "0:48");
    assert.notEqual(answers[0].after, answers[0].before);
    assert.notEqual(answers[1].after, answers[1].before);

    const described = await studio.invoke("video__describe_project", { slug: SLUG });
    const layers = /** @type {Array<{ start: number, duration: number }>} */ (described.layers);
    const fromLayers = Math.max(...layers.map((layer) => layer.start + layer.duration));
    assert.ok(Math.abs(fromLayers / 1000 - 45) <= 0.3, `expected about 45 s from the layers, got ${fromLayers} ms`);
    assert.ok(Math.abs(Number(described.duration) - fromLayers) <= 1, "the timeline's duration matches its layers");

    const listed = await studio.invoke("video__list_changes", { slug: SLUG });
    const changes = /** @type {Array<Record<string, unknown>>} */ (listed.changes);
    assert.deepEqual(changes.map((change) => change.label), ["remove_fillers", "tighten_pauses", "duck_music"]);
    for (const change of changes) {
      assert.equal(change.author, "carlos");
      assert.equal(change.task, "t1");
    }
  });

  it("pauses after the first step until resume, and puts the note in the next outcome", async () => {
    const studio = await setup();
    const control = createTurnControl();
    const model = scripted([
      { name: "video__remove_fillers", input: { slug: SLUG }, after: () => control.pause() },
      { name: "video__tighten_pauses", input: { slug: SLUG, longer_than: 0.6, keep: 0.25 } },
      { name: "video__duck_music", input: { slug: SLUG } },
    ]);
    /** @type {string[] | null} */
    let callsAtPause = null;
    const note = "keep the music full in the intro";

    const events = await turn(studio, model.model, {
      control,
      onEvent: (event) => {
        if (event.type !== "paused") return;
        callsAtPause = [...studio.calls];
        assert.equal(control.paused, true);
        control.resume(note);
      },
    });

    assert.deepEqual(callsAtPause, ["remove_fillers"], "no second tool ran before resume");
    assert.ok(events.some((event) => event.type === "paused"));
    assert.ok(events.some((event) => event.type === "resumed"));
    assert.equal(control.paused, false);
    assert.equal(model.seen.length, 3);
    assert.match(model.seen[1].text, new RegExp(note.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  });

  it("stops when aborted during the second step's call and never runs the third tool", async () => {
    /** @type {() => void} */
    let release = () => {};
    /** @type {(value: void) => void} */
    let markStarted = () => {};
    const started = new Promise((resolve) => {
      markStarted = resolve;
    });
    const studio = await setup({
      onCall: async (name, _input, signal) => {
        if (name !== "tighten_pauses") return;
        markStarted();
        await new Promise((resolve) => {
          release = () => resolve(undefined);
        });
        if (signal?.aborted) throw new Error("aborted");
      },
    });
    const model = scripted([
      { name: "video__remove_fillers", input: { slug: SLUG } },
      { name: "video__tighten_pauses", input: { slug: SLUG, longer_than: 0.6, keep: 0.25 } },
      { name: "video__duck_music", input: { slug: SLUG } },
    ]);
    const controller = new AbortController();

    const events = await turn(studio, model.model, {
      signal: controller.signal,
      onEvent: async (event) => {
        if (event.type !== "step" || event.status !== "running" || event.tool !== "video__tighten_pauses") return;
        await started;
        controller.abort();
        release();
      },
    });

    assert.ok(events.some((event) => event.type === "stopped"), "the turn ends with a stopped event");
    assert.ok(!studio.calls.includes("duck_music"), "the third tool never ran");
    assert.deepEqual(studio.calls.filter((name) => name === "remove_fillers" || name === "tighten_pauses"), [
      "remove_fillers",
      "tighten_pauses",
    ]);
  });

  it("undoes the whole t1 task and restores the timeline exactly", async () => {
    const studio = await setup();
    const before = await studio.timeline();
    const model = scripted([
      { name: "video__remove_fillers", input: { slug: SLUG } },
      { name: "video__tighten_pauses", input: { slug: SLUG, longer_than: 0.6, keep: 0.25 } },
      { name: "video__duck_music", input: { slug: SLUG } },
    ]);
    await turn(studio, model.model);
    assert.notDeepEqual(await studio.timeline(), before);

    const undone = await studio.invoke("video__undo_changes", { slug: SLUG, task: "t1" });
    assert.equal(undone.undone, 3);
    assert.deepEqual(await studio.timeline(), before);
  });

  it("corrects step 2 after undoing the later step, tightening to 0.4 s and keeping fillers cut", async () => {
    const studio = await setup();
    const first = scripted([
      { name: "video__remove_fillers", input: { slug: SLUG } },
      { name: "video__tighten_pauses", input: { slug: SLUG, longer_than: 0.6, keep: 0.25 } },
      { name: "video__duck_music", input: { slug: SLUG } },
    ]);
    const firstEvents = await turn(studio, first.model);
    const records = recordsOf(firstEvents);
    assert.deepEqual(
      records.map((step) => step.tool),
      ["video__remove_fillers", "video__tighten_pauses", "video__duck_music"],
    );

    const corrected = "tightened pauses to 0.4 s";
    const text = correctionText({ request: REQUEST, steps: records, index: 1, corrected });
    assert.match(text, /These steps are done; do not repeat them:/);
    assert.match(text, /video__remove_fillers/);
    assert.match(text, /The step being corrected was video__tighten_pauses/);
    assert.ok(text.includes(corrected), "the correction text names the corrected line");

    const laterSteps = stepsToUndoAfter(records, 1);
    assert.deepEqual(laterSteps.map((step) => step.tool), ["video__duck_music"]);
    assert.equal(laterSteps[0]?.undo?.tool, "video__undo_changes");
    const undoneLater = await undoSteps(laterSteps, studio.framed.tools, studio.env);
    assert.deepEqual(undoneLater.undone.map((step) => step.tool), ["video__duck_music"], "the later music step was undone first");
    assert.deepEqual(undoneLater.couldNot, []);
    assert.doesNotMatch(text, /cannot be undone/, "no step is called impossible to undo");

    const second = scripted([
      { name: "video__undo", input: { slug: SLUG } },
      { name: "video__tighten_pauses", input: { slug: SLUG, longer_than: 0.6, keep: 0.4 } },
      { name: "video__duck_music", input: { slug: SLUG } },
    ]);
    await turn(studio, second.model, { text, task: "t2" });
    assert.ok(second.text().includes(corrected));
    assert.deepEqual(second.seen.map((entry) => entry.isError), [false, false, false]);

    const undoAnswer = parsed(second.seen[0].text);
    assert.equal(undoAnswer.undone, "tighten_pauses");
    const tightenAnswer = parsed(second.seen[1].text);
    assert.equal(tightenAnswer.changed, "tighten_pauses");
    const summary = /** @type {{ pauses?: Array<{ afterMs: number }> }} */ (tightenAnswer.summary);
    assert.ok((summary.pauses?.length ?? 0) > 0, "tighten_pauses reported the pauses it changed");
    for (const pause of summary.pauses ?? []) assert.equal(pause.afterMs, 400);

    const final = await studio.timeline();
    const words = captionWords(final);
    const fillers = words.filter((word) => /^(um|uh|hmm|erm)[.,!?]*$/i.test(word));
    assert.deepEqual(fillers, [], "the filler words stay removed");
    assert.ok(final.meta.duration < 46900, `expected fillers still cut and pauses at 0.4 s, got ${final.meta.duration} ms`);
    const musicParts = final.layers.filter((layer) => layer.type === "audio");
    assert.ok(musicParts.length > 1, "the cuts split the music bed");
    for (const part of musicParts) {
      const keyframes = /** @type {{ keyframes?: Array<{ prop: string }> }} */ (/** @type {unknown} */ (part)).keyframes ?? [];
      assert.ok(keyframes.some((entry) => entry.prop === "volume"), `music fragment ${String(part.id)} is ducked`);
    }
  });
});
