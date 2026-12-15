/**
 * @file WebMCP: the tools a controlled frame's page registers, gathered over the DevTools
 * protocol. The backend enables the `WebMCP` domain on each controlled frame's session and keeps
 * the tools by frame; the page lists them and calls one. This module is the only place that knows
 * the domain's wire, because the standard moves to `window.toolManager` in 2027 (docs/webmcp.md).
 *
 * The protocol is honest only about the page's own unregistration: a navigation or a removed frame
 * sends nothing, so the table is cleared on the frame's `Page.frameNavigated` and on the session's
 * detach. Annotations arrive renamed (`readOnly`, `consequential`, `untrustedContent`).
 */
import type { WebMcpResult, WebMcpTool } from "../contract.ts";
import { defineService, method, type Service } from "../host/service.ts";

/** The part of a DevTools connection this module uses. */
export interface WebMcpCdp {
  on(method: string, fn: (params: Record<string, unknown>, sessionId: string | undefined) => void): void;
  send(method: string, params?: Record<string, unknown>, sessionId?: string, timeoutMs?: number): Promise<Record<string, unknown>>;
}

export interface WebMcpOptions {
  /** The DevTools connection, when it is already known (`bind` otherwise sets it). */
  cdp?: WebMcpCdp;
  /** Where an enablement failure goes; the console otherwise. */
  log?: (text: string) => void;
}

/** A tool invocation waiting for its `toolResponded`. */
interface PendingInvocation {
  frame: string;
  name: string;
  resolve: (result: WebMcpResult) => void;
  timer: ReturnType<typeof setTimeout>;
}

/** An object-shaped value as a record, or an empty record for anything else. */
const recordOf = (value: unknown): Record<string, unknown> => {
  if (typeof value === "object" && value !== null && !Array.isArray(value)) return value as Record<string, unknown>;
  return {};
};

/** The key a frame's tools are held under; opaque outside this module. */
const frameKey = (sessionId: string, frameId: string): string => sessionId + "|" + frameId;

/** The session and frame id in a key made by `frameKey`. */
const splitFrame = (frame: string): { sessionId: string; frameId: string } | null => {
  const at = frame.indexOf("|");
  if (at < 0) return null;
  return { sessionId: frame.slice(0, at), frameId: frame.slice(at + 1) };
};

/** Whether a frame key belongs to a session. */
const inSession = (frame: string, sessionId: string): boolean => frame.startsWith(sessionId + "|");

/**
 * Whom a tool belongs to, from the URL of the frame that registered it: a Light app served at
 * `http://<id>.apps.localhost:<port>/` is that app, anything else is a site at its origin.
 * @param url the frame's URL
 */
export const ownerFromUrl = (url: string): WebMcpTool["owner"] => {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return { kind: "site", id: "", origin: "" };
  }
  const suffix = ".apps.localhost";
  const host = parsed.hostname;
  if (host.endsWith(suffix)) {
    const id = host.slice(0, host.length - suffix.length);
    if (id.length > 0 && !id.includes(".")) return { kind: "app", id, origin: parsed.origin };
  }
  const origin = parsed.origin === "null" ? "" : parsed.origin;
  return { kind: "site", id: "", origin };
};

/** Walk a `Page.getFrameTree` tree, collecting each frame's URL by its id. */
const walkFrames = (node: unknown, into: Map<string, string>): void => {
  const record = recordOf(node);
  const frame = recordOf(record["frame"]);
  const id = frame["id"];
  const url = frame["url"];
  if (typeof id === "string" && typeof url === "string") into.set(id, url);
  const children = record["childFrames"];
  if (!Array.isArray(children)) return;
  for (const child of children) walkFrames(child, into);
};

/** How long an invocation may take: 1 to 120 seconds. */
const clampedTimeout = (ms: number): number => {
  if (!Number.isFinite(ms)) return 1000;
  return Math.min(120000, Math.max(1000, Math.round(ms)));
};

/** A `toolResponded` event as the page sees it. */
const resultOf = (params: Record<string, unknown>): WebMcpResult => {
  const status = params["status"];
  if (status === "Completed") {
    const output = params["output"];
    const text = typeof output === "string" ? output : output === undefined || output === null ? "" : JSON.stringify(output);
    return { status: "completed", output: text, error: "" };
  }
  if (status === "Canceled") return { status: "error", output: "", error: "the tool was cancelled" };
  const errorText = params["errorText"];
  if (typeof errorText === "string" && errorText.length > 0) return { status: "error", output: "", error: errorText };
  const description = recordOf(params["exception"])["description"];
  return { status: "error", output: "", error: typeof description === "string" && description.length > 0 ? description : "the tool failed" };
};

export class WebMcp {
  private cdp: WebMcpCdp | null;
  private log: (text: string) => void;
  /** The sessions of the controlled frames this module watches. */
  private sessions = new Set<string>();
  /** Each watched frame's URL, by frame key, to name its owner. */
  private urls = new Map<string, string>();
  /** Each watched session's main frame id, from its frame tree. */
  private mainFrames = new Map<string, string>();
  /** The tools by frame key, then by name. */
  private table = new Map<string, Map<string, WebMcpTool>>();
  /** Invocations waiting for a response, by invocation id. */
  private pending = new Map<string, PendingInvocation>();
  /** A response that arrived before its invocation was registered (reply and event in one chunk). */
  private early = new Map<string, Record<string, unknown>>();

  constructor(options: WebMcpOptions = {}) {
    this.cdp = options.cdp ?? null;
    this.log = options.log ?? ((text) => process.stderr.write("carlos-shell: " + text + "\n"));
    if (this.cdp !== null) this.bind(this.cdp);
  }

  /** Watch a DevTools connection's events; a launch's new connection replaces the last one. */
  bind(cdp: WebMcpCdp): void {
    this.reset();
    this.cdp = cdp;
    cdp.on("Page.frameNavigated", (params, sessionId) => this.onFrameNavigated(params, sessionId));
    cdp.on("WebMCP.toolsAdded", (params, sessionId) => this.onToolsAdded(params, sessionId));
    cdp.on("WebMCP.toolsRemoved", (params, sessionId) => this.onToolsRemoved(params, sessionId));
    cdp.on("WebMCP.toolResponded", (params) => this.onToolResponded(params));
  }

  /** Forget every session, tool and invocation (a new connection, or the browser gone). */
  reset(): void {
    for (const pending of this.pending.values()) {
      clearTimeout(pending.timer);
      pending.resolve({ status: "gone", output: "", error: "the browser is gone" });
    }
    this.pending.clear();
    this.early.clear();
    this.sessions.clear();
    this.urls.clear();
    this.mainFrames.clear();
    this.table.clear();
  }

  /**
   * Watch one controlled frame's session: learn its frame tree, then turn the domain on so the
   * page's earlier tools are replayed and later ones announced.
   * @param sessionId the frame's session
   */
  async attach(sessionId: string): Promise<void> {
    const cdp = this.cdp;
    if (cdp === null) return;
    this.sessions.add(sessionId);
    try {
      await cdp.send("Page.enable", {}, sessionId);
      await this.refresh(sessionId);
      await cdp.send("WebMCP.enable", {}, sessionId);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      this.log("a frame's WebMCP tools could not be gathered: " + message);
    }
  }

  /** Stop watching a session and forget its tools; a detached frame sends nothing itself. */
  detach(sessionId: string): void {
    if (!this.sessions.has(sessionId)) return;
    this.sessions.delete(sessionId);
    this.clearSession(sessionId);
  }

  /** The tools as they stand now. */
  tools(): WebMcpTool[] {
    const all: WebMcpTool[] = [];
    for (const table of this.table.values()) all.push(...table.values());
    return all;
  }

  /**
   * Run one tool. The input is handed on as given (Carlos checks it against the schema, not the
   * backend); the answer comes from the matching `toolResponded`, a timeout cancels it, and a
   * tool the table no longer holds is gone.
   * @param frame the tool's opaque frame key
   * @param name the tool's name
   * @param input the input as a JSON string
   * @param timeoutMs 1 to 120 seconds
   */
  async call(frame: string, name: string, input: string, timeoutMs: number): Promise<WebMcpResult> {
    const cdp = this.cdp;
    const where = splitFrame(frame);
    if (cdp === null || where === null || !this.sessions.has(where.sessionId)) return { status: "gone", output: "", error: "the frame is gone" };
    const table = this.table.get(frame);
    if (table === undefined || !table.has(name)) return { status: "gone", output: "", error: "the tool is gone" };
    let parsed: unknown;
    try {
      parsed = JSON.parse(input) as unknown;
    } catch {
      return { status: "error", output: "", error: "the input is not JSON" };
    }
    let invocationId = "";
    try {
      const reply = await cdp.send("WebMCP.invokeTool", { frameId: where.frameId, toolName: name, input: parsed }, where.sessionId);
      const id = reply["invocationId"];
      if (typeof id !== "string") return { status: "error", output: "", error: "the tool invocation was not acknowledged" };
      invocationId = id;
    } catch (error) {
      if (!this.sessions.has(where.sessionId) || this.table.get(frame)?.has(name) !== true) return { status: "gone", output: "", error: "the frame is gone" };
      return { status: "error", output: "", error: error instanceof Error ? error.message : String(error) };
    }
    // The frame or tool may have gone while the invocation was being acknowledged.
    if (!this.sessions.has(where.sessionId) || this.table.get(frame)?.has(name) !== true) return { status: "gone", output: "", error: "the frame is gone" };
    const early = this.early.get(invocationId);
    if (early !== undefined) {
      this.early.delete(invocationId);
      return resultOf(early);
    }
    const limit = clampedTimeout(timeoutMs);
    return new Promise<WebMcpResult>((resolve) => {
      const timer = setTimeout(() => {
        this.pending.delete(invocationId);
        cdp.send("WebMCP.cancelInvocation", { invocationId }, where.sessionId).catch(() => undefined);
        resolve({ status: "timeout", output: "", error: "the tool did not answer within " + String(limit / 1000) + " s" });
      }, limit);
      this.pending.set(invocationId, { frame, name, resolve, timer });
    });
  }

  /** Learn a session's frame URLs (a frame may have navigated before the domain was on). */
  private async refresh(sessionId: string): Promise<void> {
    const cdp = this.cdp;
    if (cdp === null) return;
    try {
      const tree = await cdp.send("Page.getFrameTree", {}, sessionId);
      const root = recordOf(tree["frameTree"]);
      const main = recordOf(root["frame"])["id"];
      if (typeof main === "string") this.mainFrames.set(sessionId, main);
      const found = new Map<string, string>();
      walkFrames(root, found);
      for (const [id, url] of found) this.urls.set(frameKey(sessionId, id), url);
    } catch {
      // Without the tree a tool has no owner yet; the next navigation fills it in.
    }
  }

  /** @param params a Page.frameNavigated event's @param sessionId */
  private onFrameNavigated(params: Record<string, unknown>, sessionId: string | undefined): void {
    if (sessionId === undefined || !this.sessions.has(sessionId)) return;
    const frame = recordOf(params["frame"]);
    const id = frame["id"];
    const url = frame["url"];
    if (typeof id !== "string" || typeof url !== "string") return;
    const parent = frame["parentId"];
    if (typeof parent !== "string") {
      // The main frame's navigation replaces every document in the session.
      this.clearSession(sessionId);
      this.mainFrames.set(sessionId, id);
    } else {
      this.clearFrame(frameKey(sessionId, id));
    }
    this.urls.set(frameKey(sessionId, id), url);
  }

  /** @param params a WebMCP.toolsAdded event's @param sessionId */
  private onToolsAdded(params: Record<string, unknown>, sessionId: string | undefined): void {
    if (sessionId === undefined || !this.sessions.has(sessionId)) return;
    const tools = params["tools"];
    if (!Array.isArray(tools)) return;
    const add = (): void => {
      for (const tool of tools) this.addTool(sessionId, recordOf(tool));
    };
    const missing = tools.some((tool) => {
      const frameId = recordOf(tool)["frameId"];
      return typeof frameId !== "string" || !this.urls.has(frameKey(sessionId, frameId));
    });
    if (missing) void this.refresh(sessionId).then(add);
    else add();
  }

  /** @param params a WebMCP.toolsRemoved event's @param sessionId */
  private onToolsRemoved(params: Record<string, unknown>, sessionId: string | undefined): void {
    if (sessionId === undefined || !this.sessions.has(sessionId)) return;
    const tools = params["tools"];
    if (!Array.isArray(tools)) return;
    for (const tool of tools) {
      const record = recordOf(tool);
      const frameId = record["frameId"];
      const name = record["name"];
      if (typeof frameId !== "string" || typeof name !== "string") continue;
      const key = frameKey(sessionId, frameId);
      const table = this.table.get(key);
      if (table === undefined) continue;
      table.delete(name);
      if (table.size === 0) this.table.delete(key);
      this.settleFrame(key);
    }
  }

  /** @param params a WebMCP.toolResponded event's */
  private onToolResponded(params: Record<string, unknown>): void {
    const id = params["invocationId"];
    if (typeof id !== "string") return;
    const pending = this.pending.get(id);
    if (pending === undefined) {
      // The response can share a chunk with the reply that named it.
      this.early.set(id, params);
      if (this.early.size > 100) {
        const oldest = this.early.keys().next();
        if (oldest.done !== true) this.early.delete(oldest.value);
      }
      return;
    }
    this.pending.delete(id);
    clearTimeout(pending.timer);
    pending.resolve(resultOf(params));
  }

  /** @param sessionId @param tool a Tool from toolsAdded */
  private addTool(sessionId: string, tool: Record<string, unknown>): void {
    const frameId = tool["frameId"];
    const name = tool["name"];
    if (typeof frameId !== "string" || typeof name !== "string" || name.length === 0) return;
    const key = frameKey(sessionId, frameId);
    const annotations = recordOf(tool["annotations"]);
    const outputSchema = tool["outputSchema"];
    const entry: WebMcpTool = {
      frame: key,
      owner: ownerFromUrl(this.urls.get(key) ?? ""),
      name,
      title: typeof tool["title"] === "string" ? tool["title"] : name,
      description: typeof tool["description"] === "string" ? tool["description"] : "",
      inputSchema: tool["inputSchema"] ?? null,
      outputSchema: outputSchema === undefined ? null : outputSchema,
      annotations: {
        readOnly: annotations["readOnly"] === true,
        consequential: annotations["consequential"] === true,
        untrustedContent: annotations["untrustedContent"] === true,
      },
    };
    const table = this.table.get(key);
    if (table === undefined) this.table.set(key, new Map([[name, entry]]));
    else table.set(name, entry);
  }

  /** Forget a frame's tools and answer its pending invocations as gone. */
  private clearFrame(key: string): void {
    this.table.delete(key);
    this.settleFrame(key);
  }

  /** Forget a session's frames, URLs and tools, and answer its pending invocations as gone. */
  private clearSession(sessionId: string): void {
    for (const key of [...this.table.keys()]) if (inSession(key, sessionId)) this.table.delete(key);
    for (const key of [...this.urls.keys()]) if (inSession(key, sessionId)) this.urls.delete(key);
    this.mainFrames.delete(sessionId);
    for (const [id, pending] of [...this.pending]) {
      if (!inSession(pending.frame, sessionId)) continue;
      this.pending.delete(id);
      clearTimeout(pending.timer);
      pending.resolve({ status: "gone", output: "", error: "the frame is gone" });
    }
  }

  /** Answer the pending invocations for one frame as gone. */
  private settleFrame(key: string): void {
    for (const [id, pending] of [...this.pending]) {
      if (pending.frame !== key) continue;
      this.pending.delete(id);
      clearTimeout(pending.timer);
      pending.resolve({ status: "gone", output: "", error: "the tool is gone" });
    }
  }
}

export const webmcpService = (webmcp: WebMcp): Service =>
  defineService({
    name: "webmcp",
    methods: [
      method("webmcpTools", [], () => {
        const value: unknown = webmcp.tools();
        return Promise.resolve(value);
      }),
      method("webmcpCall", ["string", "string", "string", "number"], (args) =>
        webmcp.call(args.str(0), args.str(1), args.str(2), args.num(3)),
      ),
    ],
  });
