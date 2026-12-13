import assert from "node:assert/strict";
import vm from "node:vm";
import { describe, it } from "node:test";
import { WEB_BLUETOOTH_LAYER } from "../src/lib/layers/web-bluetooth.js";
import { hostScripts } from "../src/lib/host-scripts.js";

const WEIGHT_SCALE = "0000181d-0000-1000-8000-00805f9b34fb";
const HEART_RATE = "0000180d-0000-1000-8000-00805f9b34fb";
const BATTERY_SERVICE = "0000180f-0000-1000-8000-00805f9b34fb";
const WEIGHT_MEASUREMENT = "00002a9d-0000-1000-8000-00805f9b34fb";
const BATTERY_LEVEL = "00002a19-0000-1000-8000-00805f9b34fb";
const DEVICE = "AA:BB:CC:DD:EE:FF";

/** @param {number[]} bytes @returns {string} */
const base64 = (bytes) => btoa(String.fromCharCode(...bytes));
/** @param {unknown} value @returns {unknown} */
const plain = (value) => JSON.parse(JSON.stringify(value));

/**
 * A page with the layer run in a vm context, whose `window` has a fake host API and the browser
 * globals the layer reaches through it. Evaluating the serialized layer, instead of calling the
 * imported function, shows it has no module-scope references.
 * @param {Record<string, (payload: Record<string, unknown>) => unknown>} answers
 */
const openPage = (answers) => {
  /** @type {{ method: string, args: unknown[] }[]} */
  const calls = [];
  /** @type {Map<string, Set<(value: unknown) => void>>} */
  const listeners = new Map();
  const carlos = {
    /** @param {string} method @param {unknown[]} args */
    request: async (method, args) => {
      calls.push({ method, args });
      const answer = answers[method];
      if (answer === undefined) return {};
      return answer(/** @type {Record<string, unknown>} */ (args[0]));
    },
    /** @param {string} name @param {(value: unknown) => void} fn */
    on: (name, fn) => {
      const set = listeners.get(name) ?? new Set();
      listeners.set(name, set);
      set.add(fn);
      return () => set.delete(fn);
    },
  };
  const window = {
    carlos,
    navigator: {},
    Event,
    EventTarget,
    DOMException,
    DataView,
    Map,
    Set,
    Object,
    ArrayBuffer,
    Uint8Array,
    TypeError,
    String,
    Number,
    atob,
    btoa,
  };
  const context = vm.createContext({ window });
  vm.runInContext(WEB_BLUETOOTH_LAYER, context);
  return {
    window: /** @type {typeof window & { navigator: { bluetooth: BluetoothLike }, BluetoothUUID: UuidLike }} */ (window),
    calls,
    /** @param {string} name @param {unknown} value */
    emit: (name, value) => {
      for (const fn of listeners.get(name) ?? []) fn(value);
    },
  };
};

/**
 * @typedef {{ requestDevice: (options: unknown) => Promise<DeviceLike>, getDevices: () => Promise<DeviceLike[]>, getAvailability: () => Promise<boolean> }} BluetoothLike
 * @typedef {{ id: string, name: string | null, gatt: ServerLike, addEventListener: (type: string, fn: (event: unknown) => void) => void }} DeviceLike
 * @typedef {{ connected: boolean, connect: () => Promise<ServerLike>, getPrimaryService: (uuid: unknown) => Promise<ServiceLike>, getPrimaryServices: (uuid?: unknown) => Promise<ServiceLike[]> }} ServerLike
 * @typedef {{ uuid: string, getCharacteristic: (uuid: unknown) => Promise<CharacteristicLike> }} ServiceLike
 * @typedef {{ uuid: string, value: DataView | null, properties: Record<string, boolean>, readValue: () => Promise<DataView>, writeValueWithoutResponse: (buffer: unknown) => Promise<void>, startNotifications: () => Promise<CharacteristicLike>, addEventListener: (type: string, fn: (event: unknown) => void) => void }} CharacteristicLike
 * @typedef {{ getService: (name: unknown) => string, getCharacteristic: (name: unknown) => string, canonicalUUID: (alias: unknown) => string }} UuidLike
 */

const CONNECTED = {
  // The pick grants its filter services plus the optional ones, as the backend does.
  "bluetooth.pick": (/** @type {Record<string, unknown>} */ payload) => ({
    device: {
      id: DEVICE,
      name: "Scale",
      services: [...listOf(payload.services), ...listOf(payload.optionalServices)],
    },
  }),
  // The connect may answer more than was granted; the layer keeps to the grant.
  "bluetooth.connect": () => ({
    ok: true,
    services: [{
      uuid: WEIGHT_SCALE,
      characteristics: [
        { uuid: WEIGHT_MEASUREMENT, properties: ["read", "notify"] },
        { uuid: BATTERY_LEVEL, properties: ["read", "write", "write-without-response"] },
      ],
    }, {
      uuid: HEART_RATE,
      characteristics: [{ uuid: "00002a37-0000-1000-8000-00805f9b34fb", properties: ["notify"] }],
    }],
  }),
  "bluetooth.read": () => ({ ok: true, value: base64([1, 2, 3, 4]) }),
  "bluetooth.write": () => ({ ok: true }),
  "bluetooth.notify": () => ({ ok: true }),
  "bluetooth.disconnect": () => ({ ok: true }),
  "bluetooth.devices": () => [{ id: DEVICE, name: "Scale", connected: false, services: [WEIGHT_SCALE] }],
};

/** @param {unknown} value @returns {unknown[]} */
const listOf = (value) => (Array.isArray(value) ? value : []);

/** @param {Record<string, unknown>} page @returns {Promise<CharacteristicLike>} */
const weightCharacteristic = async (page) => {
  const { window } = /** @type {{ window: { navigator: { bluetooth: BluetoothLike } } }} */ (page);
  const device = await window.navigator.bluetooth.requestDevice({
    filters: [{ services: ["weight_scale"] }],
    optionalServices: ["battery_service"],
  });
  await device.gatt.connect();
  const service = await device.gatt.getPrimaryService("weight_scale");
  return service.getCharacteristic(0x2a9d);
};

describe("the Web Bluetooth layer", () => {
  it("asks once with the full service UUIDs, reads, and hears a value", async () => {
    const page = openPage(CONNECTED);
    const { window, calls } = page;
    const device = await window.navigator.bluetooth.requestDevice({
      filters: [{ services: ["weight_scale"] }],
      optionalServices: ["battery_service"],
    });
    assert.equal(device.id, DEVICE);
    assert.equal(device.name, "Scale");
    assert.deepEqual(plain(calls[0]), {
      method: "bluetooth.pick",
      args: [{ services: [WEIGHT_SCALE], optionalServices: [BATTERY_SERVICE], all: false }],
    });

    await device.gatt.connect();
    assert.equal(device.gatt.connected, true);
    assert.deepEqual(plain(calls[1]), { method: "bluetooth.connect", args: [{ device: DEVICE }] });

    const service = await device.gatt.getPrimaryService("weight_scale");
    assert.equal(service.uuid, WEIGHT_SCALE);
    const characteristic = await service.getCharacteristic(0x2a9d);
    assert.equal(characteristic.uuid, WEIGHT_MEASUREMENT);
    assert.equal(characteristic.properties.read, true);
    assert.equal(characteristic.properties.notify, true);
    assert.equal(characteristic.properties.write, false);

    const value = await characteristic.readValue();
    assert.ok(value instanceof DataView);
    assert.equal(value.byteLength, 4);
    assert.equal(value.getUint8(0), 1);
    assert.equal(value.getUint8(3), 4);

    /** @type {unknown[]} */
    const seen = [];
    characteristic.addEventListener("characteristicvaluechanged", (event) => seen.push(event));
    await characteristic.startNotifications();
    assert.deepEqual(plain(calls.at(-1)), {
      method: "bluetooth.notify",
      args: [{ device: DEVICE, service: WEIGHT_SCALE, characteristic: WEIGHT_MEASUREMENT, on: true }],
    });
    page.emit("bluetooth.value", { device: DEVICE, service: WEIGHT_SCALE, characteristic: WEIGHT_MEASUREMENT, value: base64([9, 8]) });
    assert.equal(seen.length, 1);
    assert.ok(characteristic.value instanceof DataView);
    assert.equal(characteristic.value?.getUint8(0), 9);
    assert.equal(characteristic.value?.getUint8(1), 8);
  });

  it("rejects a cancelled picker, a bad option object and a service outside the grant", async () => {
    const cancelled = openPage({ ...CONNECTED, "bluetooth.pick": () => ({ device: null }) });
    await assert.rejects(
      cancelled.window.navigator.bluetooth.requestDevice({ filters: [{ services: ["weight_scale"] }] }),
      (error) => error instanceof DOMException && error.name === "NotFoundError",
    );

    const none = openPage(CONNECTED);
    await assert.rejects(
      none.window.navigator.bluetooth.requestDevice({}),
      (error) => error instanceof TypeError,
    );

    const page = openPage(CONNECTED);
    const device = await page.window.navigator.bluetooth.requestDevice({ filters: [{ services: ["weight_scale"] }] });
    await device.gatt.connect();
    await assert.rejects(
      device.gatt.getPrimaryService("battery_service"),
      (error) => error instanceof DOMException && error.name === "SecurityError",
    );
  });

  it("answers only granted services, refusing others and not finding a granted one absent", async () => {
    const page = openPage(CONNECTED);
    const device = await page.window.navigator.bluetooth.requestDevice({
      filters: [{ services: ["weight_scale"] }],
      optionalServices: ["battery_service"],
    });
    await device.gatt.connect();
    const services = await device.gatt.getPrimaryServices();
    assert.deepEqual(plain(services.map((service) => service.uuid)), [WEIGHT_SCALE]);
    await assert.rejects(
      device.gatt.getPrimaryService("heart_rate"),
      (error) => error instanceof DOMException && error.name === "SecurityError"
        && error.message === "Origin is not allowed to access the service. Tip: Add the service UUID to 'optionalServices' in requestDevice() options.",
    );
    await assert.rejects(
      device.gatt.getPrimaryService("battery_service"),
      (error) => error instanceof DOMException && error.name === "NotFoundError",
    );
  });

  it("takes getDevices' answered services as the grant", async () => {
    const page = openPage({
      ...CONNECTED,
      "bluetooth.devices": () => [{ id: DEVICE, name: "Scale", connected: false, services: [HEART_RATE] }],
      "bluetooth.connect": () => ({
        ok: true,
        services: [
          { uuid: HEART_RATE, characteristics: [] },
          { uuid: WEIGHT_SCALE, characteristics: [] },
        ],
      }),
    });
    const [device] = await page.window.navigator.bluetooth.getDevices();
    await device.gatt.connect();
    const services = await device.gatt.getPrimaryServices();
    assert.deepEqual(plain(services.map((service) => service.uuid)), [HEART_RATE]);
    await assert.rejects(
      device.gatt.getPrimaryService("weight_scale"),
      (error) => error instanceof DOMException && error.name === "SecurityError",
    );
  });

  it("writes without response as base64 with response false", async () => {
    const page = openPage(CONNECTED);
    const characteristic = await weightCharacteristic(page);
    await characteristic.writeValueWithoutResponse(new Uint8Array([5, 6]));
    assert.deepEqual(plain(page.calls.at(-1)), {
      method: "bluetooth.write",
      args: [{
        device: DEVICE,
        service: WEIGHT_SCALE,
        characteristic: WEIGHT_MEASUREMENT,
        value: base64([5, 6]),
        response: false,
      }],
    });
  });

  it("marks the server disconnected when the backend says so", async () => {
    const page = openPage(CONNECTED);
    const device = await page.window.navigator.bluetooth.requestDevice({ filters: [{ services: ["weight_scale"] }] });
    await device.gatt.connect();
    let fired = 0;
    device.addEventListener("gattserverdisconnected", () => { fired += 1; });
    page.emit("bluetooth.disconnected", { device: DEVICE });
    assert.equal(device.gatt.connected, false);
    assert.equal(fired, 1);
  });

  it("resolves the standard names and UUID forms", () => {
    const { window } = openPage(CONNECTED);
    assert.equal(window.BluetoothUUID.getService("heart_rate"), HEART_RATE);
    assert.equal(window.BluetoothUUID.canonicalUUID(0x180d), HEART_RATE);
    assert.equal(window.BluetoothUUID.getCharacteristic("2A37"), "00002a37-0000-1000-8000-00805f9b34fb");
    assert.equal(window.BluetoothUUID.canonicalUUID("0000180D-0000-1000-8000-00805F9B34FB"), HEART_RATE);
    assert.throws(() => window.BluetoothUUID.getService("no_such_service"), TypeError);
  });
});

describe("the layer's injection", () => {
  it("rides along only for an app that declared bluetooth", () => {
    const origin = "http://notes.apps.localhost:8471/";
    /** @param {unknown[]} scripts @returns {string} */
    const codeOf = (scripts) =>
      String(/** @type {{ js: { code: string } }} */ (scripts[0]).js.code);
    assert.match(codeOf(hostScripts(origin, "token", ["bluetooth"])), /BluetoothUUID/);
    assert.doesNotMatch(codeOf(hostScripts(origin, "token")), /BluetoothUUID/);
    assert.doesNotMatch(codeOf(hostScripts(origin, "token", ["camera"])), /BluetoothUUID/);
  });
});
