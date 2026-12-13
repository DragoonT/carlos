/**
 * @file Apps' Web Bluetooth pickers, the backend's half (docs/bluetooth.md, "Apps: Web Bluetooth").
 * Chromium hands a frame's `navigator.bluetooth.requestDevice` to the backend as
 * `DeviceAccess.deviceRequestPrompted`; this module keeps one pending chooser per app, replaces an
 * app's older one, cancels one nobody answers within a minute, and turns Chromium's device names
 * into the page's. The DevTools calls stay in app.ts: this only decides what to show and answer.
 */
import type { App } from "../contract.ts";

/** The timers the prompts use, injected so tests can drive the clock. */
export interface BluetoothPromptTimers {
  setTimeout: (fn: () => void, ms: number) => unknown;
  clearTimeout: (id: unknown) => void;
}

const defaultTimers: BluetoothPromptTimers = {
  setTimeout: (fn, ms) => setTimeout(fn, ms),
  clearTimeout: (id) => clearTimeout(id as ReturnType<typeof setTimeout>),
};

/** One device in a chooser: Chromium's id for the prompt, and its name ("" when it has none). */
export interface BluetoothChoiceDevice {
  id: string;
  name: string;
}

/** An app's Web Bluetooth chooser as the page shows it (contract.ts's BluetoothChoice). */
export interface BluetoothChoice {
  promptId: string;
  app: string;
  name: string;
  devices: BluetoothChoiceDevice[];
}

/** An app's record, as far as the picker needs it. */
export interface BluetoothPromptApp {
  id: string;
  name: string;
  uses: string[];
}

/** What a frame's prompt asks the page to show. */
export interface BluetoothPromptInput {
  /** Chromium's DeviceAccess prompt id: the same while the scan's list grows. */
  promptId: string;
  /** The frame's DevTools session. */
  sessionId: string;
  /** The app the frame belongs to, or null when no record matched its origin. */
  app: BluetoothPromptApp | null;
  /** Chromium's `devices`, before cleaning. */
  devices: unknown;
}

export interface BluetoothPromptOptions {
  /** How long a chooser waits for an answer; 60 s by default. */
  timeoutMs?: number;
  timers?: BluetoothPromptTimers;
  /** The page's event, `bluetoothChoose`. */
  emit?: (event: string, value: BluetoothChoice) => void;
  /** One line for the journal, already prefixed with "carlos-shell: ". */
  log?: (text: string) => void;
  /** Answer Chromium's prompt with no device. */
  cancel?: (sessionId: string, promptId: string) => void;
  /** Answer Chromium's prompt with the device picked. */
  select?: (sessionId: string, promptId: string, deviceId: string) => void;
}

interface Pending {
  promptId: string;
  sessionId: string;
  appId: string;
  appName: string;
  devices: BluetoothChoiceDevice[];
  timer: unknown;
}

const UNKNOWN_NAME = /^Unknown or Unsupported Device \((.*)\)$/;

/**
 * Chromium names a device without one "Unknown or Unsupported Device (<address>)"; the page words
 * that itself, so it arrives as "". Every other name is trimmed as given.
 * @param name
 */
export const normaliseDeviceName = (name: unknown): string => {
  if (typeof name !== "string") return "";
  if (UNKNOWN_NAME.test(name)) return "";
  return name.trim();
};

/**
 * Chromium's `devices` for a prompt, without the entries that name no id and without repeats, each
 * with its normalised name.
 * @param value
 */
export const promptDevices = (value: unknown): BluetoothChoiceDevice[] => {
  if (!Array.isArray(value)) return [];
  const list: BluetoothChoiceDevice[] = [];
  const seen = new Set<string>();
  for (const item of value) {
    if (typeof item !== "object" || item === null || Array.isArray(item)) continue;
    const record = item as Record<string, unknown>;
    const id = typeof record["id"] === "string" ? record["id"] : "";
    if (id.length === 0 || seen.has(id)) continue;
    seen.add(id);
    list.push({ id, name: normaliseDeviceName(record["name"]) });
  }
  return list;
};

/** Whether an app's record declares the `bluetooth` use. */
export const declaresBluetooth = (app: BluetoothPromptApp | null): boolean => app !== null && app.uses.includes("bluetooth");

/** A URL's origin, or "" when it has none. */
export const originOfUrl = (url: string): string => {
  try {
    return new URL(url).origin;
  } catch {
    return "";
  }
};

/** A URL's host name, or "" when it has none. */
const hostOfUrl = (url: string): string => {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return "";
  }
};

/** A site's host, as `appForSiteNotification` compares it: without a leading "www.". */
const bareHost = (host: string): string => (host.startsWith("www.") ? host.slice(4) : host);

/**
 * The installed app a frame's URL belongs to, or null. A Light app is served at
 * `<id>.apps.localhost` (store.appOrigin); a site or PWA is its entry's origin, its host compared
 * as the page's site notifications do (www. left out).
 * @param url the frame's main-frame URL
 * @param apps the installed records
 */
export const appForFrame = (url: string, apps: readonly App[]): App | null => {
  const origin = originOfUrl(url);
  if (origin.length === 0) return null;
  const host = hostOfUrl(url);
  const bare = bareHost(host);
  for (const app of apps) {
    if (app.kind === "light" && host === app.id + ".apps.localhost") return app;
    if (app.kind !== "site" && app.kind !== "pwa") continue;
    const ownHost = hostOfUrl(app.entry);
    if (ownHost.length > 0 && (ownHost === host || bareHost(ownHost) === bare)) return app;
  }
  return null;
};

/**
 * One pending chooser per app. A new prompt from the same app replaces its old one, which Chromium
 * is told to cancel; a prompt updated in place (Chromium's list grew) is shown again under the same
 * promptId. An app that does not declare `bluetooth` is cancelled at once and only journaled.
 */
export class BluetoothPrompts {
  private timers: BluetoothPromptTimers;
  private timeoutMs: number;
  private emit: (event: string, value: BluetoothChoice) => void;
  private log: (text: string) => void;
  private cancel: (sessionId: string, promptId: string) => void;
  private select: (sessionId: string, promptId: string, deviceId: string) => void;
  private byApp = new Map<string, Pending>();
  private byId = new Map<string, Pending>();

  constructor(options: BluetoothPromptOptions = {}) {
    this.timers = options.timers ?? defaultTimers;
    this.timeoutMs = options.timeoutMs ?? 60000;
    this.emit = options.emit ?? (() => undefined);
    this.log = options.log ?? (() => undefined);
    this.cancel = options.cancel ?? (() => undefined);
    this.select = options.select ?? (() => undefined);
  }

  /**
   * Chromium reported a prompt, or the same one with a longer list. Cancels a request whose app
   * did not declare Bluetooth, cancels an app's older prompt, and shows the page the new list.
   * @param input
   */
  update(input: BluetoothPromptInput): void {
    const app = input.app;
    const devices = promptDevices(input.devices);
    if (app === null || !declaresBluetooth(app)) {
      this.cancel(input.sessionId, input.promptId);
      const who = app === null ? input.sessionId : app.id;
      this.log("carlos-shell: " + who + " asked for Bluetooth without declaring it");
      return;
    }
    const existing = this.byApp.get(app.id);
    if (existing !== undefined) {
      if (existing.promptId === input.promptId) {
        existing.sessionId = input.sessionId;
        existing.devices = devices;
        this.arm(existing);
        this.show(existing);
        return;
      }
      this.finish(existing, true);
    }
    const pending: Pending = {
      promptId: input.promptId,
      sessionId: input.sessionId,
      appId: app.id,
      appName: app.name,
      devices,
      timer: null,
    };
    this.byApp.set(pending.appId, pending);
    this.byId.set(pending.promptId, pending);
    this.arm(pending);
    this.show(pending);
  }

  /**
   * The page answered `promptId`: a device from the latest list selects it, an empty id (or one
   * that is no longer there) cancels. An unknown prompt is ignored.
   * @param promptId
   * @param deviceId
   */
  answer(promptId: string, deviceId: string): void {
    const pending = this.byId.get(promptId);
    if (pending === undefined) return;
    this.finish(pending, false);
    let known = false;
    for (const device of pending.devices) if (device.id === deviceId) known = true;
    if (deviceId.length > 0 && known) this.select(pending.sessionId, promptId, deviceId);
    else this.cancel(pending.sessionId, promptId);
  }

  /** A frame's session went away: its pending prompt, if any, ends without an answer. @param sessionId */
  dropSession(sessionId: string): void {
    for (const pending of [...this.byId.values()]) {
      if (pending.sessionId === sessionId) this.finish(pending, false);
    }
  }

  /** The prompts waiting now, for tests and for the backend's own bookkeeping. */
  waiting(): BluetoothChoice[] {
    const choices: BluetoothChoice[] = [];
    for (const pending of this.byId.values()) {
      choices.push({
        promptId: pending.promptId,
        app: pending.appId,
        name: pending.appName,
        devices: pending.devices.map((device) => ({ id: device.id, name: device.name })),
      });
    }
    return choices;
  }

  private arm(pending: Pending): void {
    if (pending.timer !== null) this.timers.clearTimeout(pending.timer);
    pending.timer = this.timers.setTimeout(() => {
      if (this.byId.get(pending.promptId) !== pending) return;
      this.finish(pending, true);
    }, this.timeoutMs);
  }

  private finish(pending: Pending, tellChromium: boolean): void {
    if (pending.timer !== null) {
      this.timers.clearTimeout(pending.timer);
      pending.timer = null;
    }
    if (this.byId.get(pending.promptId) === pending) this.byId.delete(pending.promptId);
    if (this.byApp.get(pending.appId) === pending) this.byApp.delete(pending.appId);
    if (tellChromium) this.cancel(pending.sessionId, pending.promptId);
  }

  private show(pending: Pending): void {
    this.emit("bluetoothChoose", {
      promptId: pending.promptId,
      app: pending.appId,
      name: pending.appName,
      devices: pending.devices.map((device) => ({ id: device.id, name: device.name })),
    });
  }
}
