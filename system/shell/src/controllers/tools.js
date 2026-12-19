/**
 * @file The tools the apps' and sites' controlled frames register with WebMCP: what the backend
 * lists, refreshed as its `webmcp` events arrive (debounced), the frame tags the frame views
 * register for their tabs and windows, which tools and owner are in front, and the one thin call
 * the pane uses to run a tool. The pure calculations live in lib/tools-front.js.
 */
import { Controller } from "@lightstart/light/controller/class";
import { computed, signal } from "@lightstart/light/signals";
import { t } from "@lightstart/i18n";
import { TOOLS, runTool } from "@carlos/ai";
import { backend } from "../lib/backend/index.js";
import { savedAppKeys } from "../lib/app-ids.js";
import { originOfUrl } from "../lib/frame.js";
import { formFields, inputFrom, labelOf, missingRequired } from "../lib/schema-form.js";
import { idOfWindow } from "../lib/installed.js";
import { answerLines } from "../lib/tool-answer.js";
import { frameKey, frontOwnerOf, frontTagOf, toolsByTag, toolsInFront } from "../lib/tools-front.js";
import apps from "./apps.js";
import browser from "./browser.js";
import windows from "./windows.js";

/** @import { Signal } from "@lightstart/light/signals" */
/** @import { Tool } from "@carlos/ai" */
/** @import { WebMcpResult, WebMcpTool } from "../../../backend/contract.ts" */
/** @typedef {WebMcpTool & { kind?: "system", system?: Tool }} PaneTool */
/** @typedef {{ at: number, tool: string, title: string, by: "you" | "carlos", summary: string }} RanEntry */

const REFRESH_MS = 100;
const DEFAULT_TIMEOUT_MS = 10000;
const RAN_KEY = "carlos-tools-ran";
const RAN_LIMIT = 50;
const RAN_AGE_MS = 30 * 24 * 60 * 60 * 1000;

/** The home pane's tools, in the order it lists them. */
const HOME_TOOL_NAMES = [
  "set_brightness",
  "set_volume",
  "set_muted",
  "set_wifi",
  "set_mobile_data",
  "set_airplane",
  "set_blocking",
  "device_status",
];

/** @returns {PaneTool[]} */
const homeToolsOf = () => {
  /** @type {PaneTool[]} */
  const list = [];
  for (const name of HOME_TOOL_NAMES) {
    const tool = TOOLS.find((entry) => entry.name === name);
    if (tool === undefined) continue;
    const key = "tools.system." + name;
    const label = t(key);
    list.push({
      kind: "system",
      system: tool,
      frame: "",
      tag: null,
      owner: { kind: "app", id: "carlOS", origin: "" },
      name: tool.name,
      title: label === key ? labelOf(name) : label,
      description: tool.description,
      inputSchema: tool.inputSchema,
      outputSchema: null,
      annotations: { readOnly: name === "device_status", consequential: false, untrustedContent: false },
    });
  }
  return list;
};

/**
 * The key an owner's log is kept under: a site's origin, an app's id, or carlOS itself at home.
 * @param {unknown} owner
 * @returns {string}
 */
const ownerKeyOf = (owner) => {
  if (typeof owner === "string") return owner;
  if (owner === null || owner === undefined) return "carlOS";
  if (typeof owner !== "object" || Array.isArray(owner)) return "";
  const record = /** @type {Record<string, unknown>} */ (owner);
  if (record.kind === "site") {
    if (typeof record.origin === "string" && record.origin.length > 0) return record.origin;
    return typeof record.id === "string" ? record.id : "";
  }
  if (record.kind === "app") {
    if (typeof record.id === "string" && record.id.length > 0) return record.id;
    return typeof record.origin === "string" ? record.origin : "";
  }
  if (typeof record.origin === "string" && record.origin.length > 0) return record.origin;
  if (typeof record.id === "string") return record.id;
  return "";
};

/**
 * Drop entries past 30 days, keep each owner's newest 50 and sort them newest first.
 * @param {unknown} value
 * @param {number} now
 * @returns {Record<string, RanEntry[]>}
 */
const pruneRan = (value, now) => {
  /** @type {Record<string, RanEntry[]>} */
  const out = {};
  if (typeof value !== "object" || value === null || Array.isArray(value)) return out;
  const cutoff = now - RAN_AGE_MS;
  for (const [owner, list] of Object.entries(value)) {
    if (!Array.isArray(list)) continue;
    /** @type {RanEntry[]} */
    const entries = [];
    for (const item of list) {
      if (typeof item !== "object" || item === null || Array.isArray(item)) continue;
      const record = /** @type {Record<string, unknown>} */ (item);
      const at = typeof record.at === "number" && Number.isFinite(record.at) ? record.at : 0;
      if (at < cutoff) continue;
      const tool = typeof record.tool === "string" ? record.tool : "";
      const title = typeof record.title === "string" && record.title.length > 0 ? record.title : tool;
      const by = record.by === "carlos" ? "carlos" : "you";
      const summary = typeof record.summary === "string" ? record.summary : "";
      entries.push({ at, tool, title, by, summary });
    }
    entries.sort((a, b) => b.at - a.at);
    if (entries.length > 0) out[owner] = entries.slice(0, RAN_LIMIT);
  }
  return out;
};

/** @returns {Record<string, RanEntry[]>} */
const loadRan = () => {
  try {
    const raw = globalThis.localStorage?.getItem(RAN_KEY);
    if (raw === null || raw === undefined || raw.length === 0) return {};
    return pruneRan(savedAppKeys(JSON.parse(raw)), Date.now());
  } catch {
    return {};
  }
};

/** @param {Record<string, RanEntry[]>} data @returns {void} */
const persistRan = (data) => {
  try {
    globalThis.localStorage?.setItem(RAN_KEY, JSON.stringify(data));
  } catch {}
};

/**
 * One line for the log, 80 characters at most: the answer's first row or its text.
 * @param {WebMcpResult} result
 * @returns {string}
 */
const summaryOf = (result) => {
  let text = "";
  if (result.status === "completed") {
    const lines = answerLines(result.output);
    if (lines.kind === "rows") {
      const first = lines.rows[0];
      text = first === undefined ? "" : first.key + ": " + first.value;
    } else if (lines.kind === "table") {
      const first = lines.rows[0];
      text = first === undefined ? "" : first.join(" · ");
    } else text = lines.text;
  } else text = result.error;
  return text.replace(/\s+/g, " ").trim().slice(0, 80);
};

class Tools extends Controller {
  /** The tools the backend listed last. @type {Signal<WebMcpTool[]>} */
  all = signal(/** @type {WebMcpTool[]} */ ([]));
  /** The frame tags the frame views registered, by kind and id. @type {Signal<Map<string, string>>} */
  _tags = signal(/** @type {Map<string, string>} */ (new Map()));
  /** The tags of frames in private tabs, which Carlos never sees. @type {Signal<Set<string>>} */
  _privateTags = signal(/** @type {Set<string>} */ (new Set()));
  /** The listed tools grouped by their frame tag. */
  byTag = computed(() => toolsByTag(this.all.value));
  /** The tag of the frame in front: the Browser's active tab, or an app window's; null when none. */
  frontTag = computed(() => frontTagOf(windows.front.value, browser.activeId.value, this._tags.value));
  /** The tools whose tag is the one in front; none when the front tab is private. */
  front = computed(() => {
    const tag = this.frontTag.value;
    if (tag !== null && this._privateTags.value.has(tag)) return [];
    return toolsInFront(this.all.value, tag);
  });
  /** carlOS's own controls at home: Carlos's built-in device tools. */
  homeTools = computed(() => homeToolsOf());
  /** The tools the pane lists: the front frame's, or carlOS's own at home. */
  paneTools = computed(() => (windows.front.value === null ? this.homeTools.value : this.front.value));
  /** Who is in front: the owner of its tools, else the Browser tab's origin or the app's id and name. */
  frontOwner = computed(() => {
    const front = windows.front.value;
    const activeId = browser.activeId.value;
    const tab = browser.tabs.value.find((entry) => entry.id === activeId) ?? null;
    const activeTabOrigin = tab === null || tab.private === true ? "" : originOfUrl(tab.url);
    const frontTools = this.front.value;
    const firstOwner = frontTools[0]?.owner;
    let appId = "";
    if (front !== null && front !== "browser") appId = idOfWindow(front) ?? front;
    else if (firstOwner !== undefined && firstOwner.kind === "app") appId = firstOwner.id;
    const appName = appId.length === 0 ? "" : apps.byId(appId)?.name ?? apps.shell.value.find((entry) => entry.id === appId)?.name ?? appId;
    return frontOwnerOf({ front, activeTabOrigin, appId, appName, frontTools });
  });

  /** Whether the tools pane is open. @type {Signal<boolean>} */
  paneOpen = signal(false);
  /** How far the edge swipe has pulled the pane in, 0 to 1. @type {Signal<number>} */
  pull = signal(0);
  /** The tool the pane's form shows, or null for the list. @type {Signal<PaneTool | null>} */
  selected = signal(/** @type {PaneTool | null} */ (null));
  /** The form's field values, by field name. @type {Signal<Record<string, unknown>>} */
  values = signal(/** @type {Record<string, unknown>} */ ({}));
  /** The last answer and the tool that gave it, or null. @type {Signal<{ result: WebMcpResult, tool: PaneTool } | null>} */
  answer = signal(/** @type {{ result: WebMcpResult, tool: PaneTool } | null} */ (null));
  /** Whether a tool is being run. @type {Signal<boolean>} */
  busy = signal(false);
  /** What ran on each owner, newest first, kept in localStorage (`carlos-tools-ran`). @type {Signal<Record<string, RanEntry[]>>} */
  _ran = signal(loadRan());

  /** @type {Set<string>} */
  _frames = new Set();
  /** @type {Set<string>} */
  _asking = new Set();
  /** @type {ReturnType<typeof setTimeout> | null} */
  _timer = null;

  constructor() {
    super("tools");
  }

  connected() {
    this.$own(backend().on("webmcp", (event) => this._onWebMcp(event)));
    this.$own(() => {
      if (this._timer !== null) clearTimeout(this._timer);
      this._timer = null;
    });
    void this.refresh();
    return null;
  }

  /**
   * The tag of a frame the views hold, by kind ("tab" or "window") and id (the tab or window id).
   * @param {string} kind
   * @param {string} id
   * @param {string} tag
   * @param {boolean} [isPrivate] whether the frame is a private tab's.
   * @returns {void}
   */
  register(kind, id, tag, isPrivate = false) {
    if (id.length === 0 || tag.length === 0) return;
    const key = frameKey(kind, id);
    const current = this._tags.peek();
    const oldTag = current.get(key);
    if (oldTag !== tag) {
      const next = new Map(current);
      next.set(key, tag);
      this._tags.value = next;
    }
    const currentPrivate = this._privateTags.peek();
    const nextPrivate = new Set(currentPrivate);
    if (oldTag !== undefined && oldTag !== tag) nextPrivate.delete(oldTag);
    if (isPrivate) nextPrivate.add(tag);
    else nextPrivate.delete(tag);
    if (nextPrivate.size !== currentPrivate.size || [...nextPrivate].some((entry) => !currentPrivate.has(entry)))
      this._privateTags.value = nextPrivate;
  }

  /**
   * Forget a frame's tag when its tab or window goes.
   * @param {string} kind
   * @param {string} id
   * @returns {void}
   */
  unregister(kind, id) {
    const key = frameKey(kind, id);
    const current = this._tags.peek();
    if (!current.has(key)) return;
    const oldTag = current.get(key);
    const next = new Map(current);
    next.delete(key);
    this._tags.value = next;
    const currentPrivate = this._privateTags.peek();
    if (oldTag !== undefined && currentPrivate.has(oldTag)) {
      const nextPrivate = new Set(currentPrivate);
      nextPrivate.delete(oldTag);
      this._privateTags.value = nextPrivate;
    }
  }

  /** The tags of the frames in private tabs, which Carlos is never offered. @returns {Set<string>} */
  privateTags() {
    return new Set(this._privateTags.peek());
  }

  /** Read the backend's list again now. @returns {Promise<void>} */
  async refresh() {
    try {
      const listed = await backend().call.webmcpTools();
      if (!Array.isArray(listed)) return;
      this.all.value = listed;
      this._frames = new Set(listed.map((tool) => tool.frame));
    } catch {}
  }

  _scheduleRefresh() {
    if (this._timer !== null) clearTimeout(this._timer);
    this._timer = setTimeout(() => {
      this._timer = null;
      void this.refresh();
    }, REFRESH_MS);
  }

  /** @param {{ frame: string, tag: string | null, owner: unknown, count: number }} event */
  _onWebMcp(event) {
    if (event.tag === null && this._frames.has(event.frame) && !this._asking.has(event.frame)) {
      this._asking.add(event.frame);
      void Promise.resolve()
        .then(() => backend().call.webmcpTag(event.frame))
        .then(
          () => undefined,
          () => undefined,
        )
        .finally(() => {
          this._asking.delete(event.frame);
          this._scheduleRefresh();
        });
    }
    this._scheduleRefresh();
  }

  openPane() {
    this.paneOpen.value = true;
    this.pull.value = 0;
    this.back();
  }

  closePane() {
    this.paneOpen.value = false;
    this.pull.value = 0;
    this.back();
  }

  /** @param {PaneTool} tool */
  select(tool) {
    this.selected.value = tool;
    this.answer.value = null;
    const form = formFields(tool.inputSchema);
    /** @type {Record<string, unknown>} */
    const values = {};
    if ("fields" in form) {
      for (const field of form.fields) if (field.defaultValue !== undefined) values[field.name] = field.defaultValue;
    }
    this.values.value = values;
  }

  back() {
    this.selected.value = null;
    this.answer.value = null;
    this.values.value = {};
  }

  /**
   * Set one of the form's fields.
   * @param {string} name
   * @param {unknown} value
   */
  setValue(name, value) {
    this.values.value = { ...this.values.value, [name]: value };
  }

  /**
   * What ran on an owner, newest first, at most its last 50 entries of the last 30 days.
   * @param {unknown} owner a site's origin, an app's id, or null for carlOS at home
   * @returns {RanEntry[]}
   */
  ranFor(owner) {
    const key = ownerKeyOf(owner);
    if (key.length === 0) return [];
    const cutoff = Date.now() - RAN_AGE_MS;
    return (this._ran.value[key] ?? []).filter((entry) => entry.at >= cutoff).sort((a, b) => b.at - a.at);
  }

  /**
   * Add a run to the owner's log and keep it in localStorage.
   * @param {{ owner: unknown, tool: string | { name?: string, title?: string }, by?: string, summary?: string }} entry
   * @returns {void}
   */
  record(entry) {
    const key = ownerKeyOf(entry.owner);
    if (key.length === 0) return;
    const now = Date.now();
    const tool = typeof entry.tool === "string" ? entry.tool : typeof entry.tool?.name === "string" ? entry.tool.name : "";
    const givenTitle = typeof entry.tool === "object" && entry.tool !== null && typeof entry.tool.title === "string" ? entry.tool.title.trim() : "";
    const title = givenTitle.length > 0 ? givenTitle : this._titleFor(tool);
    /** @type {"you" | "carlos"} */
    const by = entry.by === "carlos" ? "carlos" : "you";
    const summary = String(entry.summary ?? "").replace(/\s+/g, " ").trim();
    const current = pruneRan(this._ran.peek(), now);
    const previous = current[key] ?? [];
    /** @type {RanEntry} */
    const item = { at: now, tool, title, by, summary };
    const next = { ...current, [key]: [item, ...previous].slice(0, RAN_LIMIT) };
    this._ran.value = next;
    persistRan(next);
  }

  /** A tool's title from the pane's list, the backend's list, or its name. @param {string} name @returns {string} */
  _titleFor(name) {
    const inPane = this.paneTools.peek().find((entry) => entry.name === name);
    if (inPane !== undefined && inPane.title.trim().length > 0) return inPane.title.trim();
    const listed = this.all.peek().find((entry) => entry.name === name);
    if (listed !== undefined && listed.title.trim().length > 0) return listed.title.trim();
    const key = "tools.system." + name;
    const label = t(key);
    if (label !== key) return label;
    return labelOf(name) || name;
  }

  /** Run the selected tool with the form's input. @returns {Promise<void>} */
  async runSelected() {
    const tool = this.selected.value;
    if (tool === null || this.busy.value) return;
    const form = formFields(tool.inputSchema);
    if (!("fields" in form)) return;
    const values = this.values.value;
    if (missingRequired(form.fields, values).length > 0) return;
    const input = inputFrom(form.fields, values);
    this.busy.value = true;
    try {
      /** @type {WebMcpResult} */
      let result;
      try {
        result = await this.run(tool, input);
      } catch (error) {
        result = { status: "error", output: "", error: error instanceof Error ? error.message : String(error) };
      }
      this.answer.value = { result, tool };
      const owner = this.frontOwner.value ?? (tool.kind === "system" ? null : tool.owner);
      this.record({ owner, tool: tool.name, by: "you", summary: summaryOf(result) });
    } finally {
      this.busy.value = false;
    }
  }

  /**
   * Run one of the frames' tools, or one of carlOS's own at home, for the pane.
   * @param {PaneTool} tool
   * @param {unknown} input
   * @param {{ timeoutMs?: number }} [options]
   * @returns {Promise<WebMcpResult>}
   */
  run(tool, input, options = {}) {
    if (tool.kind === "system") {
      const original = tool.system;
      if (original === undefined) return Promise.resolve({ status: "error", output: "", error: "This tool is not available." });
      return (async () => {
        const { default: carlos } = await import("./carlos.js");
        const env = await carlos.environment();
        const outcome = await runTool(original, env, input);
        return {
          status: outcome.isError === true ? "error" : "completed",
          output: outcome.text,
          error: outcome.isError === true ? outcome.text : "",
        };
      })();
    }
    return Promise.resolve(backend().call.webmcpCall(tool.frame, tool.name, JSON.stringify(input ?? {}), options.timeoutMs ?? DEFAULT_TIMEOUT_MS));
  }
}

export default new Tools();
