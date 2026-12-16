/**
 * @file Carlos's tools as a turn sees them: his own, then those the apps' and sites' frames register
 * with WebMCP (docs/webmcp.md), read from the backend each time the loop asks, so a tool a page
 * registers or removes during a turn is in the next step. The apps the person installed, carlOS's
 * own among them, are trusted by Carlos's rule (what an app marks consequential still asks); a site,
 * and an app frame that is not installed, asks before anything but a read-only tool.
 */
import { TOOLS, frameTools, mergeTools } from "@carlos/ai";
import { frontFirst } from "./tools-front.js";

/** @import { CarlosChoice, Tool, WebMcpResult } from "@carlos/ai" */
/** @import { WebMcpTool } from "../../../backend/contract.ts" */

const LIST_TIMEOUT_MS = 2000;

/**
 * @typedef {{
 *   webmcpTools: () => Promise<WebMcpTool[]>,
 *   webmcpCall: (frame: string, name: string, input: string, timeoutMs: number) => Promise<WebMcpResult>,
 * }} FrameToolCalls
 */

/**
 * A function answering the turn's tools now: Carlos's own and the frames', the front frame's tools
 * first and the rest kept, the frames' left out when the backend cannot be asked (Carlos keeps his
 * own).
 * @param {{ call: FrameToolCalls, isInstalledApp: (id: string) => boolean, frontTag?: () => string | null, privateTags?: () => Set<string>, siteChoice?: (origin: string) => CarlosChoice, log?: (text: string) => void }} options
 * @returns {() => Promise<Tool[]>}
 */
export const turnTools = (options) => async () => {
  /** @type {WebMcpTool[]} */
  let listed = [];
  try {
    listed = await Promise.race([
      options.call.webmcpTools(),
      new Promise((_resolve, reject) => setTimeout(() => reject(new Error("the backend did not list the frames' tools")), LIST_TIMEOUT_MS)),
    ]);
  } catch {
    return TOOLS;
  }
  const privateTags = options.privateTags?.() ?? new Set();
  const visible = privateTags.size === 0 ? listed : listed.filter((tool) => typeof tool.tag !== "string" || !privateTags.has(tool.tag));
  const { tools, skipped } = frameTools(frontFirst(visible, options.frontTag?.() ?? null), {
    call: (frame, name, input, timeoutMs) => options.call.webmcpCall(frame, name, input, timeoutMs),
    trusted: (owner) => owner.kind === "app" && options.isInstalledApp(owner.id),
    choice: (owner) => (owner.kind === "site" ? options.siteChoice?.(owner.origin) ?? "read" : "read"),
  });
  for (const entry of skipped) options.log?.(`carlos: left out ${entry.name}: ${entry.reason}`);
  return mergeTools(TOOLS, tools);
};
