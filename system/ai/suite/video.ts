/**
 * @file Video's real WebMCP tools over Studio's real history and an in-memory files backend, with
 * the 48 s episode fixture loaded as the "dead-zones" project. Each harness gets a fresh backend
 * and history, so one task's edits never leak into another's.
 */
// @ts-ignore JS module without a declaration file
import { clearHistory, configureFiles, history as studioHistory } from "../../../packages/carlos-studio/host/index.js";
// @ts-ignore JS module without a declaration file
import { MemoryFilesBackend } from "../../../packages/carlos-studio/host/memory.js";
// @ts-ignore JS module without a declaration file
import { videoTools } from "../../../apps/video/src/lib/tools.js";
// @ts-ignore JS module without a declaration file
import { fixture, projectFile, transcript } from "../../../apps/video/test/fixtures/episode.js";
import type { WebMcpTool } from "../../../packages/carlos-ai/index.ts";

/** The only project in the fresh simulated library. */
export const VIDEO_SLUG = "dead-zones";

const FRAME = "video-frame";
const OWNER = { kind: "app", id: "video", origin: "http://video.apps.localhost:8471" } as const;

/** One recorded change in the project's history. */
export interface VideoChange {
  id: number;
  label: string;
  author: string;
  task: string | null;
  time: number;
  summary: unknown;
}

/** The parts of a Studio timeline the suite's checks read. */
export interface VideoTimeline {
  meta?: { duration?: number };
  layers?: VideoLayer[];
}

/** A timeline layer with the fields the checks inspect. */
export interface VideoLayer {
  id?: string;
  type?: string;
  keyframes?: Array<{ prop?: string }>;
  pages?: Array<{ words?: Array<{ text?: string }> }>;
  [key: string]: unknown;
}

/** The result of a WebMCP tool call, shaped like the backend's frame call result. */
export interface VideoCallResult {
  status: "completed" | "error";
  output: string;
  error: string;
}

interface RawTool {
  name: string;
  title?: string;
  description: string;
  input: unknown;
  annotations?: { readOnly?: boolean; consequential?: boolean };
  execute: (input: unknown, options: { signal: AbortSignal }) => Promise<unknown> | unknown;
}

interface FilesBackend {
  read(path: string): Promise<string | null>;
  write(path: string, text: string): Promise<unknown>;
}

const jsonSchemaUrl = new URL("../../../../light/packages/light/types/json-schema.js", import.meta.url).href;
const { toJsonSchema } = (await import(jsonSchemaUrl)) as {
  toJsonSchema(input: unknown): unknown;
};

/** A fresh Video app session: its WebMCP tools, a call entry point, and the state checks read. */
export interface VideoHarness {
  readonly tools: WebMcpTool[];
  call(name: string, inputJson: string): Promise<VideoCallResult>;
  lengthMs(): number;
  changes(): VideoChange[];
  timeline(): VideoTimeline;
}

const fakeLibrary = () => ({
  library: {
    libraryHashFromUri: (uri: string): string | null => (uri.includes("episode.mp4") ? "abc123" : null),
    readTranscript: async (hashOrUri: string) => (hashOrUri === "abc123" ? structuredClone(transcript) : null),
  },
});

const fakeReverted = () => {
  const emitted: Array<{ uri: string }> = [];
  return {
    reverted: {
      emitted,
      emit: (event: { uri: string }) => {
        emitted.push(event);
      },
    },
  };
};

/** Builds a fresh project and Video's real tools over Studio's real history and an in-memory backend. */
export const createVideoHarness = (): VideoHarness => {
  const files = new MemoryFilesBackend() as unknown as FilesBackend;
  configureFiles(files as never);
  clearHistory();

  const video = {
    listProjects: async () => [{ slug: VIDEO_SLUG, name: "Dead Zones", kind: "video", updatedAt: "2026-12-14T10:00:00.000Z" }],
    readProject: async ({ slug }: { slug: string }) => {
      const text = await files.read(projectFile(slug, "timeline.json"));
      return {
        slug,
        project: { slug, name: "Dead Zones", kind: "video" },
        timeline: text === null ? null : JSON.parse(text),
      };
    },
    createProject: async () => ({ slug: "made", kind: "video", ok: true }),
    startProjectRender: () => ({ id: "render-1", slug: VIDEO_SLUG, started: true }),
    renderStatus: async () => ({ rendering: null, renders: [] }),
    writeTimeline: async ({ slug, timeline }: { slug: string; timeline: unknown }) => {
      await files.write(projectFile(slug, "timeline.json"), JSON.stringify(timeline));
    },
    deleteProject: async () => {},
  };

  const { library } = fakeLibrary();
  const { reverted } = fakeReverted();
  const raw = videoTools(video, {
    history: studioHistory,
    library,
    projectFile,
    reverted,
  } as never) as RawTool[];

  const listed: WebMcpTool[] = raw.map((entry) => {
    const schema = toJsonSchema(entry.input as never);
    if (typeof schema === "object" && schema !== null && "problem" in schema) {
      throw new Error(`${entry.name}: ${String((schema as { problem: unknown }).problem)}`);
    }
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

  let currentTimeline = fixture() as unknown as VideoTimeline;
  let currentChanges: VideoChange[] = [];

  const refresh = async (): Promise<void> => {
    const text = await files.read(projectFile(VIDEO_SLUG, "timeline.json"));
    if (text !== null) currentTimeline = JSON.parse(text) as VideoTimeline;
    const historySteps = (studioHistory as unknown as {
      steps(): Array<{ id: number; label: string; author: string; task: string | null; time: number; summary: unknown }>;
    }).steps();
    currentChanges = historySteps.map((step) => ({
      id: step.id,
      label: step.label,
      author: step.author,
      task: step.task,
      time: step.time,
      summary: step.summary,
    }));
  };

  const ready = (async () => {
    await files.write(projectFile(VIDEO_SLUG, "timeline.json"), JSON.stringify(fixture()));
    await refresh();
  })();

  const call = async (name: string, inputJson: string): Promise<VideoCallResult> => {
    await ready;
    configureFiles(files as never);
    const entry = raw.find((tool) => tool.name === name);
    if (entry === undefined) return { status: "error", output: "", error: `No Video tool named "${name}".` };
    try {
      const input = inputJson.trim().length === 0 ? {} : JSON.parse(inputJson);
      const result = await entry.execute(input, { signal: new AbortController().signal });
      await refresh();
      return { status: "completed", output: JSON.stringify(result), error: "" };
    } catch (error) {
      await refresh();
      return { status: "error", output: "", error: error instanceof Error ? error.message : String(error) };
    }
  };

  return {
    tools: listed,
    call,
    lengthMs: () => Number(currentTimeline.meta?.duration ?? 0),
    changes: () => currentChanges.slice(),
    timeline: () => currentTimeline,
  };
};
