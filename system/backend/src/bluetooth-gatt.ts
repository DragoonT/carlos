/**
 * @file The Bluetooth core apps share: one place a low-energy connection lives, over BlueZ. It
 * keeps which app may use which device (grants on disk, like `heart.json`), connects through
 * `Device1.Connect`, waits for `ServicesResolved`, lists the GATT services and characteristics,
 * and reads, writes and subscribes. A subscription's `Value` changes are read from BlueZ's managed
 * objects (through `gvariant.ts`) and pushed to the app that subscribed, and only to it. An app's
 * picker also scans here: an LE-only discovery through the shared bluetoothctl, filtered to the
 * services it asks for, its list growing as `bluetoothAppFound`.
 *
 * A connection stays while an app has a notification or a session holds the device, and is let go
 * 30 s after neither. A device that drops by itself tells every app using it. Services on Web
 * Bluetooth's GATT blocklist are never offered to an app. Every failure answers in plain words and
 * writes one journal line; nothing throws. The bus, clock and timers are fields, so tests fake them.
 */
import type {
  BluetoothAppConnectResult,
  BluetoothAppDevice,
  BluetoothAppFound,
  BluetoothAppReadResult,
  BluetoothAppResult,
  BluetoothAppService,
  BluetoothAppValueEvent,
  BluetoothResult,
} from "../contract.ts";
import { recordOf } from "../host/check.ts";
import { readJson, writeJson } from "../host/json-file.ts";
import { asyncMethod, defineService, type Service } from "../host/service.ts";
import {
  DEVICE,
  OBJECT_MANAGER,
  boolProperty,
  defaultCall,
  defaultMonitor,
  defaultRead,
  interfaceAt,
  keyOf,
  numberProperty,
  plainError,
  stringOf,
  stringsOf,
  wait,
  type BusCall,
  type BusMonitor,
  type BusRead,
  type ScanSession,
} from "./heart.ts";

const SERVICE = "org.bluez.GattService1";
const CHARACTERISTIC = "org.bluez.GattCharacteristic1";
const ADAPTER = "org.bluez.Adapter1";

/** How long each kind of call may take; a connection can wait on the device. */
const TIMEOUT_MS = { default: 5000, connect: 30000, disconnect: 15000 } as const;
/** How long `ServicesResolved` may take after connecting, and how long after the last user goes. */
const SERVICES_MS = 3000;
const RELEASE_MS = 30000;
/** How long a picker scan waits between BlueZ reads; a scan only sees what discovery added. */
const SCAN_POLL_MS = 500;
/** The RSSI a paired device that this scan has not seen sorts by, after every seen device. */
const UNSEEN_RSSI = -999;

/**
 * Web Bluetooth's GATT blocklist: services an app may never reach. HID would let a page become a
 * keylogger; the firmware updaters and FIDO services are the other entries the registry marks
 * unsafe. From https://github.com/WebBluetoothCG/registries/blob/master/gatt_blocklist.txt (and
 * Chromium's `bluetooth_blocklist.cc`).
 */
export const BLOCKED_SERVICES: ReadonlyArray<string> = [
  "00001812-0000-1000-8000-00805f9b34fb", // Human Interface Device
  "00001530-1212-efde-1523-785feabcd123", // Nordic legacy Device Firmware Update
  "f000ffc0-0451-4000-b000-000000000000", // TI Over-the-Air Download
  "00060000-0000-1000-8000-00805f9b34fb", // Cypress bootloader
  "0000fffd-0000-1000-8000-00805f9b34fb", // FIDO
  "0000fff9-0000-1000-8000-00805f9b34fb", // FIDO (also)
  "0000fde2-0000-1000-8000-00805f9b34fb", // Google pairingless FIDO
];

/** True when a full UUID is on the blocklist. */
export const isBlockedService = (uuid: string): boolean => {
  for (const blocked of BLOCKED_SERVICES) if (blocked === uuid) return true;
  return false;
};

/**
 * A UUID in full 128-bit lower-case form, from a 16-bit (`180d`), 32-bit, dashed or undashed form;
 * "" for text that is not a UUID.
 */
export const normalizeUuid = (value: string): string => {
  let text = value.trim().toLowerCase();
  if (text.startsWith("0x")) text = text.slice(2);
  text = text.replace(/[{}-]/g, "");
  if (text.length === 0 || !/^[0-9a-f]+$/.test(text)) return "";
  if (text.length === 4) return "0000" + text + "-0000-1000-8000-00805f9b34fb";
  if (text.length === 8) return text + "-0000-1000-8000-00805f9b34fb";
  if (text.length === 32) {
    return text.slice(0, 8) + "-" + text.slice(8, 12) + "-" + text.slice(12, 16) + "-" + text.slice(16, 20) + "-" + text.slice(20);
  }
  return "";
};

/** A timer the core sets; tests give a fake so thirty seconds need not pass. */
export type SetTimer = (run: () => void, ms: number) => unknown;
export type ClearTimer = (handle: unknown) => void;

export interface BluetoothGattOptions {
  /** The state folder; grants live in `bluetooth-gatt.json` under it. */
  dir: string;
  /** A D-Bus call; tests give a fake. */
  call?: BusCall;
  /** A BlueZ read through gdbus's text; tests give a fake. */
  read?: BusRead;
  /** The property monitor; tests give a fake. */
  monitor?: BusMonitor;
  emit?: (event: string, value: unknown) => void;
  /** The shared bluetoothctl session for an LE scan; without one the scan uses the bus. */
  session?: ScanSession | null;
  /** Milliseconds now; tests give a fake clock. */
  now?: () => number;
  /** How the release timer is set and cleared; tests give a fake. */
  setTimer?: SetTimer;
  clearTimer?: ClearTimer;
  /** How long after the last user a connection is let go, 30 s by default. */
  releaseMs?: number;
  /** How long `ServicesResolved` may take, 3 s by default. */
  servicesMs?: number;
}

interface StoredGrant {
  id: string;
  name: string;
  services: string[];
}

interface Subscription {
  app: string;
  path: string;
  service: string;
  characteristic: string;
}

/** The one picker scan running: whether it was ended early, and when it has let go. */
interface PickerScan {
  stopped: boolean;
  done: Promise<void>;
  markDone: () => void;
}

/** True when a name is only the device's address, in the colon or dash form BlueZ may use. */
const addressName = (name: string, address: string): boolean => {
  if (address.length === 0) return false;
  const text = name.trim().toLowerCase();
  const colon = address.trim().toLowerCase();
  return text === colon || text === colon.replace(/:/g, "-");
};

interface Access {
  ok: boolean;
  key: string;
  path: string;
  id: string;
  name: string;
  services: string[];
  reason: string;
}

const defaultSetTimer: SetTimer = (run, ms) => {
  const timer = setTimeout(run, ms);
  timer.unref();
  return timer;
};

const defaultClearTimer: ClearTimer = (handle) => {
  clearTimeout(handle as ReturnType<typeof setTimeout>);
};

/** The bytes inside a BlueZ `Value` property, or an empty list. */
const bytesOf = (props: Record<string, unknown>, key: string): number[] => {
  const value = props[key];
  const wrapper = recordOf(value);
  const inner = wrapper !== null && "data" in wrapper ? wrapper["data"] : value;
  if (!Array.isArray(inner)) return [];
  const list: number[] = [];
  for (const item of inner as unknown[]) if (typeof item === "number" && Number.isFinite(item)) list.push(Math.trunc(item));
  return list;
};

/**
 * A `ReadValue` answer as bytes. busctl's JSON lists the return values, so its one `ay` arrives as
 * `[[...bytes]]`; a bare list of bytes is read as it is.
 */
const bytesIn = (answer: unknown): number[] => {
  if (!Array.isArray(answer)) return [];
  const first = (answer as unknown[])[0];
  const data = Array.isArray(first) ? first : answer;
  const list: number[] = [];
  for (const item of data as unknown[]) if (typeof item === "number" && Number.isFinite(item)) list.push(Math.trunc(item));
  return list;
};

const base64Of = (bytes: number[]): string => Buffer.from(bytes).toString("base64");

const bytesOfBase64 = (text: string): number[] => {
  const buffer = Buffer.from(text, "base64");
  const list: number[] = [];
  for (const byte of buffer) list.push(byte);
  return list;
};

export class BluetoothGatt {
  private dir: string;
  private call: BusCall;
  private readBus: BusRead;
  private monitor: BusMonitor;
  private emit: (event: string, value: unknown) => void;
  private clock: () => number;
  private setTimer: SetTimer;
  private clearTimer: ClearTimer;
  private releaseMs: number;
  private servicesMs: number;
  private session: ScanSession | null;
  private picker: PickerScan | null = null;
  private grants = new Map<string, Map<string, StoredGrant>>();
  private users = new Map<string, Set<string>>();
  private notifications = new Map<string, Map<string, Subscription>>();
  private holds = new Map<string, Set<string>>();
  private releaseTimers = new Map<string, unknown>();
  private connected = new Set<string>();
  private lastValues = new Map<string, string>();
  private unmonitor: (() => void) | null = null;
  private listeners: Array<(event: BluetoothAppValueEvent) => void> = [];
  private lastFailure = "";
  private refreshing = false;
  private refreshAgain = false;

  constructor(options: BluetoothGattOptions) {
    this.dir = options.dir;
    this.call = options.call ?? defaultCall;
    this.readBus = options.read ?? defaultRead;
    this.monitor = options.monitor ?? defaultMonitor;
    this.emit = options.emit ?? (() => undefined);
    this.clock = options.now ?? (() => Date.now());
    this.setTimer = options.setTimer ?? defaultSetTimer;
    this.clearTimer = options.clearTimer ?? defaultClearTimer;
    this.releaseMs = options.releaseMs ?? RELEASE_MS;
    this.servicesMs = options.servicesMs ?? SERVICES_MS;
    this.session = options.session ?? null;
    this.load();
  }

  /** Watch the values this core emits; the heartbeat sensor parses them through here. */
  onValue(listener: (event: BluetoothAppValueEvent) => void): () => void {
    this.listeners.push(listener);
    return () => {
      const at = this.listeners.indexOf(listener);
      if (at >= 0) this.listeners.splice(at, 1);
    };
  }

  private file(): string {
    return this.dir + "/bluetooth-gatt.json";
  }

  private load(): void {
    const record = recordOf(readJson(this.file()));
    if (record === null) return;
    for (const appEntry of Object.entries(record)) {
      const devices = recordOf(appEntry[1]);
      if (devices === null) continue;
      const grants = new Map<string, StoredGrant>();
      for (const deviceEntry of Object.entries(devices)) {
        const grant = recordOf(deviceEntry[1]);
        if (grant === null) continue;
        const id = stringOf(grant, "id");
        const services: string[] = [];
        for (const raw of stringsOf(grant, "services")) {
          const uuid = normalizeUuid(raw);
          if (uuid === "" || isBlockedService(uuid) || services.includes(uuid)) continue;
          services.push(uuid);
        }
        grants.set(deviceEntry[0], { id: id.length > 0 ? id : deviceEntry[0], name: stringOf(grant, "name"), services });
      }
      this.grants.set(appEntry[0], grants);
    }
  }

  private save(): void {
    const record: Record<string, Record<string, StoredGrant>> = {};
    for (const appEntry of this.grants) {
      const devices: Record<string, StoredGrant> = {};
      for (const deviceEntry of appEntry[1])
        devices[deviceEntry[0]] = { id: deviceEntry[1].id, name: deviceEntry[1].name, services: deviceEntry[1].services };
      record[appEntry[0]] = devices;
    }
    writeJson(this.file(), record);
  }

  /**
   * Let an app use a device, adding the services it may use to what it had; the name is what
   * Settings shows before BlueZ answers one.
   * @param services full UUIDs, normalised, with invalid and blocklisted ones dropped
   */
  grant(app: string, device: string, name: string, services: string[]): void {
    const key = keyOf(device);
    if (app.length === 0 || key.length === 0) return;
    let grants = this.grants.get(app);
    if (grants === undefined) {
      grants = new Map<string, StoredGrant>();
      this.grants.set(app, grants);
    }
    const previous = grants.get(key);
    const granted = previous === undefined ? [] : previous.services.slice();
    if (Array.isArray(services)) {
      for (const raw of services) {
        if (typeof raw !== "string") continue;
        const uuid = normalizeUuid(raw);
        if (uuid === "" || isBlockedService(uuid) || granted.includes(uuid)) continue;
        granted.push(uuid);
      }
    }
    grants.set(key, {
      id: device.trim(),
      name: name.length > 0 ? name : previous === undefined ? "" : previous.name,
      services: granted,
    });
    this.save();
  }

  /** Take the device back from an app, dropping anything it still had open on it. */
  async revoke(app: string, device: string): Promise<boolean> {
    const key = keyOf(device);
    const grants = this.grants.get(app);
    const had = grants !== undefined && grants.has(key);
    if (grants !== undefined) grants.delete(key);
    if (had) this.save();
    await this.dropApp(app, key);
    return had;
  }

  /** Forget an app entirely: drop what it had open, its grants and its hold on each device. */
  async forgetApp(app: string): Promise<void> {
    const keys: string[] = [];
    const grants = this.grants.get(app);
    if (grants !== undefined) for (const key of grants.keys()) keys.push(key);
    if (this.grants.delete(app)) this.save();
    for (const key of keys) await this.dropApp(app, key);
    for (const holds of this.holds.values()) holds.delete(app);
    for (const key of keys) if (!this.shouldKeep(key)) this.scheduleRelease(key);
  }

  /** The devices an app may use, with whether each is connected now. */
  async granted(app: string): Promise<BluetoothAppDevice[]> {
    const objects = await this.objects();
    return this.devicesFor(app, objects);
  }

  /** Every app's grants, for Settings. */
  async allGrants(): Promise<{ app: string; devices: BluetoothAppDevice[] }[]> {
    const objects = await this.objects();
    const list: { app: string; devices: BluetoothAppDevice[] }[] = [];
    const apps: string[] = [];
    for (const app of this.grants.keys()) apps.push(app);
    apps.sort();
    for (const app of apps) list.push({ app, devices: this.devicesFor(app, objects) });
    return list;
  }

  private devicesFor(app: string, objects: Record<string, unknown> | null): BluetoothAppDevice[] {
    const grants = this.grants.get(app);
    const list: BluetoothAppDevice[] = [];
    if (grants === undefined) return list;
    for (const entry of grants) {
      const key = entry[0];
      const grant = entry[1];
      const path = objects === null ? "" : this.pathOfDevice(objects, key);
      const props = objects === null || path === "" ? null : interfaceAt(objects, path, DEVICE);
      const bluezName = props === null ? "" : stringOf(props, "Alias") || stringOf(props, "Name");
      list.push({
        id: grant.id,
        name: grant.name.length > 0 ? grant.name : bluezName.length > 0 ? bluezName : grant.id,
        connected: props !== null && boolProperty(props, "Connected"),
        services: grant.services.slice(),
      });
    }
    list.sort((left, right) => (left.name < right.name ? -1 : left.name > right.name ? 1 : 0));
    return list;
  }

  /** Connect to a granted device and answer its services, blocklisted ones left out. */
  async connect(app: string, device: string): Promise<BluetoothAppConnectResult> {
    this.ensureMonitor();
    const access = await this.access(app, device);
    if (!access.ok) return { ok: false, reason: access.reason, services: [] };
    this.usersFor(access.key).add(app);
    const connected = await this.ensureConnected(access.path, access.name, access.key);
    if (!connected.ok) {
      this.usersFor(access.key).delete(app);
      return { ok: false, reason: connected.reason, services: [] };
    }
    this.connected.add(access.key);
    this.scheduleRelease(access.key);
    const objects = await this.objects();
    const services = objects === null ? [] : this.servicesOf(objects, access.path, access.services);
    return { ok: true, reason: "", services };
  }

  /** Read a characteristic's value as base64. */
  async read(app: string, device: string, service: string, characteristic: string): Promise<BluetoothAppReadResult> {
    this.ensureMonitor();
    const access = await this.access(app, device);
    if (!access.ok) return { ok: false, reason: access.reason, value: "" };
    const serviceUuid = normalizeUuid(service);
    const characteristicUuid = normalizeUuid(characteristic);
    if (serviceUuid === "" || characteristicUuid === "") return { ok: false, reason: "a service and a characteristic are needed", value: "" };
    if (isBlockedService(serviceUuid)) return { ok: false, reason: "that service is not available to apps", value: "" };
    if (!access.services.includes(serviceUuid)) return { ok: false, reason: "that service was not granted to this app", value: "" };
    const connected = await this.ensureConnected(access.path, access.name, access.key);
    if (!connected.ok) return { ok: false, reason: connected.reason, value: "" };
    this.connected.add(access.key);
    this.scheduleRelease(access.key);
    const path = await this.characteristicPath(access.path, serviceUuid, characteristicUuid);
    if (path === "") return { ok: false, reason: "the characteristic was not found", value: "" };
    const reply = await this.call("org.bluez", path, CHARACTERISTIC, "ReadValue", "a{sv}", ["0"], TIMEOUT_MS.default);
    if (!reply.ok) {
      const reason = this.reasonOf(reply, access.name);
      this.noteFailure("reading a characteristic", reason);
      return { ok: false, reason, value: "" };
    }
    return { ok: true, reason: "", value: base64Of(bytesIn(reply.data)) };
  }

  /** Write base64 bytes to a characteristic, with or without a response. */
  async write(
    app: string,
    device: string,
    service: string,
    characteristic: string,
    value: string,
    withResponse: boolean,
  ): Promise<BluetoothAppResult> {
    this.ensureMonitor();
    const access = await this.access(app, device);
    if (!access.ok) return { ok: false, reason: access.reason };
    const serviceUuid = normalizeUuid(service);
    const characteristicUuid = normalizeUuid(characteristic);
    if (serviceUuid === "" || characteristicUuid === "") return { ok: false, reason: "a service and a characteristic are needed" };
    if (isBlockedService(serviceUuid)) return { ok: false, reason: "that service is not available to apps" };
    if (!access.services.includes(serviceUuid)) return { ok: false, reason: "that service was not granted to this app" };
    const connected = await this.ensureConnected(access.path, access.name, access.key);
    if (!connected.ok) return { ok: false, reason: connected.reason };
    this.connected.add(access.key);
    this.scheduleRelease(access.key);
    const path = await this.characteristicPath(access.path, serviceUuid, characteristicUuid);
    if (path === "") return { ok: false, reason: "the characteristic was not found" };
    const bytes = bytesOfBase64(value);
    const args: string[] = [String(bytes.length)];
    for (const byte of bytes) args.push(String(byte));
    if (withResponse) args.push("0");
    else args.push("1", "type", "s", "command");
    const reply = await this.call("org.bluez", path, CHARACTERISTIC, "WriteValue", "aya{sv}", args, TIMEOUT_MS.default);
    if (!reply.ok) {
      const reason = this.reasonOf(reply, access.name);
      this.noteFailure("writing a characteristic", reason);
      return { ok: false, reason };
    }
    return { ok: true, reason: "" };
  }

  /** Start or stop a characteristic's notifications; values go only to the app that asked. */
  async notify(app: string, device: string, service: string, characteristic: string, on: boolean): Promise<BluetoothAppResult> {
    this.ensureMonitor();
    const access = await this.access(app, device);
    if (!access.ok) return { ok: false, reason: access.reason };
    const serviceUuid = normalizeUuid(service);
    const characteristicUuid = normalizeUuid(characteristic);
    if (serviceUuid === "" || characteristicUuid === "") return { ok: false, reason: "a service and a characteristic are needed" };
    if (isBlockedService(serviceUuid)) return { ok: false, reason: "that service is not available to apps" };
    if (!access.services.includes(serviceUuid)) return { ok: false, reason: "that service was not granted to this app" };
    const connected = await this.ensureConnected(access.path, access.name, access.key);
    if (!connected.ok) return { ok: false, reason: connected.reason };
    this.connected.add(access.key);
    const path = await this.characteristicPath(access.path, serviceUuid, characteristicUuid);
    if (path === "") return { ok: false, reason: "the characteristic was not found" };
    const id = app + "|" + path;
    const subscriptions = this.subscriptionsFor(access.key);
    const existing = subscriptions.get(id);
    if (on) {
      if (existing === undefined) {
        const reply = await this.call("org.bluez", path, CHARACTERISTIC, "StartNotify", "", [], TIMEOUT_MS.default);
        if (!reply.ok) {
          const reason = this.reasonOf(reply, access.name);
          this.noteFailure("starting notifications", reason);
          return { ok: false, reason };
        }
        subscriptions.set(id, { app, path, service: serviceUuid, characteristic: characteristicUuid });
      }
      this.usersFor(access.key).add(app);
      this.cancelRelease(access.key);
      return { ok: true, reason: "" };
    }
    if (existing !== undefined) {
      subscriptions.delete(id);
      if (!this.pathStillSubscribed(access.key, path)) {
        const reply = await this.call("org.bluez", path, CHARACTERISTIC, "StopNotify", "", [], TIMEOUT_MS.default);
        if (!reply.ok) {
          const reason = this.reasonOf(reply, access.name);
          this.noteFailure("stopping notifications", reason);
        }
      }
    }
    this.scheduleRelease(access.key);
    return { ok: true, reason: "" };
  }

  /**
   * Scan for low-energy devices for an app's picker, advertising any of `services` (a device's
   * UUIDs must include one; every device when empty), for 1 to 30 s. The growing list arrives as
   * `bluetoothAppFound`, the final one is the answer. A second scan or `scanStop` ends this one
   * early, and this call then answers what it found so far. Empty without an adapter.
   * @param services the full UUIDs to filter by, invalid and blocklisted ones dropped
   * @param seconds how long to scan, clamped to 1..30
   */
  async scan(services: string[], seconds: number): Promise<BluetoothAppFound[]> {
    const adapter = await this.adapterPath();
    if (adapter === "") return [];
    const filters: string[] = [];
    if (Array.isArray(services)) {
      for (const raw of services) {
        if (typeof raw !== "string") continue;
        const uuid = normalizeUuid(raw);
        if (uuid === "" || isBlockedService(uuid)) continue;
        if (!filters.includes(uuid)) filters.push(uuid);
      }
    }
    const length = Math.max(1, Math.min(30, Number.isFinite(seconds) ? Math.round(seconds) : 1));
    const previous = this.picker;
    if (previous !== null) {
      previous.stopped = true;
      await previous.done;
    }
    // The picker is this scan's from here, so a stop that arrives while it starts still ends it.
    const current = this.newPicker();
    this.picker = current;
    if (!(await this.startScan(adapter, filters))) {
      current.markDone();
      if (this.picker === current) this.picker = null;
      return [];
    }
    let found: BluetoothAppFound[] = [];
    let announced = "";
    try {
      const deadline = this.clock() + length * 1000;
      for (;;) {
        const objects = await this.objects();
        if (objects !== null) {
          found = this.foundIn(objects, adapter, filters);
          const text = JSON.stringify(found);
          if (text !== announced) {
            announced = text;
            this.emit("bluetoothAppFound", found);
          }
        }
        if (current.stopped || this.clock() >= deadline) break;
        await wait(SCAN_POLL_MS);
      }
    } finally {
      await this.stopScan(adapter);
      current.markDone();
      if (this.picker === current) this.picker = null;
    }
    this.emit("bluetoothAppFound", found);
    return found;
  }

  /** End the picker's scan early; false when none ran. */
  scanStop(): boolean {
    const current = this.picker;
    if (current === null) return false;
    current.stopped = true;
    return true;
  }

  private newPicker(): PickerScan {
    let markDone: () => void = () => undefined;
    const done = new Promise<void>((resolve) => {
      markDone = () => resolve();
    });
    return { stopped: false, done, markDone };
  }

  /** Start an LE-only scan through the shared bluetoothctl, or through the bus without one. */
  private async startScan(adapter: string, uuids: string[]): Promise<boolean> {
    if (this.session !== null) {
      this.session.start();
      return this.session.scanStart("le", uuids.length > 0 ? uuids : undefined);
    }
    const args: string[] = uuids.length > 0 ? ["2", "UUIDs", "as", String(uuids.length)] : ["1"];
    for (const uuid of uuids) args.push(uuid);
    args.push("Transport", "s", "le");
    const filter = await this.call("org.bluez", adapter, ADAPTER, "SetDiscoveryFilter", "a{sv}", args);
    if (!filter.ok) {
      this.noteFailure("filtering the scan", plainError(filter.error));
      return false;
    }
    const started = await this.call("org.bluez", adapter, ADAPTER, "StartDiscovery", "", []);
    if (!started.ok) {
      this.noteFailure("starting a scan", plainError(started.error));
      return false;
    }
    return true;
  }

  private async stopScan(adapter: string): Promise<void> {
    if (this.session !== null) {
      this.session.scanStop();
      return;
    }
    await this.call("org.bluez", adapter, ADAPTER, "StopDiscovery", "", []);
  }

  /** The devices a picker shows: seen in this scan (an RSSI) or paired, filtered by services. */
  private foundIn(objects: Record<string, unknown>, adapter: string, services: string[]): BluetoothAppFound[] {
    const list: BluetoothAppFound[] = [];
    for (const entry of Object.entries(objects)) {
      if (!entry[0].startsWith(adapter + "/")) continue;
      const props = interfaceAt(objects, entry[0], DEVICE);
      if (props === null) continue;
      const rssi = numberProperty(props, "RSSI", Number.NaN);
      const paired = boolProperty(props, "Paired");
      if (!Number.isFinite(rssi) && !paired) continue;
      const uuids: string[] = [];
      for (const raw of stringsOf(props, "UUIDs")) {
        const uuid = normalizeUuid(raw);
        if (uuid !== "" && !uuids.includes(uuid)) uuids.push(uuid);
      }
      if (services.length > 0) {
        let matched = false;
        for (const service of services) if (uuids.includes(service)) matched = true;
        if (!matched) continue;
      }
      const address = stringOf(props, "Address");
      let name = stringOf(props, "Alias");
      if (name.length === 0 || addressName(name, address)) name = stringOf(props, "Name");
      if (addressName(name, address)) name = "";
      list.push({
        id: address,
        name,
        rssi: Number.isFinite(rssi) ? Math.round(rssi) : UNSEEN_RSSI,
        uuids,
        paired,
      });
    }
    list.sort((left, right) => right.rssi - left.rssi);
    return list;
  }

  /** Drop whatever the app left open on a device, and let go once nothing else needs it. */
  async disconnect(app: string, device: string): Promise<BluetoothAppResult> {
    const key = keyOf(device);
    if (key.length === 0) return { ok: false, reason: "a device id is needed" };
    await this.dropApp(app, key);
    return { ok: true, reason: "" };
  }

  /** Keep a connection for a session (the running workout) until `release`. */
  hold(owner: string, device: string): void {
    const key = keyOf(device);
    if (owner.length === 0 || key.length === 0) return;
    let holds = this.holds.get(key);
    if (holds === undefined) {
      holds = new Set<string>();
      this.holds.set(key, holds);
    }
    holds.add(owner);
    this.cancelRelease(key);
  }

  /** Give a session's hold back; the connection goes 30 s later when nothing else needs it. */
  release(owner: string, device: string): void {
    const key = keyOf(device);
    const holds = this.holds.get(key);
    if (holds !== undefined) holds.delete(owner);
    if (this.shouldKeep(key)) return;
    this.scheduleRelease(key);
  }

  /** Stop the monitor and every release timer: the backend is going away. */
  stop(): void {
    const keys: string[] = [];
    for (const key of this.releaseTimers.keys()) keys.push(key);
    for (const key of keys) this.cancelRelease(key);
    if (this.unmonitor !== null) {
      this.unmonitor();
      this.unmonitor = null;
    }
  }

  private async dropApp(app: string, key: string): Promise<void> {
    const subscriptions = this.notifications.get(key);
    if (subscriptions !== undefined) {
      const ids: string[] = [];
      for (const entry of subscriptions) if (entry[1].app === app) ids.push(entry[0]);
      for (const id of ids) {
        const subscription = subscriptions.get(id);
        subscriptions.delete(id);
        if (subscription !== undefined && !this.pathStillSubscribed(key, subscription.path)) {
          await this.call("org.bluez", subscription.path, CHARACTERISTIC, "StopNotify", "", [], TIMEOUT_MS.default);
        }
      }
      if (subscriptions.size === 0) this.notifications.delete(key);
    }
    const users = this.users.get(key);
    if (users !== undefined) users.delete(app);
    if (this.shouldKeep(key)) return;
    this.scheduleRelease(key);
  }

  private async access(app: string, device: string): Promise<Access> {
    const key = keyOf(device);
    if (app.trim().length === 0) return { ok: false, key, path: "", id: "", name: "", services: [], reason: "an app is needed" };
    if (key.length === 0) return { ok: false, key, path: "", id: "", name: "", services: [], reason: "a device id is needed" };
    const grants = this.grants.get(app);
    const grant = grants === undefined ? undefined : grants.get(key);
    if (grant === undefined) return { ok: false, key, path: "", id: device.trim(), name: "", services: [], reason: "the device was not granted to this app" };
    const objects = await this.objects();
    if (objects === null) return { ok: false, key, path: "", id: grant.id, name: grant.name, services: grant.services, reason: "Bluetooth is not available" };
    const path = this.pathOfDevice(objects, key);
    if (path === "") return { ok: false, key, path: "", id: grant.id, name: grant.name, services: grant.services, reason: "the device was not found" };
    const props = interfaceAt(objects, path, DEVICE);
    const bluezName = props === null ? "" : stringOf(props, "Alias") || stringOf(props, "Name");
    const id = props === null ? grant.id : stringOf(props, "Address") || grant.id;
    return { ok: true, key, path, id, name: grant.name.length > 0 ? grant.name : bluezName, services: grant.services, reason: "" };
  }

  private async ensureConnected(path: string, name: string, key: string): Promise<BluetoothResult> {
    const objects = await this.objects();
    if (objects === null) return { ok: false, reason: "Bluetooth is not available" };
    const props = interfaceAt(objects, path, DEVICE);
    if (props === null) return { ok: false, reason: "the device was not found" };
    if (!boolProperty(props, "Connected")) {
      const reply = await this.call("org.bluez", path, DEVICE, "Connect", "", [], TIMEOUT_MS.connect);
      if (!reply.ok) {
        const reason = this.reasonOf(reply, name);
        this.noteFailure("connecting", reason);
        return { ok: false, reason };
      }
    }
    if (!(await this.servicesResolved(path))) {
      const reason = name.length > 0 ? name + " did not finish connecting in time" : "the device did not finish connecting in time";
      this.noteFailure("resolving services", reason);
      return { ok: false, reason };
    }
    this.connected.add(key);
    return { ok: true, reason: "" };
  }

  /** Wait for the device to report `ServicesResolved`, or give up in `servicesMs`. */
  private async servicesResolved(path: string): Promise<boolean> {
    const deadline = this.clock() + this.servicesMs;
    let waited = 0;
    for (;;) {
      const objects = await this.objects();
      if (objects !== null) {
        const props = interfaceAt(objects, path, DEVICE);
        if (props !== null && boolProperty(props, "ServicesResolved")) return true;
      }
      if (this.clock() >= deadline || waited >= this.servicesMs) return false;
      await wait(250);
      waited += 250;
    }
  }

  private async characteristicPath(devicePath: string, serviceUuid: string, characteristicUuid: string): Promise<string> {
    const objects = await this.objects();
    if (objects === null) return "";
    const servicePath = this.servicePath(objects, devicePath, serviceUuid);
    if (servicePath === "") return "";
    for (const entry of Object.entries(objects)) {
      if (!entry[0].startsWith(servicePath + "/")) continue;
      const props = interfaceAt(objects, entry[0], CHARACTERISTIC);
      if (props === null) continue;
      if (normalizeUuid(stringOf(props, "UUID")) === characteristicUuid) return entry[0];
    }
    return "";
  }

  private servicePath(objects: Record<string, unknown>, devicePath: string, serviceUuid: string): string {
    for (const entry of Object.entries(objects)) {
      if (!entry[0].startsWith(devicePath + "/")) continue;
      const props = interfaceAt(objects, entry[0], SERVICE);
      if (props === null) continue;
      if (normalizeUuid(stringOf(props, "UUID")) === serviceUuid) return entry[0];
    }
    return "";
  }

  /** The GATT picture under a device, keeping only the granted services and leaving blocklisted ones out. */
  private servicesOf(objects: Record<string, unknown>, devicePath: string, allowed: string[]): BluetoothAppService[] {
    const services: BluetoothAppService[] = [];
    for (const entry of Object.entries(objects)) {
      if (!entry[0].startsWith(devicePath + "/")) continue;
      const serviceProps = interfaceAt(objects, entry[0], SERVICE);
      if (serviceProps === null) continue;
      const uuid = normalizeUuid(stringOf(serviceProps, "UUID"));
      if (uuid === "" || isBlockedService(uuid) || !allowed.includes(uuid)) continue;
      const servicePath = entry[0];
      const characteristics: { uuid: string; properties: string[] }[] = [];
      for (const child of Object.entries(objects)) {
        if (!child[0].startsWith(servicePath + "/")) continue;
        const props = interfaceAt(objects, child[0], CHARACTERISTIC);
        if (props === null) continue;
        const characteristicUuid = normalizeUuid(stringOf(props, "UUID"));
        if (characteristicUuid === "") continue;
        const flags: string[] = [];
        for (const flag of stringsOf(props, "Flags")) flags.push(flag.toLowerCase());
        characteristics.push({ uuid: characteristicUuid, properties: flags });
      }
      characteristics.sort((left, right) => (left.uuid < right.uuid ? -1 : left.uuid > right.uuid ? 1 : 0));
      services.push({ uuid, characteristics });
    }
    services.sort((left, right) => (left.uuid < right.uuid ? -1 : left.uuid > right.uuid ? 1 : 0));
    return services;
  }

  private async objects(): Promise<Record<string, unknown> | null> {
    const reply = await this.readBus("org.bluez", "/", OBJECT_MANAGER, "GetManagedObjects");
    if (!reply.ok) {
      this.noteFailure("reading BlueZ", plainError(reply.error));
      return null;
    }
    const objects = recordOf(reply.data);
    if (objects === null) {
      this.noteFailure("reading BlueZ", "the answer could not be read");
      return null;
    }
    return objects;
  }

  private async adapterPath(): Promise<string> {
    const objects = await this.objects();
    if (objects === null) return "";
    for (const entry of Object.entries(objects)) {
      const ifaces = recordOf(entry[1]);
      if (ifaces !== null && recordOf(ifaces[ADAPTER]) !== null) return entry[0];
    }
    return "";
  }

  private pathOfDevice(objects: Record<string, unknown>, key: string): string {
    for (const entry of Object.entries(objects)) {
      const props = interfaceAt(objects, entry[0], DEVICE);
      if (props === null) continue;
      if (keyOf(stringOf(props, "Address")) === key) return entry[0];
    }
    return "";
  }

  private usersFor(key: string): Set<string> {
    let users = this.users.get(key);
    if (users === undefined) {
      users = new Set<string>();
      this.users.set(key, users);
    }
    return users;
  }

  private subscriptionsFor(key: string): Map<string, Subscription> {
    let subscriptions = this.notifications.get(key);
    if (subscriptions === undefined) {
      subscriptions = new Map<string, Subscription>();
      this.notifications.set(key, subscriptions);
    }
    return subscriptions;
  }

  private pathStillSubscribed(key: string, path: string): boolean {
    const subscriptions = this.notifications.get(key);
    if (subscriptions === undefined) return false;
    for (const subscription of subscriptions.values()) if (subscription.path === path) return true;
    return false;
  }

  private shouldKeep(key: string): boolean {
    const subscriptions = this.notifications.get(key);
    if (subscriptions !== undefined && subscriptions.size > 0) return true;
    const holds = this.holds.get(key);
    return holds !== undefined && holds.size > 0;
  }

  private scheduleRelease(key: string): void {
    this.cancelRelease(key);
    if (this.shouldKeep(key)) return;
    if (!this.connected.has(key)) return;
    const handle = this.setTimer(() => {
      this.releaseTimers.delete(key);
      void this.releaseIfIdle(key);
    }, this.releaseMs);
    this.releaseTimers.set(key, handle);
  }

  private cancelRelease(key: string): void {
    const handle = this.releaseTimers.get(key);
    if (handle === undefined) return;
    this.clearTimer(handle);
    this.releaseTimers.delete(key);
  }

  /** Thirty seconds with no subscriber and no hold: hang up, unless one came back meanwhile. */
  private async releaseIfIdle(key: string): Promise<void> {
    if (this.shouldKeep(key) || !this.connected.has(key)) return;
    this.connected.delete(key);
    const adapter = await this.adapterPath();
    if (adapter === "") return;
    const objects = await this.objects();
    if (objects === null) return;
    const path = this.pathOfDevice(objects, key);
    if (path === "") return;
    const reply = await this.call("org.bluez", path, DEVICE, "Disconnect", "", [], TIMEOUT_MS.disconnect);
    if (!reply.ok) this.noteFailure("disconnecting", this.reasonOf(reply, ""));
    this.lastValues.clear();
  }

  private ensureMonitor(): void {
    if (this.unmonitor !== null) return;
    this.unmonitor = this.monitor(() => {
      void this.refresh();
    });
  }

  private async refresh(): Promise<void> {
    if (this.refreshing) {
      this.refreshAgain = true;
      return;
    }
    this.refreshing = true;
    try {
      do {
        this.refreshAgain = false;
        await this.refreshOnce();
      } while (this.refreshAgain);
    } finally {
      this.refreshing = false;
    }
  }

  private async refreshOnce(): Promise<void> {
    if (this.connected.size === 0 && this.notifications.size === 0) return;
    const objects = await this.objects();
    if (objects === null) return;
    this.checkDropped(objects);
    for (const deviceEntry of this.notifications) {
      const key = deviceEntry[0];
      const path = this.pathOfDevice(objects, key);
      if (path === "") continue;
      for (const subscription of deviceEntry[1].values()) {
        const props = interfaceAt(objects, subscription.path, CHARACTERISTIC);
        if (props === null) continue;
        const bytes = bytesOf(props, "Value");
        if (bytes.length === 0) continue;
        const text = bytes.join(",");
        const id = subscription.app + "|" + subscription.path;
        if (this.lastValues.get(id) === text) continue;
        this.lastValues.set(id, text);
        const event: BluetoothAppValueEvent = {
          app: subscription.app,
          device: key,
          service: subscription.service,
          characteristic: subscription.characteristic,
          value: base64Of(bytes),
        };
        this.emit("bluetoothAppValue", event);
        for (const listener of this.listeners) listener(event);
      }
    }
  }

  /** A device that dropped by itself tells every app that was using it. */
  private checkDropped(objects: Record<string, unknown>): void {
    const gone: string[] = [];
    for (const key of this.connected) {
      const path = this.pathOfDevice(objects, key);
      const props = path === "" ? null : interfaceAt(objects, path, DEVICE);
      if (props === null || !boolProperty(props, "Connected")) gone.push(key);
    }
    for (const key of gone) {
      this.connected.delete(key);
      this.cancelRelease(key);
      const id = this.addressOf(objects, key);
      const apps = new Set<string>();
      const users = this.users.get(key);
      if (users !== undefined) for (const app of users) apps.add(app);
      const subscriptions = this.notifications.get(key);
      if (subscriptions !== undefined) {
        for (const subscription of subscriptions.values()) apps.add(subscription.app);
        this.notifications.delete(key);
      }
      this.users.delete(key);
      for (const app of apps) {
        this.emit("bluetoothAppDisconnected", { app, device: id });
      }
    }
  }

  private addressOf(objects: Record<string, unknown>, key: string): string {
    const path = this.pathOfDevice(objects, key);
    if (path !== "") {
      const props = interfaceAt(objects, path, DEVICE);
      const address = props === null ? "" : stringOf(props, "Address");
      if (address.length > 0) return address;
    }
    return key;
  }

  private reasonOf(reply: { error: string; timedOut?: boolean }, name: string): string {
    if (reply.timedOut === true) return name.length > 0 ? name + " did not answer in time" : "the device did not answer in time";
    return plainError(reply.error);
  }

  /** One line per failure in a row, in the journal's `carlos-shell:` shape. */
  private noteFailure(what: string, reason: string): void {
    const text = "carlos-shell: bluetooth-gatt: " + what + " failed: " + reason;
    if (text === this.lastFailure) return;
    this.lastFailure = text;
    process.stderr.write(text + "\n");
  }
}

export const bluetoothGattService = (gatt: BluetoothGatt): Service =>
  defineService({
    name: "bluetooth-gatt",
    methods: [
      asyncMethod("bluetoothAppDevices", ["string"], (args) => gatt.granted(args.str(0))),
      asyncMethod("bluetoothAppGrant", ["string", "string", "string", "strings"], (args) => {
        gatt.grant(args.str(0), args.str(1), args.str(2), args.strings(3));
        return gatt.granted(args.str(0));
      }),
      asyncMethod("bluetoothAppForget", ["string", "string"], (args) => gatt.revoke(args.str(0), args.str(1))),
      asyncMethod("bluetoothAppConnect", ["string", "string"], (args) => gatt.connect(args.str(0), args.str(1))),
      asyncMethod("bluetoothAppDisconnect", ["string", "string"], (args) => gatt.disconnect(args.str(0), args.str(1))),
      asyncMethod("bluetoothAppRead", ["string", "string", "string", "string"], (args) =>
        gatt.read(args.str(0), args.str(1), args.str(2), args.str(3)),
      ),
      asyncMethod("bluetoothAppWrite", ["string", "string", "string", "string", "string", "boolean"], (args) =>
        gatt.write(args.str(0), args.str(1), args.str(2), args.str(3), args.str(4), args.bool(5)),
      ),
      asyncMethod("bluetoothAppNotify", ["string", "string", "string", "string", "boolean"], (args) =>
        gatt.notify(args.str(0), args.str(1), args.str(2), args.str(3), args.bool(4)),
      ),
      asyncMethod("bluetoothAppScan", ["strings", "number"], (args) => gatt.scan(args.strings(0), args.num(1))),
      asyncMethod("bluetoothAppScanStop", [], () => Promise.resolve(gatt.scanStop())),
    ],
    events: ["bluetoothAppValue", "bluetoothAppDisconnected", "bluetoothAppFound"],
  });
