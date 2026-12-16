/**
 * @file The tools the apps' and sites' controlled frames register with WebMCP: what the backend
 * lists, refreshed as its `webmcp` events arrive (debounced), the frame tags the frame views
 * register for their tabs and windows, which tools and owner are in front, and the one thin call
 * the pane uses to run a tool. The pure calculations live in lib/tools-front.js.
 */
import { Controller } from "@lightstart/light/controller/class";
import { computed, signal } from "@lightstart/light/signals";
import { backend } from "../lib/backend/index.js";
import { originOfUrl } from "../lib/frame.js";
import { formFields, inputFrom, missingRequired } from "../lib/schema-form.js";
import { idOfWindow } from "../lib/installed.js";
import { frameKey, frontOwnerOf, frontTagOf, toolsByTag, toolsInFront } from "../lib/tools-front.js";
import apps from "./apps.js";
import browser from "./browser.js";
import windows from "./windows.js";

/** @import { Signal } from "@lightstart/light/signals" */
/** @import { WebMcpResult, WebMcpTool } from "../../../backend/contract.ts" */

const REFRESH_MS = 100;
const DEFAULT_TIMEOUT_MS = 10000;

class Tools extends Controller {
  /** The tools the backend listed last. @type {Signal<WebMcpTool[]>} */
  all = signal(/** @type {WebMcpTool[]} */ ([]));
  /** The frame tags the frame views registered, by kind and id. @type {Signal<Map<string, string>>} */
  _tags = signal(/** @type {Map<string, string>} */ (new Map()));
  /** The listed tools grouped by their frame tag. */
  byTag = computed(() => toolsByTag(this.all.value));
  /** The tag of the frame in front: the Browser's active tab, or an app window's; null when none. */
  frontTag = computed(() => frontTagOf(windows.front.value, browser.activeId.value, this._tags.value));
  /** The tools whose tag is the one in front. */
  front = computed(() => toolsInFront(this.all.value, this.frontTag.value));
  /** Who is in front: the owner of its tools, else the Browser tab's origin or the app's id and name. */
  frontOwner = computed(() => {
    const front = windows.front.value;
    const activeId = browser.activeId.value;
    const tab = browser.tabs.value.find((entry) => entry.id === activeId) ?? null;
    const activeTabOrigin = tab === null ? "" : originOfUrl(tab.url);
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
  /** The tool the pane's form shows, or null for the list. @type {Signal<WebMcpTool | null>} */
  selected = signal(/** @type {WebMcpTool | null} */ (null));
  /** The form's field values, by field name. @type {Signal<Record<string, unknown>>} */
  values = signal(/** @type {Record<string, unknown>} */ ({}));
  /** The last answer and the tool that gave it, or null. @type {Signal<{ result: WebMcpResult, tool: WebMcpTool } | null>} */
  answer = signal(/** @type {{ result: WebMcpResult, tool: WebMcpTool } | null} */ (null));
  /** Whether a tool is being run. @type {Signal<boolean>} */
  busy = signal(false);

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
   * @returns {void}
   */
  register(kind, id, tag) {
    if (id.length === 0 || tag.length === 0) return;
    const key = frameKey(kind, id);
    const current = this._tags.peek();
    if (current.get(key) === tag) return;
    const next = new Map(current);
    next.set(key, tag);
    this._tags.value = next;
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
    const next = new Map(current);
    next.delete(key);
    this._tags.value = next;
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
    this.back();
  }

  closePane() {
    this.paneOpen.value = false;
    this.back();
  }

  /** @param {WebMcpTool} tool */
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
      const result = await this.run(tool, input);
      this.answer.value = { result, tool };
    } catch (error) {
      this.answer.value = {
        result: { status: "error", output: "", error: error instanceof Error ? error.message : String(error) },
        tool,
      };
    } finally {
      this.busy.value = false;
    }
  }

  /**
   * Run one of the frames' tools for the pane.
   * @param {{ frame: string, name: string }} tool
   * @param {unknown} input
   * @param {{ timeoutMs?: number }} [options]
   * @returns {Promise<WebMcpResult>}
   */
  run(tool, input, options = {}) {
    return Promise.resolve(backend().call.webmcpCall(tool.frame, tool.name, JSON.stringify(input ?? {}), options.timeoutMs ?? DEFAULT_TIMEOUT_MS));
  }
}

export default new Tools();
