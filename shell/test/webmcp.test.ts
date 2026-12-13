import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { WebMcp, ownerFromUrl, type WebMcpCdp } from "../src/webmcp.ts";
import type { WebMcpResult } from "../contract.ts";

type Listener = (params: Record<string, unknown>, sessionId: string | undefined) => void;

/** A DevTools connection that records commands and lets the test send events. */
class FakeCdp implements WebMcpCdp {
  listeners = new Map<string, Listener[]>();
  sent: { method: string; params: Record<string, unknown> | undefined; sessionId: string | undefined }[] = [];
  replies = new Map<string, (params: Record<string, unknown> | undefined, sessionId: string | undefined) => Record<string, unknown>>();

  on(method: string, fn: Listener): void {
    const list = this.listeners.get(method);
    if (list === undefined) this.listeners.set(method, [fn]);
    else list.push(fn);
  }

  send(method: string, params?: Record<string, unknown>, sessionId?: string): Promise<Record<string, unknown>> {
    this.sent.push({ method, params, sessionId });
    const reply = this.replies.get(method);
    return Promise.resolve(reply === undefined ? {} : reply(params, sessionId));
  }

  emit(method: string, params: Record<string, unknown>, sessionId?: string): void {
    for (const fn of this.listeners.get(method) ?? []) fn(params, sessionId);
  }

  calls(method: string): { params: Record<string, unknown> | undefined; sessionId: string | undefined }[] {
    return this.sent.filter((entry) => entry.method === method);
  }
}

/** A frame tree whose main frame has `url`, the way Page.getFrameTree answers it. */
const treeReply = (url: string, frameId = "f1") => () => ({
  frameTree: { frame: { id: frameId, url } },
});

const appUrl = "http://people.apps.localhost:8471/";
const siteUrl = "https://example.test/page";

const tool = (overrides: Record<string, unknown> = {}): Record<string, unknown> => ({
  name: "add_numbers",
  description: "Add two numbers",
  frameId: "f1",
  inputSchema: { type: "object", properties: { a: { type: "number" }, b: { type: "number" } } },
  annotations: { readOnly: true },
  ...overrides,
});

const attached = async (url: string, sessionId = "s1"): Promise<{ cdp: FakeCdp; webmcp: WebMcp }> => {
  const cdp = new FakeCdp();
  cdp.replies.set("Page.getFrameTree", treeReply(url));
  const webmcp = new WebMcp({ cdp, log: () => undefined });
  await webmcp.attach(sessionId);
  return { cdp, webmcp };
};

describe("WebMCP tools", () => {
  it("adds the tools a frame's page registers, with the app as their owner", async () => {
    const { cdp, webmcp } = await attached(appUrl);
    assert.deepEqual(cdp.calls("Page.enable").map((call) => call.sessionId), ["s1"]);
    assert.deepEqual(cdp.calls("WebMCP.enable").map((call) => call.sessionId), ["s1"]);

    cdp.emit("WebMCP.toolsAdded", { tools: [tool()] }, "s1");
    const tools = webmcp.tools();
    assert.equal(tools.length, 1);
    assert.equal(tools[0]?.owner.kind, "app");
    assert.equal(tools[0]?.owner.id, "people");
    assert.equal(tools[0]?.owner.origin, appUrl.slice(0, -1));
    assert.equal(tools[0]?.name, "add_numbers");
    assert.equal(tools[0]?.title, "add_numbers");
    assert.equal(tools[0]?.description, "Add two numbers");
    assert.deepEqual(tools[0]?.annotations, { readOnly: true, consequential: false, untrustedContent: false });
    assert.equal(tools[0]?.outputSchema, null);
    assert.equal(typeof tools[0]?.frame, "string");
  });

  it("takes a tool away when the page unregisters it, and names a site by its origin", async () => {
    const { cdp, webmcp } = await attached(siteUrl);
    cdp.emit("WebMCP.toolsAdded", { tools: [tool({ name: "search" })] }, "s1");
    assert.equal(webmcp.tools()[0]?.owner.kind, "site");
    assert.equal(webmcp.tools()[0]?.owner.id, "");
    assert.equal(webmcp.tools()[0]?.owner.origin, "https://example.test");

    cdp.emit("WebMCP.toolsRemoved", { tools: [{ toolId: "t1", name: "search", frameId: "f1" }] }, "s1");
    assert.deepEqual(webmcp.tools(), []);
  });

  it("clears the whole session's tools when the main frame navigates", async () => {
    const { cdp, webmcp } = await attached(appUrl);
    cdp.emit("WebMCP.toolsAdded", { tools: [tool()] }, "s1");
    assert.equal(webmcp.tools().length, 1);

    cdp.emit("Page.frameNavigated", { frame: { id: "f1", url: "https://other.test/" } }, "s1");
    assert.deepEqual(webmcp.tools(), []);

    cdp.emit("WebMCP.toolsAdded", { tools: [tool({ name: "next" })] }, "s1");
    assert.equal(webmcp.tools()[0]?.owner.kind, "site");
    assert.equal(webmcp.tools()[0]?.owner.origin, "https://other.test");
  });

  it("clears a subframe's tools when that frame navigates, not the rest", async () => {
    const { cdp, webmcp } = await attached(appUrl);
    cdp.emit("Page.frameNavigated", { frame: { id: "f2", parentId: "f1", url: "https://inner.test/" } }, "s1");
    cdp.emit("WebMCP.toolsAdded", { tools: [tool({ frameId: "f2", name: "sub" })] }, "s1");
    cdp.emit("WebMCP.toolsAdded", { tools: [tool({ frameId: "f1", name: "main" })] }, "s1");
    assert.equal(webmcp.tools().length, 2);

    cdp.emit("Page.frameNavigated", { frame: { id: "f2", parentId: "f1", url: "https://inner.test/" } }, "s1");
    assert.deepEqual(webmcp.tools().map((entry) => entry.name), ["main"]);
  });

  it("clears the session's tools when the frame detaches", async () => {
    const { cdp, webmcp } = await attached(appUrl);
    cdp.emit("WebMCP.toolsAdded", { tools: [tool()] }, "s1");
    webmcp.detach("s1");
    assert.deepEqual(webmcp.tools(), []);
  });

  it("matches a call to its response", async () => {
    const { cdp, webmcp } = await attached(appUrl);
    cdp.emit("WebMCP.toolsAdded", { tools: [tool()] }, "s1");
    cdp.replies.set("WebMCP.invokeTool", () => {
      setTimeout(() => cdp.emit("WebMCP.toolResponded", { invocationId: "inv1", status: "Completed", output: "5" }), 0);
      return { invocationId: "inv1" };
    });
    const frame = webmcp.tools()[0]?.frame ?? "";
    const answer = await webmcp.call(frame, "add_numbers", '{"a":2,"b":3}', 5000);
    assert.deepEqual(answer, { status: "completed", output: "5", error: "" });
    const invoked = cdp.calls("WebMCP.invokeTool")[0];
    assert.deepEqual(invoked?.params, { frameId: "f1", toolName: "add_numbers", input: { a: 2, b: 3 } });
  });

  it("answers an error from the tool's exception", async () => {
    const { cdp, webmcp } = await attached(appUrl);
    cdp.emit("WebMCP.toolsAdded", { tools: [tool()] }, "s1");
    cdp.replies.set("WebMCP.invokeTool", () => {
      setTimeout(() => cdp.emit("WebMCP.toolResponded", { invocationId: "inv1", status: "Error", errorText: "", exception: { description: "Error: no" } }), 0);
      return { invocationId: "inv1" };
    });
    const answer = await webmcp.call(webmcp.tools()[0]?.frame ?? "", "add_numbers", "{}", 5000);
    assert.deepEqual(answer, { status: "error", output: "", error: "Error: no" });
  });

  it("times out after the clamped limit and cancels the invocation", async () => {
    const { cdp, webmcp } = await attached(appUrl);
    cdp.emit("WebMCP.toolsAdded", { tools: [tool()] }, "s1");
    cdp.replies.set("WebMCP.invokeTool", () => ({ invocationId: "inv2" }));
    const answer = await webmcp.call(webmcp.tools()[0]?.frame ?? "", "add_numbers", "{}", 1);
    assert.equal(answer.status, "timeout");
    assert.deepEqual(cdp.calls("WebMCP.cancelInvocation")[0]?.params, { invocationId: "inv2" });
  });

  it("answers gone for a tool or frame it does not hold", async () => {
    const { webmcp } = await attached(appUrl);
    const gone = await webmcp.call("s1|f1", "add_numbers", "{}", 5000);
    assert.equal(gone.status, "gone");
    const unknown = await webmcp.call("s9|f9", "add_numbers", "{}", 5000);
    assert.equal(unknown.status, "gone");
  });

  it("answers gone when the frame detaches during a call", async () => {
    const { cdp, webmcp } = await attached(appUrl);
    cdp.emit("WebMCP.toolsAdded", { tools: [tool()] }, "s1");
    cdp.replies.set("WebMCP.invokeTool", () => ({ invocationId: "inv3" }));
    const frame = webmcp.tools()[0]?.frame ?? "";
    const pending: Promise<WebMcpResult> = webmcp.call(frame, "add_numbers", "{}", 5000);
    webmcp.detach("s1");
    assert.equal((await pending).status, "gone");
  });

  it("reads an app's owner from its URL and a site's from its origin", () => {
    assert.deepEqual(ownerFromUrl("http://messages.apps.localhost:8471/chat"), { kind: "app", id: "messages", origin: "http://messages.apps.localhost:8471" });
    assert.deepEqual(ownerFromUrl("https://example.test/a?b"), { kind: "site", id: "", origin: "https://example.test" });
    assert.deepEqual(ownerFromUrl("not a url"), { kind: "site", id: "", origin: "" });
  });
});
