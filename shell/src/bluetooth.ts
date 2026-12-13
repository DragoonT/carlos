/**
 * @file The system's Bluetooth over BlueZ: the adapter's power and name, a scan, the paired and
 * found devices, and pairing, connecting and forgetting them. One `GetManagedObjects` gives the
 * whole picture, and one `gdbus monitor` wakes a refresh that pushes the state whenever it changed.
 * Pairing questions come from `bluetooth-agent.ts`'s `bluetoothctl`. Every call answers in plain
 * words and never throws; a machine without BlueZ is `available: false` and every action says so.
 */
import type {
  BluetoothDevice,
  BluetoothResult,
  BluetoothState,
  BluetoothStateResult,
} from "../contract.ts";
import { recordOf } from "../host/check.ts";
import { asyncMethod, defineService, type Service } from "../host/service.ts";
import {
  ADAPTER,
  BATTERY,
  DEVICE,
  OBJECT_MANAGER,
  boolProperty,
  defaultCall,
  defaultMonitor,
  interfaceAt,
  keyOf,
  numberProperty,
  plainError,
  stringOf,
  stringsOf,
  type BusCall,
  type BusMonitor,
  type BusReply,
} from "./heart.ts";
import { BluetoothAgent } from "./bluetooth-agent.ts";

const PROPERTIES = "org.freedesktop.DBus.Properties";

/** The agent the module drives: start and stop with power, and answer its questions. */
export interface BluetoothAgentControl {
  start(): void;
  stop(): void;
  answer(askId: string, accept: boolean, pin?: string): boolean;
}

export interface BluetoothOptions {
  /** A D-Bus call; tests give a fake. */
  call?: BusCall;
  /** The property monitor; tests give a fake. */
  monitor?: BusMonitor;
  emit?: (event: string, value: unknown) => void;
  /** The pairing agent; tests give a fake. */
  agent?: BluetoothAgentControl;
  /** How long a scan runs before it stops itself, 30 s by default. */
  scanMs?: number;
}

const emptyState = (): BluetoothState => ({ available: false, powered: false, name: "", scanning: false, devices: [] });

const hasUuid = (uuids: string[], prefix: string): boolean => {
  for (const uuid of uuids) if (uuid.toLowerCase().startsWith(prefix)) return true;
  return false;
};

/** BlueZ's `Icon`, then the service UUIDs, in the model's kinds. */
export const kindOfDevice = (props: Record<string, unknown>): BluetoothDevice["kind"] => {
  const icon = stringOf(props, "Icon").toLowerCase();
  if (icon.includes("headset") || icon.includes("headphone")) return "headset";
  if (icon.includes("speaker") || icon.includes("audio-card")) return "speaker";
  if (icon.includes("keyboard")) return "keyboard";
  if (icon.includes("mouse") || icon.includes("pointer")) return "mouse";
  if (icon.includes("watch")) return "watch";
  if (icon.includes("phone")) return "phone";
  if (icon.includes("computer")) return "computer";
  const uuids = stringsOf(props, "UUIDs");
  if (hasUuid(uuids, "0000180d") || hasUuid(uuids, "00002a37")) return "heart";
  if (hasUuid(uuids, "00001812") || hasUuid(uuids, "00001124")) return "keyboard";
  if (hasUuid(uuids, "00001805")) return "watch";
  if (hasUuid(uuids, "00001108") || hasUuid(uuids, "0000111e") || hasUuid(uuids, "0000111f")) return "headset";
  if (hasUuid(uuids, "0000110b") || hasUuid(uuids, "0000110a") || hasUuid(uuids, "0000110e")) return "speaker";
  return "other";
};

export class Bluetooth {
  private call: BusCall;
  private monitor: BusMonitor;
  private emit: (event: string, value: unknown) => void;
  private agent: BluetoothAgentControl;
  private scanMs: number;
  private scanning = false;
  private scanTimer: ReturnType<typeof setTimeout> | null = null;
  private unmonitor: (() => void) | null = null;
  private lastText = "";
  private refreshing = false;
  private refreshAgain = false;

  constructor(options: BluetoothOptions = {}) {
    this.call = options.call ?? defaultCall;
    this.monitor = options.monitor ?? defaultMonitor;
    this.emit = options.emit ?? (() => undefined);
    this.agent =
      options.agent ??
      new BluetoothAgent({ emit: (event, value) => this.emit(event, value) });
    this.scanMs = options.scanMs ?? 30000;
  }

  /** The whole picture, read from BlueZ now; starts the monitor and the agent on first use. */
  async state(): Promise<BluetoothState> {
    this.ensureMonitor();
    return this.settle();
  }

  /** Turn the adapter on or off through BlueZ; one timeout while turning on is retried once. */
  async setPowered(on: boolean): Promise<BluetoothStateResult> {
    this.ensureMonitor();
    const adapter = await this.adapterPath();
    if (adapter === "") return this.failed("Bluetooth is not available");
    let reply = await this.setProperty(adapter, ADAPTER, "Powered", "b", on ? "true" : "false");
    if (!reply.ok && on && reply.timedOut === true) {
      reply = await this.setProperty(adapter, ADAPTER, "Powered", "b", "true");
    }
    if (!reply.ok) {
      const reason = reply.timedOut === true ? "the Bluetooth chip did not answer" : plainError(reply.error);
      return { ok: false, reason, state: await this.settle() };
    }
    const state = await this.settle();
    return { ok: true, reason: "", state };
  }

  /** Set the adapter's Alias, the name other devices see. */
  async setName(name: string): Promise<BluetoothStateResult> {
    this.ensureMonitor();
    const adapter = await this.adapterPath();
    if (adapter === "") return this.failed("Bluetooth is not available");
    const value = name.trim();
    if (value.length === 0) return { ok: false, reason: "a name is needed", state: await this.settle() };
    const reply = await this.setProperty(adapter, ADAPTER, "Alias", "s", value);
    if (!reply.ok) return { ok: false, reason: plainError(reply.error), state: await this.settle() };
    const state = await this.settle();
    return { ok: true, reason: "", state };
  }

  /** Start a scan (Pairable and Discoverable on, stopping by itself) or stop it. */
  async scan(on: boolean): Promise<BluetoothStateResult> {
    this.ensureMonitor();
    if (!on) {
      await this.stopScan();
      const state = await this.settle();
      return { ok: true, reason: "", state };
    }
    const adapter = await this.adapterPath();
    if (adapter === "") return this.failed("Bluetooth is not available");
    const before = await this.readState();
    if (!before.powered) return { ok: false, reason: "Bluetooth is off", state: before };
    if (!this.scanning) {
      await this.setProperty(adapter, ADAPTER, "Pairable", "b", "true");
      await this.setProperty(adapter, ADAPTER, "Discoverable", "b", "true");
      const started = await this.call("org.bluez", adapter, ADAPTER, "StartDiscovery", "", []);
      if (!started.ok) {
        await this.setProperty(adapter, ADAPTER, "Pairable", "b", "false");
        await this.setProperty(adapter, ADAPTER, "Discoverable", "b", "false");
        return { ok: false, reason: plainError(started.error), state: await this.settle() };
      }
      this.scanning = true;
      this.startScanTimer();
    }
    const state = await this.settle();
    return { ok: true, reason: "", state };
  }

  /** Pair with a device by address, then trust it. */
  async pair(id: string): Promise<BluetoothResult> {
    this.ensureMonitor();
    const key = keyOf(id);
    if (key.length === 0) return { ok: false, reason: "a device id is needed" };
    const adapter = await this.adapterPath();
    if (adapter === "") return { ok: false, reason: "Bluetooth is not available" };
    await this.refresh();
    const device = await this.devicePath(key);
    if (device === "") return { ok: false, reason: "the device was not found" };
    const paired = await this.call("org.bluez", device, DEVICE, "Pair", "", []);
    if (!paired.ok) return { ok: false, reason: plainError(paired.error) };
    const trusted = await this.setProperty(device, DEVICE, "Trusted", "b", "true");
    await this.refresh();
    if (!trusted.ok) return { ok: false, reason: plainError(trusted.error) };
    return { ok: true, reason: "" };
  }

  /** Connect to a device by address. */
  async connect(id: string): Promise<BluetoothResult> {
    return this.deviceCall(id, "Connect");
  }

  /** Disconnect a device by address. */
  async disconnect(id: string): Promise<BluetoothResult> {
    return this.deviceCall(id, "Disconnect");
  }

  /** Remove a device's pairing through the adapter. */
  async forget(id: string): Promise<BluetoothResult> {
    this.ensureMonitor();
    const key = keyOf(id);
    if (key.length === 0) return { ok: false, reason: "a device id is needed" };
    const adapter = await this.adapterPath();
    if (adapter === "") return { ok: false, reason: "Bluetooth is not available" };
    const device = await this.devicePath(key);
    if (device === "") return { ok: false, reason: "the device was not found" };
    const removed = await this.call("org.bluez", adapter, ADAPTER, "RemoveDevice", "o", [device]);
    if (!removed.ok) return { ok: false, reason: plainError(removed.error) };
    await this.refresh();
    return { ok: true, reason: "" };
  }

  /** Answer the agent's question; a question not waiting is ignored. */
  answer(askId: string, accept: boolean, pin?: string): void {
    this.agent.answer(askId, accept, pin);
  }

  /** Stop the scan, the agent and the monitor: the backend is going away. */
  stop(): void {
    void this.stopScan();
    this.agent.stop();
    if (this.unmonitor !== null) {
      this.unmonitor();
      this.unmonitor = null;
    }
  }

  private async deviceCall(id: string, method: string): Promise<BluetoothResult> {
    this.ensureMonitor();
    const key = keyOf(id);
    if (key.length === 0) return { ok: false, reason: "a device id is needed" };
    const adapter = await this.adapterPath();
    if (adapter === "") return { ok: false, reason: "Bluetooth is not available" };
    const device = await this.devicePath(key);
    if (device === "") return { ok: false, reason: "the device was not found" };
    const reply = await this.call("org.bluez", device, DEVICE, method, "", []);
    if (!reply.ok) return { ok: false, reason: plainError(reply.error) };
    await this.refresh();
    return { ok: true, reason: "" };
  }

  private async failed(reason: string): Promise<BluetoothStateResult> {
    return { ok: false, reason, state: await this.settle() };
  }

  /** Read the state, start or stop the agent, and push it when it changed. */
  private async settle(): Promise<BluetoothState> {
    const state = await this.readState();
    if (state.available && state.powered) this.agent.start();
    else this.agent.stop();
    this.publish(state);
    return state;
  }

  private publish(state: BluetoothState): void {
    const text = JSON.stringify(state);
    if (text === this.lastText) return;
    this.lastText = text;
    this.emit("bluetoothState", state);
  }

  private ensureMonitor(): void {
    if (this.unmonitor !== null) return;
    this.unmonitor = this.monitor(() => {
      void this.refresh();
    });
  }

  /** A change BlueZ reported: read once, without overlapping another refresh. */
  private async refresh(): Promise<void> {
    if (this.refreshing) {
      this.refreshAgain = true;
      return;
    }
    this.refreshing = true;
    try {
      do {
        this.refreshAgain = false;
        await this.settle();
      } while (this.refreshAgain);
    } finally {
      this.refreshing = false;
    }
  }

  private async readState(): Promise<BluetoothState> {
    const objects = await this.objects();
    if (objects === null) return emptyState();
    const adapter = this.firstAdapter(objects);
    if (adapter === "") return emptyState();
    const props = interfaceAt(objects, adapter, ADAPTER);
    if (props === null) return emptyState();
    return {
      available: true,
      powered: boolProperty(props, "Powered"),
      name: stringOf(props, "Alias") || stringOf(props, "Name"),
      scanning: this.scanning,
      devices: this.devicesOf(objects, adapter),
    };
  }

  private async objects(): Promise<Record<string, unknown> | null> {
    const reply = await this.call("org.bluez", "/", OBJECT_MANAGER, "GetManagedObjects", "", []);
    if (!reply.ok || !Array.isArray(reply.data)) return null;
    const list = reply.data as unknown[];
    if (list.length === 0) return null;
    return recordOf(list[0]);
  }

  private firstAdapter(objects: Record<string, unknown>): string {
    for (const entry of Object.entries(objects)) {
      const ifaces = recordOf(entry[1]);
      if (ifaces !== null && recordOf(ifaces[ADAPTER]) !== null) return entry[0];
    }
    return "";
  }

  private async adapterPath(): Promise<string> {
    const objects = await this.objects();
    return objects === null ? "" : this.firstAdapter(objects);
  }

  private devicesOf(objects: Record<string, unknown>, adapter: string): BluetoothDevice[] {
    const devices: BluetoothDevice[] = [];
    for (const entry of Object.entries(objects)) {
      if (!entry[0].startsWith(adapter + "/")) continue;
      const props = interfaceAt(objects, entry[0], DEVICE);
      if (props === null) continue;
      const address = stringOf(props, "Address");
      const battery = interfaceAt(objects, entry[0], BATTERY);
      const rssi = numberProperty(props, "RSSI", Number.NaN);
      devices.push({
        id: address,
        name: stringOf(props, "Alias") || stringOf(props, "Name") || address,
        kind: kindOfDevice(props),
        paired: boolProperty(props, "Paired"),
        connected: boolProperty(props, "Connected"),
        battery: battery === null ? -1 : Math.round(numberProperty(battery, "Percentage", -1)),
        rssi: this.scanning && Number.isFinite(rssi) ? rssi : null,
      });
    }
    devices.sort((left, right) => (left.name < right.name ? -1 : left.name > right.name ? 1 : 0));
    return devices;
  }

  private pathOfDevice(objects: Record<string, unknown>, id: string): string {
    for (const entry of Object.entries(objects)) {
      const props = interfaceAt(objects, entry[0], DEVICE);
      if (props === null) continue;
      if (keyOf(stringOf(props, "Address")) === keyOf(id)) return entry[0];
    }
    return "";
  }

  private async devicePath(id: string): Promise<string> {
    const objects = await this.objects();
    if (objects === null) return "";
    const found = this.pathOfDevice(objects, id);
    if (found !== "") return found;
    const adapter = this.firstAdapter(objects);
    if (adapter === "") return "";
    const guess = adapter + "/dev_" + keyOf(id).replace(/:/g, "_");
    return recordOf(objects[guess]) === null ? "" : guess;
  }

  private async setProperty(path: string, iface: string, key: string, signature: string, value: string): Promise<BusReply> {
    return this.call("org.bluez", path, PROPERTIES, "Set", "ssv", [iface, key, signature, value]);
  }

  private startScanTimer(): void {
    this.clearScanTimer();
    const timer = setTimeout(() => {
      this.scanTimer = null;
      void this.endScan();
    }, this.scanMs);
    timer.unref();
    this.scanTimer = timer;
  }

  private clearScanTimer(): void {
    if (this.scanTimer === null) return;
    clearTimeout(this.scanTimer);
    this.scanTimer = null;
  }

  private async endScan(): Promise<void> {
    await this.stopScan();
    await this.refresh();
  }

  private async stopScan(): Promise<void> {
    this.clearScanTimer();
    if (!this.scanning) return;
    this.scanning = false;
    const adapter = await this.adapterPath();
    if (adapter === "") return;
    await this.call("org.bluez", adapter, ADAPTER, "StopDiscovery", "", []);
    await this.setProperty(adapter, ADAPTER, "Pairable", "b", "false");
    await this.setProperty(adapter, ADAPTER, "Discoverable", "b", "false");
  }
}

export const bluetoothService = (bluetooth: Bluetooth): Service =>
  defineService({
    name: "bluetooth",
    methods: [
      asyncMethod("bluetoothState", [], () => bluetooth.state()),
      asyncMethod("bluetoothSetPowered", ["boolean"], (args) => bluetooth.setPowered(args.bool(0))),
      asyncMethod("bluetoothSetName", ["string"], (args) => bluetooth.setName(args.str(0))),
      asyncMethod("bluetoothScan", ["boolean"], (args) => bluetooth.scan(args.bool(0))),
      asyncMethod("bluetoothPair", ["string"], (args) => bluetooth.pair(args.str(0))),
      asyncMethod("bluetoothConnect", ["string"], (args) => bluetooth.connect(args.str(0))),
      asyncMethod("bluetoothDisconnect", ["string"], (args) => bluetooth.disconnect(args.str(0))),
      asyncMethod("bluetoothForget", ["string"], (args) => bluetooth.forget(args.str(0))),
      asyncMethod("bluetoothAnswer", ["string", "boolean", "value"], (args) => {
        bluetooth.answer(args.str(0), args.bool(1), args.str(2));
        return Promise.resolve(undefined);
      }),
    ],
    events: ["bluetoothState", "bluetoothAsk"],
  });
