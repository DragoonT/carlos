/**
 * @file The pairing agent: `bluetoothctl` as a child process, registering `agent KeyboardDisplay`
 * and `default-agent`, its prompts read from its colour-coded output and the answers written back.
 * A prompt becomes a `bluetoothAsk` event with the device's address and name when the output names
 * them; no answer within 30 s is a no. The child is injected, so tests feed recorded transcripts.
 * It runs only while Bluetooth is powered and is stopped when it is off or the backend stops.
 */
import { spawn } from "node:child_process";
import type { BluetoothAsk } from "../contract.ts";

/** The little of a child process the agent needs; a test feeds its own. */
export interface AgentProcess {
  stdin: { write(text: string): unknown } | null;
  stdout: { on(event: "data", listener: (chunk: Buffer) => void): unknown } | null;
  on(event: string, listener: () => void): unknown;
  kill(signal?: string): unknown;
}

/** Starts the agent's child; tests give a fake. */
export type AgentSpawn = (command: string, args: string[]) => AgentProcess;

export interface BluetoothAgentOptions {
  /** Starts bluetoothctl; tests give a fake. */
  spawn?: AgentSpawn;
  /** Where a question goes (`bluetoothAsk`). */
  emit?: (event: string, value: unknown) => void;
  /** How long a question waits for an answer, 30 s by default. */
  answerMs?: number;
}

interface PendingAsk {
  ask: BluetoothAsk;
  timer: ReturnType<typeof setTimeout> | null;
}

type AskKind = "confirm" | "pin" | "passkey";

interface PromptMatch {
  index: number;
  length: number;
  kind: AskKind;
  passkey: number | null;
}

const defaultSpawn: AgentSpawn = (command, args) =>
  spawn(command, args, { stdio: ["pipe", "pipe", "ignore"] }) as unknown as AgentProcess;

/** bluetoothctl colours its prompts; the text is what matters. */
const stripAnsi = (text: string): string => text.replace(/\u001b\[[0-9;]*m/g, "");

const addressesIn = (text: string): string[] => {
  const found: string[] = [];
  const pattern = /(?:[0-9A-Fa-f]{2}:){5}[0-9A-Fa-f]{2}/g;
  let match = pattern.exec(text);
  while (match !== null) {
    found.push(match[0]);
    match = pattern.exec(text);
  }
  return found;
};

const namesIn = (text: string): string[] => {
  const found: string[] = [];
  const pattern = /(?:Name|Alias):\s*([^\r\n]+)/g;
  let match = pattern.exec(text);
  while (match !== null) {
    if (match[1] !== undefined) found.push(match[1].trim());
    match = pattern.exec(text);
  }
  return found;
};

/** The earliest prompt in a buffer, with the kind it asks and any passkey to compare. */
const promptIn = (text: string): PromptMatch | null => {
  let best: PromptMatch | null = null;
  const confirm = /Confirm passkey\s+(\d{1,6})\s*\(yes\/no\):/i.exec(text);
  if (confirm !== null && confirm[1] !== undefined) {
    best = { index: confirm.index, length: confirm[0].length, kind: "confirm", passkey: Number(confirm[1]) };
  }
  const pin = /Enter PIN code:/i.exec(text);
  if (pin !== null && (best === null || pin.index < best.index)) {
    best = { index: pin.index, length: pin[0].length, kind: "pin", passkey: null };
  }
  const passkey = /Enter passkey \(number in 0-999999\):/i.exec(text);
  if (passkey !== null && (best === null || passkey.index < best.index)) {
    best = { index: passkey.index, length: passkey[0].length, kind: "passkey", passkey: null };
  }
  const authorize = /(?:Authorize service|Accept pairing)[^\r\n]*\(yes\/no\):/i.exec(text);
  if (authorize !== null && (best === null || authorize.index < best.index)) {
    best = { index: authorize.index, length: authorize[0].length, kind: "confirm", passkey: null };
  }
  return best;
};

export class BluetoothAgent {
  private spawn: AgentSpawn;
  private emit: (event: string, value: unknown) => void;
  private answerMs: number;
  private child: AgentProcess | null = null;
  private buffer = "";
  private history = "";
  private serial = 0;
  private pending = new Map<string, PendingAsk>();

  constructor(options: BluetoothAgentOptions) {
    this.spawn = options.spawn ?? defaultSpawn;
    this.emit = options.emit ?? (() => undefined);
    this.answerMs = options.answerMs ?? 30000;
  }

  /** Start bluetoothctl and register the agent, unless it is already running. */
  start(): void {
    if (this.child !== null) return;
    let child: AgentProcess;
    try {
      child = this.spawn("bluetoothctl", []);
    } catch {
      return;
    }
    this.child = child;
    this.buffer = "";
    this.history = "";
    child.stdout?.on("data", (chunk: Buffer) => this.receive(chunk.toString()));
    child.on("error", () => this.exited(child));
    child.on("exit", () => this.exited(child));
    this.write("agent KeyboardDisplay\n");
    this.write("default-agent\n");
  }

  /** Stop the child and drop every unanswered question. */
  stop(): void {
    const child = this.child;
    this.child = null;
    this.clearPending();
    this.buffer = "";
    this.history = "";
    if (child === null) return;
    this.writeTo(child, "quit\n");
    try {
      child.kill("SIGTERM");
    } catch {
      // Already gone.
    }
  }

  /** Answer a question; false when its askId is not waiting. */
  answer(askId: string, accept: boolean, pin?: string): boolean {
    const entry = this.pending.get(askId);
    if (entry === undefined) return false;
    this.pending.delete(askId);
    if (entry.timer !== null) clearTimeout(entry.timer);
    this.writeAnswer(entry.ask, accept, pin ?? "");
    return true;
  }

  /**
   * Start a scan: the system's over both transports, people's picks or heart-rate sensors LE-only
   * with their UUIDs. Without UUIDs the menu's filter is cleared, so a later scan is not left
   * filtered. False when bluetoothctl is not running.
   */
  scanStart(transport: "auto" | "le", uuids?: string[]): boolean {
    if (this.child === null) return false;
    this.write("menu scan\n");
    this.write("transport " + transport + "\n");
    if (uuids !== undefined && uuids.length > 0) {
      this.write("uuids " + uuids.join(" ") + "\n");
    } else {
      this.write("clear uuids\n");
    }
    this.write("back\n");
    this.write("scan on\n");
    return true;
  }

  /**
   * Stop the scan, clear the menu's UUID filter, put the transport back to auto, and say whether
   * bluetoothctl is running.
   */
  scanStop(): boolean {
    if (this.child === null) return false;
    this.write("scan off\n");
    this.write("menu scan\n");
    this.write("clear uuids\n");
    this.write("transport auto\n");
    this.write("back\n");
    return true;
  }

  private exited(child: AgentProcess): void {
    if (this.child !== child) return;
    this.child = null;
    this.clearPending();
  }

  private clearPending(): void {
    for (const entry of this.pending.values()) {
      if (entry.timer !== null) clearTimeout(entry.timer);
    }
    this.pending.clear();
  }

  private write(text: string): void {
    if (this.child === null) return;
    this.writeTo(this.child, text);
  }

  private writeTo(child: AgentProcess, text: string): void {
    try {
      child.stdin?.write(text);
    } catch {
      // The child may already have closed its input.
    }
  }

  /** Strip the colours, then take every prompt out of the buffer, even mid-chunk. */
  private receive(chunk: string): void {
    this.buffer += stripAnsi(chunk);
    for (;;) {
      const prompt = promptIn(this.buffer);
      if (prompt === null) break;
      const before = this.buffer.slice(0, prompt.index);
      this.history = (this.history + before).slice(-2000);
      const text = promptInText(this.buffer, prompt);
      this.ask(text, prompt);
      this.buffer = this.buffer.slice(prompt.index + prompt.length);
    }
    const lastNewline = this.buffer.lastIndexOf("\n");
    if (lastNewline >= 0) {
      this.history = (this.history + this.buffer.slice(0, lastNewline + 1)).slice(-2000);
      this.buffer = this.buffer.slice(lastNewline + 1);
    }
    if (this.buffer.length > 4000) this.buffer = this.buffer.slice(-2000);
  }

  private ask(promptText: string, prompt: PromptMatch): void {
    const context = this.history.slice(-1200) + "\n" + promptText;
    const addresses = addressesIn(promptText);
    const allAddresses = addressesIn(context);
    const device = addresses.length > 0 ? addresses[addresses.length - 1] ?? "" : allAddresses.length > 0 ? allAddresses[allAddresses.length - 1] ?? "" : "";
    const names = namesIn(context);
    const name = names.length > 0 ? names[names.length - 1] ?? "" : "";
    this.serial += 1;
    const ask: BluetoothAsk = { askId: "bt-" + String(this.serial), device, name, kind: prompt.kind };
    if (prompt.kind === "confirm" && prompt.passkey !== null) ask.passkey = prompt.passkey;
    const timer = setTimeout(() => {
      const entry = this.pending.get(ask.askId);
      if (entry === undefined) return;
      this.pending.delete(ask.askId);
      this.writeAnswer(ask, false, "");
    }, this.answerMs);
    timer.unref();
    this.pending.set(ask.askId, { ask, timer });
    this.emit("bluetoothAsk", ask);
  }

  private writeAnswer(ask: BluetoothAsk, accept: boolean, pin: string): void {
    if (ask.kind === "confirm") {
      this.write(accept ? "yes\n" : "no\n");
      return;
    }
    const code = accept ? pin.trim() : "";
    this.write(code.length > 0 ? code + "\n" : "\n");
  }
}

/** The prompt's own text, with the colours already gone. */
const promptInText = (buffer: string, prompt: PromptMatch): string => buffer.slice(prompt.index, prompt.index + prompt.length);
