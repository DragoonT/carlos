/**
 * @file Chromium's engine: the mechanism behind carlOS's policy, over the DevTools protocol
 * connection of one launch. `ChromiumApp` keeps the policy (which permissions are denied, which
 * are kept, how a download is named) and calls this.
 */
import { mkdirSync, renameSync } from "node:fs";
import { dirname, resolve } from "node:path";
import type { DownloadPolicy, EngineCalls, GpuInfo, Permission } from "../engine.ts";
import type { Cdp } from "./cdp.ts";
import type { ChromiumFrames } from "./frames.ts";
import { KEY_CODES, keyInfo } from "./keys.ts";

/** carlOS's frame permission names, and what Chromium calls each. */
const CDP_NAMES: Record<Permission, string> = {
  location: "geolocation",
  "clipboard-read": "clipboard-read",
  notifications: "notifications",
};

/** What the engine may ask of the shell page for now: its session and a script run in it. */
export interface ShellAccess {
  /** The shell page's session id, or null before it is attached. */
  sessionId(): string | null;
  /** Run one expression in the shell page and answer its value. */
  evaluate(expression: string): Promise<unknown>;
}

/** One download the engine is tracking, keyed by DevTools' guid. */
interface DownloadRecord {
  url: string;
  file: string;
  received: number;
  total: number;
}

/** The record an object-shaped reply carries, or an empty record for anything else. */
const recordOf = (value: unknown): Record<string, unknown> => {
  if (typeof value === "object" && value !== null && !Array.isArray(value)) return value as Record<string, unknown>;
  return {};
};

export class ChromiumEngine implements EngineCalls {
  cdp: Cdp | null = null;
  frames: ChromiumFrames | null = null;
  /** Browser contexts whose site permissions were denied already. */
  deniedContexts = new Set<string>();
  private shell: ShellAccess | null = null;
  /** File names seen in Content-Disposition headers, by response URL. */
  private downloadNames = new Map<string, string>();
  private activeDownloads = new Map<string, DownloadRecord>();

  /**
   * Take the DevTools connection of one launch and the shell's access to it; per-launch state
   * starts empty.
   * @param cdp
   * @param frames
   * @param shell
   */
  attach(cdp: Cdp, frames: ChromiumFrames, shell: ShellAccess): void {
    this.cdp = cdp;
    this.frames = frames;
    this.shell = shell;
    this.deniedContexts.clear();
    this.downloadNames.clear();
    this.activeDownloads.clear();
  }

  /** Drop the launch's connection, frames and per-launch state. */
  detach(): void {
    this.cdp = null;
    this.frames = null;
    this.shell = null;
    this.deniedContexts.clear();
    this.downloadNames.clear();
    this.activeDownloads.clear();
  }

  /** The Chromium name for one of carlOS's frame permissions. */
  permissionName(permission: Permission): string {
    return CDP_NAMES[permission];
  }

  /**
   * Deny every web permission a site could ask for up front, in one partition or everywhere. In
   * the real window a request otherwise waits for a prompt the app window does not have (the
   * page's permissionrequest never fires there), and the site hangs on "asking"; a prompt of the
   * shell's own later allows one site at a time over the same call.
   * @param partition the browser context id, or none for the default/all
   * @param timeoutMs how long each call may take; 0 waits forever
   */
  async denyWebPermissions(partition?: string, timeoutMs = 0): Promise<void> {
    const cdp = this.cdp;
    if (cdp === null) return;
    const names = [
      "geolocation", "notifications", "microphone", "camera", "midi", "clipboard-read",
      "payment-handler", "idle-detection", "display-capture", "window-management", "background-sync",
      "persistent-storage", "accelerometer", "gyroscope", "magnetometer", "local-fonts",
    ];
    for (const name of names) {
      try {
        const params: Record<string, unknown> = { permission: { name }, setting: "denied" };
        if (partition !== undefined) params["browserContextId"] = partition;
        await cdp.send("Browser.setPermission", params, undefined, timeoutMs);
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        process.stderr.write("carlos-shell: could not deny " + name + ": " + message + "\n");
      }
    }
  }

  /**
   * Grant the IWA's own origin the camera and microphone in the browser context it lives in.
   * Chromium needs the embedder to hold a media permission before a controlled frame may ask for
   * it; the page still decides each frame's request itself, by answering its permissionrequest.
   * Not only under a test flag: the frames' own origins stay denied context-wide.
   * @param origin the shell page's origin
   */
  async grantMediaPermissions(origin: string): Promise<void> {
    if (!origin.startsWith("isolated-app://")) return;
    const cdp = this.cdp;
    if (cdp === null) return;
    const contexts = new Set<string>();
    try {
      const listed = await cdp.send("Target.getTargets");
      const infos = Array.isArray(listed["targetInfos"]) ? (listed["targetInfos"] as unknown[]) : [];
      for (const entry of infos) {
        if (typeof entry !== "object" || entry === null || Array.isArray(entry)) continue;
        const record = entry as Record<string, unknown>;
        const url = record["url"];
        const context = record["browserContextId"];
        if (typeof url === "string" && url.startsWith("isolated-app://") && typeof context === "string") contexts.add(context);
      }
    } catch (error) {
      process.stderr.write("carlos-shell: could not find the shell's browser context: " + (error instanceof Error ? error.message : String(error)) + "\n");
    }
    const known: (string | undefined)[] = contexts.size > 0 ? [...contexts] : [undefined];
    for (const context of known) {
      for (const name of ["camera", "microphone"]) {
        try {
          const params: Record<string, unknown> = { permission: { name }, setting: "granted", origin };
          if (context !== undefined) params["browserContextId"] = context;
          await cdp.send("Browser.setPermission", params);
        } catch (error) {
          process.stderr.write("carlos-shell: could not grant " + name + " to the shell: " + (error instanceof Error ? error.message : String(error)) + "\n");
        }
      }
    }
  }

  /**
   * Set one origin's permission in one browser context.
   * @param origin
   * @param permission carlOS's name
   * @param state
   * @param partition the browser context id, or none for the default one
   */
  async setPermission(origin: string, permission: Permission, state: "granted" | "denied" | "prompt", partition?: string): Promise<void> {
    const cdp = this.cdp;
    if (cdp === null) return;
    const name = CDP_NAMES[permission];
    try {
      const params: Record<string, unknown> = { permission: { name }, setting: state, origin };
      if (partition !== undefined) params["browserContextId"] = partition;
      await cdp.send("Browser.setPermission", params);
    } catch (error) {
      process.stderr.write("carlos-shell: could not set " + name + " for " + origin + ": " + (error instanceof Error ? error.message : String(error)) + "\n");
    }
  }

  /**
   * Forget everything a site stored: cache, cookies, storage, service workers. The uninstall does
   * this before the site can be added again, so it starts clean.
   * @param origin
   */
  async clearOrigin(origin: string): Promise<void> {
    const cdp = this.cdp;
    if (cdp === null) throw new Error("the browser is not attached");
    await cdp.send("Storage.clearDataForOrigin", { origin, storageTypes: "all" });
  }

  /**
   * Clear everything in a controlled frame's own partition: cookies, storage, cache and service
   * workers. A briefly created frame with the same partition lets the page clear it even when the
   * app's window is already gone, which CDP's origin-only clear does not reach.
   * @param partition
   * @param url
   */
  async clearPartition(partition: string, url: string): Promise<void> {
    const shell = this.shell;
    if (shell === null) throw new Error("the page is not attached");
    const script = `(async () => {
      const partition = ${JSON.stringify(partition)};
      const url = ${JSON.stringify(url)};
      const frame = document.createElement("controlledframe");
      frame.setAttribute("partition", partition);
      frame.style.cssText = "position:fixed;left:-9999px;top:0;width:1px;height:1px;";
      document.body.appendChild(frame);
      const loaded = new Promise((resolve) => {
        frame.addEventListener("loadstop", resolve, { once: true });
        frame.addEventListener("loadabort", resolve, { once: true });
      });
      if (url.length > 0) frame.setAttribute("src", url);
      await Promise.race([loaded, new Promise((resolve) => setTimeout(resolve, 500))]);
      const types = { appcache: true, cache: true, cookies: true, fileSystems: true, indexedDB: true, localStorage: true, webSQL: true };
      try {
        await Promise.race([
          frame.clearData({ since: 0 }, types),
          new Promise((_, reject) => setTimeout(() => reject(new Error("clearData timed out")), 10000)),
        ]);
      } finally {
        frame.remove();
      }
      return true;
    })()`;
    await shell.evaluate(script);
  }

  /** @param text */
  async insertText(text: string): Promise<boolean> {
    const cdp = this.cdp;
    const sessionId = this.shell?.sessionId() ?? null;
    if (cdp === null || sessionId === null || text.length === 0) return false;
    await cdp.send("Input.insertText", { text }, sessionId);
    return true;
  }

  /** @param key @param modifiers the CDP bitmask: Alt 1, Ctrl 2, Meta 4, Shift 8 */
  async pressKey(key: string, modifiers: number): Promise<boolean> {
    const cdp = this.cdp;
    const sessionId = this.shell?.sessionId() ?? null;
    const info = keyInfo(key);
    if (cdp === null || sessionId === null || info === null) return false;
    const mods = Math.trunc(modifiers) & 15;
    const isName = Object.prototype.hasOwnProperty.call(KEY_CODES, key);
    const printable = !isName && Array.from(key).length === 1;
    const text = key === "Enter" && mods === 0 ? "\r" : key === "Tab" && mods === 0 ? "\t" : printable && (mods & (1 | 2 | 4)) === 0 ? key : "";
    const down: Record<string, unknown> = {
      type: text.length > 0 ? "keyDown" : "rawKeyDown",
      key: info.key,
      code: info.code,
      windowsVirtualKeyCode: info.keyCode,
      modifiers: mods,
    };
    if (text.length > 0) down["text"] = text;
    await cdp.send("Input.dispatchKeyEvent", down, sessionId);
    await cdp.send("Input.dispatchKeyEvent", { type: "keyUp", key: info.key, code: info.code, windowsVirtualKeyCode: info.keyCode, modifiers: mods }, sessionId);
    return true;
  }

  /**
   * What Chromium reports about the GPU, from SystemInfo.getInfo on the browser session (no
   * sessionId). The aux attributes name the actual GL implementation; the device strings are
   * the fallback when ANGLE has no value, and the driver fields when even those are empty.
   */
  async gpu(): Promise<GpuInfo> {
    const cdp = this.cdp;
    if (cdp === null) throw new Error("the browser is not started");
    const info = await cdp.send("SystemInfo.getInfo");
    const text = (value: unknown): string => (typeof value === "string" ? value : "");
    const gpu = recordOf(info["gpu"]);
    const devices = Array.isArray(gpu["devices"]) ? (gpu["devices"] as unknown[]) : [];
    const device = recordOf(devices[0]);
    const deviceVendor = text(device["vendorString"]) || text(device["driverVendor"]);
    const deviceRenderer = text(device["deviceString"]) || text(device["driverVersion"]);
    const aux = recordOf(gpu["auxAttributes"]);
    const features: Record<string, string> = {};
    for (const [key, value] of Object.entries(recordOf(gpu["featureStatus"]))) {
      if (typeof value === "string") features[key] = value;
    }
    // Compositing on the GPU is what "hardware" means here; software and unavailable statuses
    // may still permit WebGL readback, so they do not count.
    const compositing = features["gpu_compositing"] ?? "";
    return {
      renderer: text(aux["glRenderer"]) || deviceRenderer,
      vendor: text(aux["glVendor"]) || deviceVendor,
      hardware: compositing.startsWith("enabled"),
      features,
    };
  }

  /** The browser's product and user agent. */
  async version(): Promise<{ product: string; userAgent: string }> {
    const cdp = this.cdp;
    if (cdp === null) throw new Error("the browser is not started");
    const info = await cdp.send("Browser.getVersion");
    return {
      product: typeof info["product"] === "string" ? info["product"] : "",
      userAgent: typeof info["userAgent"] === "string" ? info["userAgent"] : "",
    };
  }

  /** Whether a session id belongs to one of the controlled frames. */
  private isControlledSession(sessionId: string): boolean {
    const frames = this.frames;
    if (frames === null) return false;
    for (const frame of frames.all()) if (frame.id === sessionId) return true;
    return false;
  }

  /**
   * Downloads come from controlled frames only: the browser context denies them, and each
   * webview target is allowed its own download path when it attaches (ChromiumFrames). The
   * policy names the file itself, so a server's `../../evil.txt` cannot leave the directory.
   * Browser.downloadProgress reports the temporary path; it is renamed once complete.
   * @param policy
   */
  downloads(policy: DownloadPolicy): void {
    const cdp = this.cdp;
    if (cdp === null) return;
    try {
      mkdirSync(policy.into, { recursive: true });
    } catch (error) {
      process.stderr.write("carlos-shell: could not make the downloads directory: " + (error instanceof Error ? error.message : String(error)) + "\n");
    }
    cdp.send("Browser.setDownloadBehavior", { behavior: "deny", downloadPath: policy.into, eventsEnabled: true }).then(undefined, (error: Error) => {
      process.stderr.write("carlos-shell: downloads could not be configured: " + error.message + "\n");
    });
    cdp.on("Network.responseReceived", (params, sessionId) => {
      if (sessionId === undefined || !this.isControlledSession(sessionId)) return;
      const response = params["response"];
      if (typeof response !== "object" || response === null || Array.isArray(response)) return;
      const record = response as Record<string, unknown>;
      const url = record["url"];
      const headers = record["headers"];
      if (typeof url !== "string" || typeof headers !== "object" || headers === null || Array.isArray(headers)) return;
      let name = "";
      for (const [key, value] of Object.entries(headers as Record<string, unknown>)) {
        if (key.toLowerCase() !== "content-disposition" || typeof value !== "string") continue;
        name = policy.headerName(value);
        break;
      }
      if (name.length === 0) return;
      this.downloadNames.set(url, name);
      if (this.downloadNames.size > 200) {
        const oldest = this.downloadNames.keys().next();
        if (oldest.done !== true) this.downloadNames.delete(oldest.value);
      }
    });
    cdp.on("Browser.downloadWillBegin", (params) => {
      const guid = params["guid"];
      if (typeof guid !== "string" || guid.length === 0) return;
      const url = typeof params["url"] === "string" ? params["url"] : "";
      const suggested = typeof params["suggestedFilename"] === "string" ? params["suggestedFilename"] : "download";
      const named = this.downloadNames.get(url);
      if (named !== undefined) this.downloadNames.delete(url);
      const file = policy.path(named ?? suggested);
      this.activeDownloads.set(guid, { url, file, received: 0, total: 0 });
      policy.on({ id: guid, url, file, state: "started", received: 0, total: 0 });
    });
    cdp.on("Browser.downloadProgress", (params) => {
      const guid = params["guid"];
      if (typeof guid !== "string") return;
      const record = this.activeDownloads.get(guid);
      if (record === undefined) return;
      const received = typeof params["receivedBytes"] === "number" ? params["receivedBytes"] : 0;
      const total = typeof params["totalBytes"] === "number" ? params["totalBytes"] : 0;
      record.received = received;
      record.total = total;
      const state = params["state"];
      if (state === "canceled") {
        policy.release(record.file);
        this.activeDownloads.delete(guid);
        policy.on({ id: guid, url: record.url, file: record.file, state: "failed", received, total });
        return;
      }
      if (state !== "completed") {
        policy.on({ id: guid, url: record.url, file: record.file, state: "progress", received, total });
        return;
      }
      const temporary = typeof params["filePath"] === "string" ? params["filePath"] : record.file;
      let file = record.file;
      try {
        if (resolve(temporary) !== resolve(file)) {
          if (resolve(dirname(temporary)) !== resolve(policy.into)) throw new Error("a download landed outside the downloads directory");
          renameSync(temporary, file);
        }
      } catch (error) {
        policy.release(record.file);
        this.activeDownloads.delete(guid);
        process.stderr.write("carlos-shell: a download could not be saved: " + (error instanceof Error ? error.message : String(error)) + "\n");
        policy.on({ id: guid, url: record.url, file: record.file, state: "failed", received, total });
        return;
      }
      policy.release(record.file);
      this.activeDownloads.delete(guid);
      policy.on({ id: guid, url: record.url, file, state: "done", received, total });
    });
  }
}
