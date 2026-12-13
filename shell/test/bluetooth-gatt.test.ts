import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";
import { BluetoothGatt, normalizeUuid, type BluetoothGattOptions } from "../src/bluetooth-gatt.ts";
import type { BusCall, BusMonitor, BusRead, ScanSession } from "../src/heart.ts";
import type { BluetoothAppValueEvent } from "../contract.ts";

const ADAPTER_PATH = "/org/bluez/hci0";
const SCALE = "C4:7A:19:3B:52:0E";
const SCALE_PATH = ADAPTER_PATH + "/dev_C4_7A_19_3B_52_0E";
const WEIGHT_SERVICE = "0000181d-0000-1000-8000-00805f9b34fb";
const WEIGHT_CHARACTERISTIC = "00002a9d-0000-1000-8000-00805f9b34fb";
const HID_SERVICE = "00001812-0000-1000-8000-00805f9b34fb";
const SERVICE_PATH = SCALE_PATH + "/service001d";
const CHARACTERISTIC_PATH = SERVICE_PATH + "/char002b";
const HID_PATH = SCALE_PATH + "/service0012";
const OTHER_SERVICE = "0000180a-0000-1000-8000-00805f9b34fb";
const OTHER_CHARACTERISTIC = "00002a29-0000-1000-8000-00805f9b34fb";
const OTHER_SERVICE_PATH = SCALE_PATH + "/service000a";
const OTHER_CHARACTERISTIC_PATH = OTHER_SERVICE_PATH + "/char0029";
const HEART_SERVICE = "0000180d-0000-1000-8000-00805f9b34fb";
const STRAP = "C8:1F:2A:3B:4C:5D";
const STRAP_PATH = ADAPTER_PATH + "/dev_C8_1F_2A_3B_4C_5D";
const BEACON = "74:9A:9C:03:C2:82";
const BEACON_PATH = ADAPTER_PATH + "/dev_74_9A_9C_03_C2_82";

const prop = (type: string, data: unknown): Record<string, unknown> => ({ type, data });

interface Objects {
  [path: string]: Record<string, unknown>;
}

const objectsWith = (value = [0x00, 0x14, 0x37]): Objects => ({
  [ADAPTER_PATH]: { "org.bluez.Adapter1": { Powered: prop("b", true) } },
  [SCALE_PATH]: {
    "org.bluez.Device1": {
      Address: prop("s", SCALE),
      Alias: prop("s", "Kitchen Scale"),
      Connected: prop("b", false),
      ServicesResolved: prop("b", false),
    },
  },
  [SERVICE_PATH]: { "org.bluez.GattService1": { UUID: prop("s", WEIGHT_SERVICE) } },
  [CHARACTERISTIC_PATH]: {
    "org.bluez.GattCharacteristic1": { UUID: prop("s", WEIGHT_CHARACTERISTIC), Flags: prop("as", ["read", "notify"]), Value: prop("ay", value) },
  },
  [HID_PATH]: { "org.bluez.GattService1": { UUID: prop("s", HID_SERVICE) } },
  [OTHER_SERVICE_PATH]: { "org.bluez.GattService1": { UUID: prop("s", OTHER_SERVICE) } },
  [OTHER_CHARACTERISTIC_PATH]: {
    "org.bluez.GattCharacteristic1": { UUID: prop("s", OTHER_CHARACTERISTIC), Flags: prop("as", ["read"]) },
  },
});

const scanObjects = (): Objects => ({
  [ADAPTER_PATH]: { "org.bluez.Adapter1": {} },
  [SCALE_PATH]: {
    "org.bluez.Device1": {
      Address: prop("s", SCALE),
      Alias: prop("s", "Kitchen Scale"),
      RSSI: prop("n", -70),
      Paired: prop("b", false),
      UUIDs: prop("as", [WEIGHT_SERVICE]),
    },
  },
  [STRAP_PATH]: {
    "org.bluez.Device1": {
      Address: prop("s", STRAP),
      Alias: prop("s", "Polar H10"),
      RSSI: prop("n", -50),
      Paired: prop("b", false),
      UUIDs: prop("as", [HEART_SERVICE]),
    },
  },
  [BEACON_PATH]: {
    "org.bluez.Device1": {
      Address: prop("s", BEACON),
      Alias: prop("s", BEACON.replace(/:/g, "-")),
      RSSI: prop("n", -80),
      Paired: prop("b", false),
      UUIDs: prop("as", [WEIGHT_SERVICE]),
    },
  },
});

const interfaceProps = (objects: Objects, path: string, iface: string): Record<string, unknown> | undefined => {
  const value = objects[path]?.[iface];
  return typeof value === "object" && value !== null && !Array.isArray(value) ? (value as Record<string, unknown>) : undefined;
};

const deviceProps = (objects: Objects): Record<string, unknown> | undefined => interfaceProps(objects, SCALE_PATH, "org.bluez.Device1");

const setValue = (objects: Objects, value: number[]): void => {
  const props = interfaceProps(objects, CHARACTERISTIC_PATH, "org.bluez.GattCharacteristic1");
  if (props !== undefined) props["Value"] = prop("ay", value);
};

interface Call {
  path: string;
  iface: string;
  method: string;
  args: string[];
  timeout: number | undefined;
}

class FakeBus {
  objects: Objects = objectsWith();
  calls: Call[] = [];
  listener: (() => void) | null = null;
  call: BusCall;
  read: BusRead;
  monitor: BusMonitor;

  constructor() {
    this.call = async (_service, path, iface, method, _signature, args, timeout) => {
      this.calls.push({ path, iface, method, args, timeout });
      if (method === "Connect") {
        const props = deviceProps(this.objects);
        if (props !== undefined) {
          props["Connected"] = prop("b", true);
          props["ServicesResolved"] = prop("b", true);
        }
        return { ok: true, data: null, error: "" };
      }
      if (method === "Disconnect") {
        const props = deviceProps(this.objects);
        if (props !== undefined) props["Connected"] = prop("b", false);
        return { ok: true, data: null, error: "" };
      }
      if (method === "ReadValue") {
        const props = interfaceProps(this.objects, path, "org.bluez.GattCharacteristic1");
        const wrapper = props === null || props === undefined ? null : props["Value"];
        const record = typeof wrapper === "object" && wrapper !== null ? (wrapper as Record<string, unknown>) : null;
        // busctl --json answers the return values as a list: one `ay` is [[...bytes]].
        return { ok: true, data: [record === null ? [] : record["data"]], error: "" };
      }
      return { ok: true, data: null, error: "" };
    };
    this.read = async () => ({ ok: true, data: this.objects, error: "" });
    this.monitor = (signal) => {
      this.listener = signal;
      return () => {
        this.listener = null;
      };
    };
  }

  fire(): void {
    if (this.listener !== null) this.listener();
  }

  count(iface: string, method: string): number {
    return this.calls.filter((call) => call.iface === iface && call.method === method).length;
  }
}

class FakeTimers {
  private timers = new Map<number, { run: () => void; ms: number }>();
  private next = 1;
  set = (run: () => void, ms: number): unknown => {
    const id = this.next;
    this.next += 1;
    this.timers.set(id, { run, ms });
    return id;
  };
  clear = (handle: unknown): void => {
    this.timers.delete(handle as number);
  };
  get size(): number {
    return this.timers.size;
  }
  runAll(): void {
    const due = [...this.timers.values()];
    this.timers.clear();
    for (const timer of due) timer.run();
  }
}

const flush = async (): Promise<void> => {
  for (let i = 0; i < 8; i += 1) await new Promise<void>((resolve) => setImmediate(resolve));
};

const withDir = async (run: (dir: string) => Promise<void>): Promise<void> => {
  const root = mkdtempSync(join(tmpdir(), "os-gatt-"));
  const dir = join(root, "state");
  mkdirSync(dir, { recursive: true });
  try {
    await run(dir);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
};

const make = (
  dir: string,
  bus: FakeBus,
  timers: FakeTimers,
  emit: (event: string, value: unknown) => void = () => undefined,
  extra: Partial<BluetoothGattOptions> = {},
): BluetoothGatt =>
  new BluetoothGatt({
    dir,
    call: bus.call,
    read: bus.read,
    monitor: bus.monitor,
    emit,
    now: () => 0,
    setTimer: timers.set,
    clearTimer: timers.clear,
    ...extra,
  });

class FakeSession implements ScanSession {
  starts: Array<[string, string[] | undefined]> = [];
  stops = 0;

  start(): void {
    // The session is already running.
  }

  scanStart(transport: "auto" | "le", uuids?: string[]): boolean {
    this.starts.push([transport, uuids]);
    return true;
  }

  scanStop(): boolean {
    this.stops += 1;
    return true;
  }
}

const pause = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

describe("Bluetooth UUIDs", () => {
  it("normalises 16-bit, 32-bit, dashed and undashed forms", () => {
    assert.equal(normalizeUuid("181D"), WEIGHT_SERVICE);
    assert.equal(normalizeUuid("0x2a37"), "00002a37-0000-1000-8000-00805f9b34fb");
    assert.equal(normalizeUuid("0000180d-0000-1000-8000-00805f9b34fb"), "0000180d-0000-1000-8000-00805f9b34fb");
    assert.equal(normalizeUuid("0000180D00001000800000805F9B34FB"), "0000180d-0000-1000-8000-00805f9b34fb");
    assert.equal(normalizeUuid("0000180d"), "0000180d-0000-1000-8000-00805f9b34fb");
    assert.equal(normalizeUuid("not a uuid"), "");
  });
});

describe("the Bluetooth core for apps", () => {
  it("refuses a device not granted to the app", async () => {
    await withDir(async (dir) => {
      const bus = new FakeBus();
      const timers = new FakeTimers();
      const gatt = make(dir, bus, timers);
      const result = await gatt.connect("fitness", SCALE);
      assert.equal(result.ok, false);
      assert.match(result.reason, /granted/);
      assert.deepEqual(result.services, []);
      assert.equal(bus.count("org.bluez.Device1", "Connect"), 0);
    });
  });

  it("connects a granted device and answers its services without blocklisted ones", async () => {
    await withDir(async (dir) => {
      const bus = new FakeBus();
      const timers = new FakeTimers();
      const gatt = make(dir, bus, timers);
      gatt.grant("fitness", SCALE, "Kitchen Scale", [WEIGHT_SERVICE]);
      const result = await gatt.connect("fitness", SCALE);
      assert.equal(result.ok, true, result.reason);
      assert.deepEqual(result.services, [
        { uuid: WEIGHT_SERVICE, characteristics: [{ uuid: WEIGHT_CHARACTERISTIC, properties: ["read", "notify"] }] },
      ]);
      assert.equal(result.services.some((service) => service.uuid === HID_SERVICE), false, "HID is on the blocklist");
      const connect = bus.calls.find((call) => call.method === "Connect");
      assert.equal(connect?.timeout, 30000);
    });
  });

  it("refuses a service outside the grant before touching BlueZ", async () => {
    await withDir(async (dir) => {
      const bus = new FakeBus();
      const timers = new FakeTimers();
      const gatt = make(dir, bus, timers);
      gatt.grant("fitness", SCALE, "Kitchen Scale", [WEIGHT_SERVICE]);

      const read = await gatt.read("fitness", SCALE, OTHER_SERVICE, OTHER_CHARACTERISTIC);
      assert.deepEqual(read, { ok: false, reason: "that service was not granted to this app", value: "" });
      const write = await gatt.write("fitness", SCALE, OTHER_SERVICE, OTHER_CHARACTERISTIC, "AQID", true);
      assert.deepEqual(write, { ok: false, reason: "that service was not granted to this app" });
      const notify = await gatt.notify("fitness", SCALE, OTHER_SERVICE, OTHER_CHARACTERISTIC, true);
      assert.deepEqual(notify, { ok: false, reason: "that service was not granted to this app" });

      assert.equal(bus.count("org.bluez.Device1", "Connect"), 0);
      assert.equal(bus.count("org.bluez.GattCharacteristic1", "ReadValue"), 0);
      assert.equal(bus.count("org.bluez.GattCharacteristic1", "WriteValue"), 0);
      assert.equal(bus.count("org.bluez.GattCharacteristic1", "StartNotify"), 0);
    });
  });

  it("widens a grant on a second request", async () => {
    await withDir(async (dir) => {
      const bus = new FakeBus();
      const timers = new FakeTimers();
      const gatt = make(dir, bus, timers);
      gatt.grant("fitness", SCALE, "Kitchen Scale", [WEIGHT_SERVICE]);
      gatt.grant("fitness", SCALE, "Kitchen Scale", [OTHER_SERVICE, WEIGHT_SERVICE]);

      const devices = await gatt.granted("fitness");
      assert.deepEqual(devices[0]?.services, [WEIGHT_SERVICE, OTHER_SERVICE]);
      const result = await gatt.connect("fitness", SCALE);
      assert.deepEqual(result.services.map((service) => service.uuid), [OTHER_SERVICE, WEIGHT_SERVICE]);
    });
  });

  it("reads an old grant with no services as none", async () => {
    await withDir(async (dir) => {
      writeFileSync(
        join(dir, "bluetooth-gatt.json"),
        JSON.stringify({ fitness: { [SCALE]: { id: SCALE, name: "Kitchen Scale" } } }),
      );
      const gatt = make(dir, new FakeBus(), new FakeTimers());
      const devices = await gatt.granted("fitness");
      assert.deepEqual(devices, [{ id: SCALE, name: "Kitchen Scale", connected: false, services: [] }]);
    });
  });

  it("forgets an app's grants and stops its notifications", async () => {
    await withDir(async (dir) => {
      const bus = new FakeBus();
      const timers = new FakeTimers();
      const events: Array<{ name: string; value: unknown }> = [];
      const gatt = make(dir, bus, timers, (name, value) => events.push({ name, value }));
      gatt.grant("fitness", SCALE, "Kitchen Scale", [WEIGHT_SERVICE]);
      await gatt.connect("fitness", SCALE);
      await gatt.notify("fitness", SCALE, WEIGHT_SERVICE, WEIGHT_CHARACTERISTIC, true);

      await gatt.forgetApp("fitness");

      assert.deepEqual(await gatt.granted("fitness"), []);
      assert.equal(bus.count("org.bluez.GattCharacteristic1", "StopNotify"), 1);
      setValue(bus.objects, [0x00, 0x1e, 0x37]);
      bus.fire();
      await flush();
      assert.equal(events.filter((event) => event.name === "bluetoothAppValue").length, 0);
      const reloaded = make(dir, new FakeBus(), new FakeTimers());
      assert.deepEqual(await reloaded.granted("fitness"), [], "the grant stays gone");
    });
  });

  it("reads and writes base64, with and without a response", async () => {
    await withDir(async (dir) => {
      const bus = new FakeBus();
      const timers = new FakeTimers();
      const gatt = make(dir, bus, timers);
      gatt.grant("fitness", SCALE, "Kitchen Scale", [WEIGHT_SERVICE]);
      const read = await gatt.read("fitness", SCALE, "181D", "2A9D");
      assert.deepEqual(read, { ok: true, reason: "", value: "ABQ3" });

      const withResponse = await gatt.write("fitness", SCALE, WEIGHT_SERVICE, WEIGHT_CHARACTERISTIC, "AQID", true);
      assert.deepEqual(withResponse, { ok: true, reason: "" });
      const first = bus.calls.filter((call) => call.method === "WriteValue").at(-1);
      assert.deepEqual(first?.args, ["3", "1", "2", "3", "0"]);

      const withoutResponse = await gatt.write("fitness", SCALE, WEIGHT_SERVICE, WEIGHT_CHARACTERISTIC, "AQID", false);
      assert.deepEqual(withoutResponse, { ok: true, reason: "" });
      const second = bus.calls.filter((call) => call.method === "WriteValue").at(-1);
      assert.deepEqual(second?.args, ["3", "1", "2", "3", "1", "type", "s", "command"]);
    });
  });

  it("emits a notification's value only to the app that subscribed", async () => {
    await withDir(async (dir) => {
      const bus = new FakeBus();
      const timers = new FakeTimers();
      const events: Array<{ name: string; value: unknown }> = [];
      const gatt = make(dir, bus, timers, (name, value) => events.push({ name, value }));
      gatt.grant("fitness", SCALE, "Kitchen Scale", [WEIGHT_SERVICE]);
      gatt.grant("kitchen", SCALE, "Kitchen Scale", [WEIGHT_SERVICE]);
      await gatt.connect("fitness", SCALE);
      await gatt.connect("kitchen", SCALE);
      const notify = await gatt.notify("fitness", SCALE, "181D", "2A9D", true);
      assert.deepEqual(notify, { ok: true, reason: "" });

      setValue(bus.objects, [0x00, 0x1e, 0x37]);
      bus.fire();
      await flush();

      const values = events.filter((event) => event.name === "bluetoothAppValue").map((event) => event.value as BluetoothAppValueEvent);
      assert.equal(values.length, 1, "only the subscribing app hears it");
      assert.deepEqual(values[0], {
        app: "fitness",
        device: SCALE,
        service: WEIGHT_SERVICE,
        characteristic: WEIGHT_CHARACTERISTIC,
        value: "AB43",
      });
    });
  });

  it("lets the connection go 30 s after the last subscriber, and a hold keeps it", async () => {
    await withDir(async (dir) => {
      const bus = new FakeBus();
      const timers = new FakeTimers();
      const gatt = make(dir, bus, timers);
      gatt.grant("fitness", SCALE, "Kitchen Scale", [WEIGHT_SERVICE]);
      await gatt.connect("fitness", SCALE);
      assert.equal(timers.size, 1);
      assert.equal((timers as unknown as { timers: Map<number, { ms: number }> }).timers.values().next().value?.ms, 30000);

      gatt.hold("workout", SCALE);
      assert.equal(timers.size, 0, "a hold cancels the timer");
      gatt.release("workout", SCALE);
      assert.equal(timers.size, 1, "letting go starts it again");

      timers.runAll();
      await flush();
      assert.equal(bus.count("org.bluez.Device1", "Disconnect"), 1);
      const device = deviceProps(bus.objects);
      assert.equal((device?.["Connected"] as Record<string, unknown> | undefined)?.["data"], false);
    });
  });

  it("tells each app using a device when the device drops by itself", async () => {
    await withDir(async (dir) => {
      const bus = new FakeBus();
      const timers = new FakeTimers();
      const events: Array<{ name: string; value: unknown }> = [];
      const gatt = make(dir, bus, timers, (name, value) => events.push({ name, value }));
      gatt.grant("fitness", SCALE, "Kitchen Scale", [WEIGHT_SERVICE]);
      await gatt.connect("fitness", SCALE);
      await gatt.notify("fitness", SCALE, "181D", "2A9D", true);

      const props = deviceProps(bus.objects);
      if (props !== undefined) props["Connected"] = prop("b", false);
      bus.fire();
      await flush();

      const gone = events.filter((event) => event.name === "bluetoothAppDisconnected").map((event) => event.value);
      assert.deepEqual(gone, [{ app: "fitness", device: SCALE }]);
    });
  });

  it("keeps an app's grants across a restart", async () => {
    await withDir(async (dir) => {
      const first = make(dir, new FakeBus(), new FakeTimers());
      first.grant("fitness", SCALE, "Kitchen Scale", [WEIGHT_SERVICE]);

      const second = make(dir, new FakeBus(), new FakeTimers());
      const devices = await second.granted("fitness");
      assert.deepEqual(devices, [{ id: SCALE, name: "Kitchen Scale", connected: false, services: [WEIGHT_SERVICE] }]);

      assert.equal(await second.revoke("fitness", SCALE), true);
      assert.deepEqual(await second.granted("fitness"), []);
      const third = make(dir, new FakeBus(), new FakeTimers());
      assert.deepEqual(await third.granted("fitness"), [], "a revoked grant stays gone");
    });
  });
});

describe("the picker's scan", () => {
  it("lists only devices advertising the service, strongest first, and stops the session", async () => {
    await withDir(async (dir) => {
      const bus = new FakeBus();
      bus.objects = scanObjects();
      const timers = new FakeTimers();
      const session = new FakeSession();
      const events: Array<{ name: string; value: unknown }> = [];
      let clock = 0;
      const gatt = make(dir, bus, timers, (name, value) => events.push({ name, value }), {
        session,
        now: () => (clock += 600),
      });
      const found = await gatt.scan(["181D"], 1);
      assert.deepEqual(found.map((device) => [device.id, device.name]), [
        [SCALE, "Kitchen Scale"],
        [BEACON, ""],
      ]);
      assert.deepEqual(session.starts, [["le", [WEIGHT_SERVICE]]]);
      assert.equal(session.stops, 1);
      assert.equal(events.filter((event) => event.name === "bluetoothAppFound").length >= 1, true);
      const announced = events.filter((event) => event.name === "bluetoothAppFound").at(-1)?.value;
      assert.deepEqual(announced, found);
    });
  });

  it("scans every low-energy device when no service is asked for", async () => {
    await withDir(async (dir) => {
      const bus = new FakeBus();
      bus.objects = scanObjects();
      const session = new FakeSession();
      let clock = 0;
      const gatt = make(dir, bus, new FakeTimers(), () => undefined, { session, now: () => (clock += 600) });
      const found = await gatt.scan([], 1);
      assert.deepEqual(session.starts, [["le", undefined]]);
      assert.deepEqual(found.map((device) => device.id), [STRAP, SCALE, BEACON]);
    });
  });

  it("ends a running scan early when another starts, and answers what the first found", async () => {
    await withDir(async (dir) => {
      const bus = new FakeBus();
      bus.objects = scanObjects();
      const session = new FakeSession();
      const gatt = make(dir, bus, new FakeTimers(), () => undefined, { session, now: () => 0 });
      const first = gatt.scan([WEIGHT_SERVICE], 30);
      await pause(600);
      const second = gatt.scan([WEIGHT_SERVICE], 30);
      const firstList = await first;
      assert.deepEqual(firstList.map((device) => device.id), [SCALE, BEACON]);
      while (session.starts.length < 2) await pause(20);
      let stopped = false;
      while (!stopped) {
        await pause(20);
        stopped = gatt.scanStop();
      }
      const secondList = await second;
      assert.deepEqual(secondList.map((device) => device.id), [SCALE, BEACON]);
      assert.equal(session.stops, 2);
    });
  });

  it("answers false from scanStop when no scan ran", async () => {
    await withDir(async (dir) => {
      const gatt = make(dir, new FakeBus(), new FakeTimers());
      assert.equal(gatt.scanStop(), false);
    });
  });
});
