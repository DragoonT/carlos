/**
 * @file The engine boundary: the browser's process and its control, as the backend's app and
 * services use it. Chromium is the first implementation (engine/chromium/); nothing here names it.
 */
import type { DownloadEvent, GpuInfo } from "../contract.ts";
import type { Position } from "../src/location.ts";

export type { DownloadEvent, GpuInfo, Position };

/** carlOS's frame permission names: the ones `CDP_NAMES` in src/access.ts maps from. */
export type Permission = "location" | "clipboard-read" | "notifications";

/** What launching the engine is given: the shell to open and the profile to open it in. */
export type ShellStart = Record<string, unknown>;

/** What one site's processes hold in memory, as the engine reads it. */
export type SiteMemory = Record<string, unknown>;

/** The page's client hints, as the engine reports them for a frame's identity. */
export type ClientHints = Record<string, unknown>;

/** What the engine offers a frame's page for WebMCP, where it has it. */
export type FrameTools = Record<string, unknown>;

/** The browser and its control: the shell's window, frames, permissions, input and readings. */
export interface Engine {
  /** Launch the browser and open the shell in it; resolves once the page's channel is trusted. */
  start(shell: ShellStart): Promise<ShellPage>;
  /** Stop the browser and drop what the engine kept for the launch. */
  stop(): Promise<void>;
  readonly frames: Frames;
  /** Set one origin's permission in the contexts frames live in, and keep it for later ones. */
  setPermission(origin: string, permission: Permission, state: "granted" | "denied" | "prompt", partition?: string): Promise<void>;
  /** Forget everything one origin stored. */
  clearOrigin(origin: string): Promise<void>;
  /** Clear everything in one partition. */
  clearPartition(partition: string): Promise<void>;
  /** Typing and keys from carlOS's own keyboard, into whatever has focus. */
  insertText(text: string): Promise<void>;
  /** Press one key by carlOS's keyboard's name for it, into whatever has focus. */
  pressKey(key: string): Promise<void>;
  /** Follow downloads, saving each into `into` and reporting every state change. */
  downloads(into: string, on: (event: DownloadEvent) => void): void;
  /** The browser's product and user agent. */
  version(): Promise<{ product: string; userAgent: string }>;
  /** What the browser reports about the GPU. */
  gpu(): Promise<GpuInfo>;
  /** What each open app's site holds in memory. */
  memory(): Promise<SiteMemory[]>;
}

/** The shell's page in the engine: its origin and its channel to the backend. */
export interface ShellPage {
  readonly origin: string;
  /** Send one message to the page. */
  send(data: string): void;
  /** Hear the messages the page sends. */
  onMessage(listener: (data: string) => void): void;
  /** Hear when the page goes away. */
  onClose(listener: () => void): void;
}

/** The engine's frames as they attach and go away. */
export interface Frames {
  /** A frame is held before its first document runs until every listener has resolved. */
  onAttached(listener: (frame: Frame) => Promise<void>): void;
  /** After the frame's first document may run. */
  onRunning(listener: (frame: Frame) => Promise<void>): void;
  /** A frame's session went away. */
  onGone(listener: (frame: Frame) => void): void;
  /** Every frame the engine has now. */
  all(): Iterable<Frame>;
}

/** One frame the engine controls: its page's identity, scripts, bindings and position. */
export interface Frame {
  readonly id: string;
  /** The engine's id for the frame's storage (its browser context), or null for the default one. */
  readonly partition: string | null;
  /** The page's tag for the frame (`dataset.carlosFrame`), read when asked. */
  tag(): Promise<string | null>;
  /** The main frame's URL, or null when it cannot be read. */
  url(): Promise<string | null>;
  /** Add a main-world script at document start; answers its identifier. */
  addPageScript(source: string): Promise<string>;
  /** Remove a script added by `addPageScript`. */
  removePageScript(id: string): Promise<void>;
  /** Listen for a binding the page calls `name`. */
  binding(name: string, listener: (payload: string) => void): Promise<void>;
  /** Run one expression in the frame and answer its value. */
  evaluate(expression: string): Promise<unknown>;
  /** Set the frame's user agent and client hints. */
  setIdentity(identity: { userAgent: string; hints?: ClientHints }): Promise<void>;
  /** Give the frame this position, or clear it with null. */
  setPosition(position: Position | null): Promise<void>;
  /** Print the frame's page to PDF bytes. */
  print(): Promise<Uint8Array>;
  /** WebMCP, where the engine has it. */
  readonly tools: FrameTools | null;
}
