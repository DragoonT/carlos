import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { captionsClipForMediaClip } from "@carlos/studio/lib/captions-build.js";
import { editMarks, markEdit } from "@carlos/studio/lib/edit-marks.js";
import { setActing, videoTools } from "../src/lib/tools.js";

/** @typedef {import("../src/lib/tools.js").VideoSource} VideoSource */
/** @typedef {import("../src/lib/tools.js").History} History */
/** @typedef {import("../src/lib/tools.js").Library} Library */
/** @typedef {import("@lightstart/webmcp").Tool} Tool */
/** @typedef {import("@carlos/studio/types.ts").Timeline} Timeline */
/** @typedef {{ id: number, label: string, author: string, task: string | null, summary: unknown, time: number }} FakeStep */
/** @typedef {{ paths: readonly string[], label: string, meta: { author: string, task: string | null, summary: unknown } }} FakeSnapshot */

/** @param {Tool[]} tools @param {string} name @returns {Tool} */
const tool = (tools, name) => {
  const found = tools.find((entry) => entry.name === name);
  if (found === undefined) throw new Error("no tool " + name);
  return found;
};

/** @returns {{ signal: AbortSignal }} */
const call = () => ({ signal: new AbortController().signal });

/** @param {unknown} value @returns {Record<string, unknown>} */
const fields = (value) => /** @type {Record<string, unknown>} */ (value);

/** @param {Partial<VideoSource>} [patch] @returns {{ created: Array<Record<string, unknown>>, rendered: Array<Record<string, unknown>>, source: VideoSource }} */
const source = (patch = {}) => {
  /** @type {Array<Record<string, unknown>>} */
  const created = [];
  /** @type {Array<Record<string, unknown>>} */
  const rendered = [];
  /** @type {Map<string, { id: string }>} */
  const jobs = new Map();
  return {
    created,
    rendered,
    source: /** @type {VideoSource} */ ({
      listProjects: async ({ kinds } = {}) => [
        { slug: "intro", name: "Intro", kind: "video", updatedAt: "2026-12-14T10:00:00.000Z" },
        { slug: "image", name: "Image", kind: "image", updatedAt: "2026-12-13T10:00:00.000Z" },
      ].filter((project) => !kinds || kinds.includes(project.kind)),
      readProject: async ({ slug }) => ({
        slug,
        project: { slug, name: "Intro", kind: "video" },
        timeline: {
          format: "studio/0.1",
          meta: { width: 1080, height: 1920, fps: 30, duration: 5000 },
          layers: [{ id: "title", type: "text", text: "Hello", start: 0, duration: 5000 }],
        },
      }),
      createProject: async (options) => {
        created.push(options);
        return { slug: "made", kind: "video", ok: true };
      },
      startProjectRender: (options) => {
        rendered.push(options);
        const id = "render-1";
        jobs.set(options.slug, { id });
        return { id, slug: options.slug, started: true };
      },
      renderStatus: async (slug) => ({ rendering: jobs.get(slug)?.id ?? null, renders: slug === "intro" ? [{ id: "render-1", size: 10 }] : [] }),
      writeTimeline: async () => {},
      deleteProject: async () => {},
      ...patch,
    }),
  };
};

describe("Video's tools", () => {
  it("lists only video projects and describes a project's layers and size", async () => {
    const { source: video } = source();
    const list = tool(videoTools(video), "list_projects");
    assert.deepEqual(list.annotations, { readOnly: true });
    const listed = fields(await list.execute({}, call()));
    assert.deepEqual(listed.projects, [{ slug: "intro", name: "Intro", kind: "video", updatedAt: "2026-12-14T10:00:00.000Z" }]);

    const describe = tool(videoTools(video), "describe_project");
    assert.deepEqual(describe.annotations, { readOnly: true });
    const answer = fields(await describe.execute({ slug: "intro" }, call()));
    assert.equal(answer.duration, 5000);
    assert.deepEqual(answer.size, { width: 1080, height: 1920 });
    assert.deepEqual(answer.layers, [{ id: "title", type: "text", start: 0, duration: 5000, text: "Hello" }]);
  });

  it("makes a project with a template and format", async () => {
    const { created, source: video } = source();
    const make = tool(videoTools(video), "make_project");
    assert.deepEqual(make.annotations, { readOnly: false, consequential: false });
    const answer = fields(await make.execute({ name: "Recipe", template: "recipe-reel", format: "portrait" }, call()));
    assert.deepEqual(answer, { slug: "made", kind: "video", ok: true });
    assert.deepEqual(created, [{ name: "Recipe", kind: "video", templateId: "recipe-reel", format: "portrait" }]);
  });

  it("renders by slug and reports the render by id", async () => {
    const { rendered, source: video } = source();
    const tools = videoTools(video);
    const render = tool(tools, "render");
    assert.deepEqual(render.annotations, { readOnly: false, consequential: false });
    const started = fields(await render.execute({ slug: "intro" }, call()));
    assert.deepEqual(started, { id: "render-1", slug: "intro", started: true });
    assert.deepEqual(rendered, [{ slug: "intro" }]);

    const status = tool(tools, "render_status");
    assert.deepEqual(status.annotations, { readOnly: true });
    const running = fields(await status.execute({ id: "render-1" }, call()));
    assert.deepEqual(running, { id: "render-1", slug: "intro", rendering: true, render: { id: "render-1", size: 10 } });

    const missing = fields(await status.execute({ id: "nope" }, call()));
    assert.deepEqual(missing, { id: "nope", slug: null, rendering: false, render: null });
  });
});

const FORMAT = "studio/0.1";

const transcript = {
  words: [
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
  ].map(([text, start, end]) => ({ text: String(text), start: Number(start), end: Number(end) })),
};

const BEATS = /** @type {Array<[string, number, number]>} */ ([
  ["hook", 0, 4000],
  ["result-a", 4000, 11000],
  ["html", 11000, 19000],
  ["css", 19000, 41000],
  ["result-b", 41000, 48000],
]);

/** @returns {Timeline} */
const fixture = () => {
  const source = "file:///media/episode.mp4";
  const screen = BEATS.map(([id, start, end]) => ({
    id,
    type: "video",
    name: "screen",
    src: source,
    start,
    duration: end - start,
    in: start,
    out: end,
  }));
  const captions = /** @type {Record<string, unknown>} */ (/** @type {unknown} */ (captionsClipForMediaClip(
    /** @type {never} */ (/** @type {unknown} */ ({ type: "video", start: 0, duration: 48000, in: 0 })),
    transcript,
    { sourceHash: "abc123" },
  )));
  captions.id = "captions";
  const music = {
    id: "music",
    type: "audio",
    name: "music",
    src: "file:///media/music.mp3",
    start: 0,
    duration: 48000,
    in: 0,
    out: 48000,
    gain: 1,
  };
  return /** @type {Timeline} */ (/** @type {unknown} */ ({
    format: FORMAT,
    meta: { width: 1080, height: 1920, fps: 30, duration: 48000, background: "#0a0a0a" },
    layers: [...screen, captions, music],
  }));
};

/** @param {string} slug @param {string} file @returns {string} */
const projectFile = (slug, file) => `projects/${slug}/${file}`;

/** @returns {{ video: VideoSource, timeline: () => Timeline, writes: Timeline[], deleted: string[], history: History, calls: { loaded: string[], saved: string[], snapshots: FakeSnapshot[], undoTask: string[], undoSince: number[], undos: number, redos: number } }} */
const studio = () => {
  let timeline = fixture();
  /** @type {string[]} */
  const deleted = [];
  /** @type {Timeline[]} */
  const writes = [];
  /** @type {FakeStep[]} */
  const steps = [];
  /** @type {FakeStep[]} */
  const future = [];
  let id = 0;
  /** @type {{ loaded: string[], saved: string[], snapshots: FakeSnapshot[], undoTask: string[], undoSince: number[], undos: number, redos: number }} */
  const calls = { loaded: [], saved: [], snapshots: [], undoTask: [], undoSince: [], undos: 0, redos: 0 };
  const history = /** @type {History} */ ({
    loadHistory: async (path) => {
      calls.loaded.push(path);
    },
    snapshot: async (paths, label, fn, meta) => {
      calls.snapshots.push({ paths, label, meta });
      const result = await fn();
      id += 1;
      steps.push({ id, label, author: meta.author, task: meta.task, summary: meta.summary, time: 1000 + id });
      return result;
    },
    saveHistory: async (path) => {
      calls.saved.push(path);
    },
    steps: () => steps.map((step) => ({ ...step })),
    undo: async () => {
      calls.undos += 1;
      const step = steps.pop();
      if (!step) return false;
      future.push(step);
      return true;
    },
    redo: async () => {
      calls.redos += 1;
      const step = future.pop();
      if (!step) return false;
      steps.push(step);
      return true;
    },
    undoSince: async (since) => {
      calls.undoSince.push(since);
      let count = 0;
      while (steps.length > 0 && steps[steps.length - 1].id >= since) {
        const step = steps.pop();
        if (step) future.push(step);
        count += 1;
      }
      return count;
    },
    undoTask: async (task) => {
      calls.undoTask.push(task);
      let count = 0;
      for (let index = steps.length - 1; index >= 0; index -= 1) {
        if (steps[index].task !== task) continue;
        const [step] = steps.splice(index, 1);
        if (step) future.push(step);
        count += 1;
      }
      return count;
    },
  });
  const video = /** @type {VideoSource} */ ({
    listProjects: async () => [{ slug: "dead-zones", name: "Dead Zones", kind: "video", updatedAt: "2026-12-14T10:00:00.000Z" }],
    readProject: async ({ slug }) => ({
      slug,
      project: { slug, name: "Dead Zones", kind: "video" },
      timeline: structuredClone(timeline),
    }),
    createProject: async () => ({ slug: "made", kind: "video", ok: true }),
    startProjectRender: () => ({ id: "render-1", slug: "dead-zones", started: true }),
    renderStatus: async () => ({ rendering: null, renders: [] }),
    writeTimeline: async ({ timeline: next }) => {
      timeline = structuredClone(next);
      writes.push(timeline);
    },
    deleteProject: async (slug) => {
      deleted.push(slug);
    },
  });
  return { video, timeline: () => timeline, writes, deleted, history, calls };
};

/** @returns {{ library: Library }} */
const fakeLibrary = () => {
  const library = /** @type {Library} */ ({
    libraryHashFromUri: (uri) => (uri.includes("episode.mp4") ? "abc123" : null),
    readTranscript: async (hashOrUri) => (hashOrUri === "abc123" ? structuredClone(transcript) : null),
  });
  return { library };
};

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

describe("Video's editing tools", () => {
  it("edits as Carlos's task with history snapshots, reverted events and shorter length", async () => {
    const { video, writes, history, calls } = studio();
    const { library } = fakeLibrary();
    const { reverted } = fakeReverted();
    const tools = videoTools(video, { history, library, projectFile, reverted });
    setActing("t1");
    try {
      const remove = tool(tools, "remove_fillers");
      assert.deepEqual(remove.annotations, { readOnly: false, consequential: false });
      await remove.execute({ slug: "dead-zones" }, call());

      const tighten = tool(tools, "tighten_pauses");
      const tightened = fields(await tighten.execute({ slug: "dead-zones", longer_than: 0.02, keep: 0.01 }, call()));
      assert.match(String(tightened.before), /^\d+:\d{2}$/);
      assert.match(String(tightened.after), /^\d+:\d{2}$/);
      assert.equal(tightened.changed, "tighten_pauses");

      const duck = tool(tools, "duck_music");
      const ducked = fields(await duck.execute({ slug: "dead-zones" }, call()));
      assert.equal(ducked.changed, "duck_music");
      assert.match(String(ducked.before), /^\d+:\d{2}$/);
      assert.match(String(ducked.after), /^\d+:\d{2}$/);
    } finally {
      setActing(null);
    }

    assert.equal(fixture().meta.duration, 48000);
    assert.equal(writes.length, 3);
    assert.ok(writes[0].meta.duration < 48000, `expected the fillers cut, got ${writes[0].meta.duration}`);
    assert.ok(writes[1].meta.duration < writes[0].meta.duration, `expected tighter pauses, got ${writes[1].meta.duration}`);
    assert.equal(writes[2].meta.duration, writes[1].meta.duration);
    assert.deepEqual(calls.snapshots.map((entry) => entry.label), ["remove_fillers", "tighten_pauses", "duck_music"]);
    for (const snapshot of calls.snapshots) {
      assert.equal(snapshot.meta.author, "carlos");
      assert.equal(snapshot.meta.task, "t1");
      assert.deepEqual(snapshot.paths, ["projects/dead-zones/timeline.json"]);
    }
    assert.deepEqual(calls.loaded, ["projects/dead-zones/history.json"]);
    assert.deepEqual(calls.saved, [
      "projects/dead-zones/history.json",
      "projects/dead-zones/history.json",
      "projects/dead-zones/history.json",
    ]);
    assert.deepEqual(reverted.emitted, [
      { uri: "projects/dead-zones/timeline.json" },
      { uri: "projects/dead-zones/timeline.json" },
      { uri: "projects/dead-zones/timeline.json" },
    ]);
  });

  it("undoes Carlos's task by task, lists changes, undoes and redoes", async () => {
    const { video, history, calls } = studio();
    const { library } = fakeLibrary();
    const { reverted } = fakeReverted();
    const tools = videoTools(video, { history, library, projectFile, reverted });
    setActing("t1");
    try {
      await tool(tools, "cut_range").execute({ slug: "dead-zones", start: 1, end: 2 }, call());
    } finally {
      setActing(null);
    }
    await tool(tools, "set_volume").execute({ slug: "dead-zones", clip: "music", db: -3 }, call());

    const listed = fields(await tool(tools, "list_changes").execute({ slug: "dead-zones" }, call()));
    const changes = /** @type {Array<Record<string, unknown>>} */ (listed.changes);
    assert.equal(changes.length, 2);
    assert.deepEqual(Object.keys(changes[0]).sort(), ["author", "id", "label", "summary", "task", "time"]);
    assert.equal(changes[0].author, "carlos");
    assert.equal(changes[0].task, "t1");
    assert.equal(changes[1].author, "tool");
    assert.equal(changes[1].task, null);

    const undone = fields(await tool(tools, "undo_changes").execute({ slug: "dead-zones", task: "t1" }, call()));
    assert.equal(undone.undone, 1);
    assert.deepEqual(calls.undoTask, ["t1"]);
    assert.equal(calls.saved.length, 3);
    assert.equal(reverted.emitted.length, 3);

    const undoneOne = fields(await tool(tools, "undo").execute({ slug: "dead-zones" }, call()));
    assert.equal(undoneOne.undone, "set_volume");
    const redone = fields(await tool(tools, "redo").execute({ slug: "dead-zones" }, call()));
    assert.equal(redone.redone, "set_volume");
    assert.equal(calls.undos, 1);
    assert.equal(calls.redos, 1);
    assert.equal(calls.saved.length, 5);
    assert.equal(reverted.emitted.length, 5);
  });

  it("marks the timeline ranges an edit changed, by its author", async () => {
    const make = () => {
      const { video, history } = studio();
      const { library } = fakeLibrary();
      const { reverted } = fakeReverted();
      return videoTools(video, { history, library, projectFile, reverted });
    };

    await tool(make(), "cut_range").execute({ slug: "dead-zones", start: 1, end: 2 }, call());
    assert.equal(editMarks.peek()?.label, "cut_range");
    assert.equal(editMarks.peek()?.by, "tool");
    assert.deepEqual(editMarks.peek()?.ranges, [{ startMs: 1000, endMs: 2000 }]);

    await tool(make(), "duck_music").execute({ slug: "dead-zones" }, call());
    assert.equal(editMarks.peek()?.label, "duck_music");
    assert.deepEqual(editMarks.peek()?.ranges, [{ startMs: 0, endMs: 48000 }]);

    await tool(make(), "trim_clip").execute({ slug: "dead-zones", clip: "hook", start: 1, end: 3 }, call());
    assert.deepEqual(editMarks.peek()?.ranges, [{ startMs: 1000, endMs: 3000 }]);

    setActing("t2");
    /** @type {{ label: string, by: string, ranges: Array<{ startMs: number, endMs: number }> } | null} */
    let mark = null;
    try {
      await tool(make(), "remove_fillers").execute({ slug: "dead-zones" }, call());
      mark = editMarks.peek();
    } finally {
      setActing(null);
      markEdit(null);
    }
    assert.equal(mark?.label, "remove_fillers");
    assert.equal(mark?.by, "carlos");
    assert.ok(mark && mark.ranges.length > 0);
  });

  it("reads the transcript, finds moments and makes no edit", async () => {
    const { video, history, writes, calls } = studio();
    const { library } = fakeLibrary();
    const { reverted } = fakeReverted();
    const tools = videoTools(video, { history, library, projectFile, reverted });

    const read = tool(tools, "read_transcript");
    assert.deepEqual(read.annotations, { readOnly: true });
    const transcriptAnswer = fields(await read.execute({ slug: "dead-zones" }, call()));
    const words = /** @type {Array<Record<string, unknown>>} */ (transcriptAnswer.words);
    assert.equal(transcriptAnswer.clip, "hook");
    assert.equal(words.length, transcript.words.length);
    assert.deepEqual(words[0], { index: 0, text: "Welcome", start: 0.4, end: 0.8 });

    const find = tool(tools, "find_moments");
    assert.deepEqual(find.annotations, { readOnly: true });
    const found = fields(await find.execute({ slug: "dead-zones", words: "markup" }, call()));
    const moments = /** @type {Array<Record<string, unknown>>} */ (found.moments);
    assert.ok(moments.length >= 1);
    assert.equal(moments[0].text, "markup");
    assert.equal(typeof moments[0].start, "number");

    assert.equal(writes.length, 0);
    assert.equal(calls.snapshots.length, 0);
    assert.deepEqual(calls.loaded, ["projects/dead-zones/history.json"]);
  });

  it("deletes a project consequentially", async () => {
    const { video, deleted, history } = studio();
    const { library } = fakeLibrary();
    const { reverted } = fakeReverted();
    const deleteProjectTool = tool(videoTools(video, { history, library, projectFile, reverted }), "delete_project");
    assert.deepEqual(deleteProjectTool.annotations, { readOnly: false, consequential: true });
    const answer = fields(await deleteProjectTool.execute({ slug: "dead-zones" }, call()));
    assert.deepEqual(answer, { slug: "dead-zones", deleted: true });
    assert.deepEqual(deleted, ["dead-zones"]);
  });

  it("refuses invalid input", async () => {
    const { video, history } = studio();
    const { library } = fakeLibrary();
    const { reverted } = fakeReverted();
    const tools = videoTools(video, { history, library, projectFile, reverted });

    await assert.rejects(async () => { await tool(tools, "read_transcript").execute({}, call()); }, /slug is required/);
    await assert.rejects(async () => {
      await tool(tools, "cut_range").execute({ slug: "dead-zones", start: 5, end: 2 }, call());
    }, /greater than startMs/);
    await assert.rejects(async () => {
      await tool(tools, "tighten_pauses").execute({ slug: "dead-zones", longer_than: 0.2, keep: 0.5 }, call());
    }, /must not be longer/);
    await assert.rejects(async () => {
      await tool(tools, "move_clip").execute({ slug: "dead-zones", clip: "hook" }, call());
    }, /to must be a number/);
    await assert.rejects(async () => {
      await tool(tools, "cut_words").execute({ slug: "dead-zones", from: 3, to: 1 }, call());
    }, /from must not be after to/);
    await assert.rejects(async () => {
      await tool(tools, "undo_changes").execute({ slug: "dead-zones" }, call());
    }, /give since or task/);
    await assert.rejects(async () => {
      await tool(tools, "reframe").execute({ slug: "dead-zones", format: "4:3" }, call());
    }, /unknown format/);
  });
});
