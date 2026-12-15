/**
 * @file Fitness in the shell: the Bluetooth picker another app asks for, the narrowed access sheet
 * for the shared record, Settings' own page state, and the workout announcement that wakes the
 * screen with one short vibration. The pure pieces are in `lib/fitness.js`; the views draw them.
 */
import { Controller } from "@lightstart/light/controller/class";
import { t } from "@lightstart/i18n";
import { effect, signal } from "@lightstart/light/signals";
import { act } from "../lib/actions.js";
import { backend } from "../lib/backend/index.js";
import {
  HEART_SCAN_SECONDS,
  STEPS_FIELD,
  defaultSwitches,
  heartDeviceName,
  kindsFromSwitches,
  lastAnnouncement,
  sinceFor,
  switchesFromKinds,
} from "../lib/fitness.js";
import { scopedAfter, scopeOf } from "../lib/permissions.js";
import count from "../models/count.js";
import day from "../models/day.js";
import pulse from "../models/pulse.js";
import route from "../models/route.js";
import workout from "../models/workout.js";
import apps from "./apps.js";
import device from "./device.js";
import permissions from "./permissions.js";
import power from "./power.js";
import preferences from "./preferences.js";

/** @import { HeartDevice, Installed } from "../../../backend/contract.ts" */
/** @import { Kept } from "../lib/permissions.js" */

/**
 * @typedef {{ app: string, appName: string }} HeartRequest
 * @typedef {{ id: string, name: string }} PickedDevice
 * @typedef {{ device: PickedDevice | null }} PickAnswer
 * @typedef {{ key: string, permission: string, kinds: Record<string, boolean>, earlier: boolean }} Access
 */

/**
 * @param {unknown} value
 * @returns {unknown[]}
 */
const listOf = (value) => (Array.isArray(value) ? value : []);

/** @param {unknown} error @returns {string} */
const messageOf = (error) => (error instanceof Error ? error.message : String(error));

class Fitness extends Controller {
  /** The picker on screen, or null. @type {import("@lightstart/light/signals").Signal<HeartRequest | null>} */
  heartRequest = signal(/** @type {HeartRequest | null} */ (null));
  /** The sensors a scan has found so far. @type {import("@lightstart/light/signals").Signal<HeartDevice[]>} */
  heartDevices = signal(/** @type {HeartDevice[]} */ ([]));
  /** The chosen sensor's id, "" until one is picked. */
  heartSelected = signal("");
  /** Whether a scan is under way. */
  heartScanning = signal(false);
  /** Whether the chosen sensor is being connected. */
  heartPairing = signal(false);
  /** A failed connection, in plain words. */
  heartError = signal("");

  /** The access sheet's switches, rebuilt for each fresh prompt. @type {import("@lightstart/light/signals").Signal<Access | null>} */
  access = signal(/** @type {Access | null} */ (null));

  /** Settings › Privacy › Fitness: the app whose page is open, "" for the list. */
  openApp = signal("");
  deleteOpen = signal(false);
  deleting = signal(false);
  deleteError = signal("");

  /** @type {{ request: HeartRequest, resolve: (answer: PickAnswer) => void } | null} */
  _heart = null;
  /** @type {Array<{ request: HeartRequest, resolve: (answer: PickAnswer) => void }>} */
  _heartQueue = [];
  /** @type {string} */
  _accessKey = "";

  constructor() {
    super("fitness");
  }

  connected() {
    this.$own(backend().on("workoutAnnounce", (value) => this.announce(value)));
    this.$own(backend().on("heartDevices", (value) => this._found(listOf(value))));
    const access = effect(() => {
      const prompt = permissions.prompt.value;
      const key = prompt === null ? "" : prompt.key + "\u0000" + prompt.permission.id;
      if (key === this._accessKey) return;
      this._accessKey = key;
      const fitness = prompt !== null && (prompt.permission.id === "fitness:read" || prompt.permission.id === "fitness:write");
      this.access.value = prompt === null || !fitness
        ? null
        : { key, permission: prompt.permission.id, kinds: defaultSwitches(prompt.permission.id), earlier: false };
    });
    this.$own(() => access.dispose());
    return null;
  }

  /**
   * A line a workout asks the lock to show: keep it for the lock, wake the screen and give one short
   * vibration.
   * @param {unknown} value
   * @returns {void}
   */
  announce(value) {
    if (typeof value !== "object" || value === null) return;
    const text = /** @type {Record<string, unknown>} */ (value)["text"];
    if (typeof text !== "string" || text.trim().length === 0) return;
    lastAnnouncement.value = text;
    power.wake();
    void device.vibrate("tap");
  }

  /**
   * Show the Bluetooth picker for an app and resolve the sensor it picked, or null when the person
   * cancelled.
   * @param {string} app
   * @param {string} appName
   * @returns {Promise<PickAnswer>}
   */
  pickHeart(app, appName) {
    return new Promise((resolve) => {
      const request = { app, appName };
      if (this._heart === null) this._startHeart(request, resolve);
      else this._heartQueue.push({ request, resolve });
    });
  }

  /** @param {HeartRequest} request @param {(answer: PickAnswer) => void} resolve */
  _startHeart(request, resolve) {
    this._heart = { request, resolve };
    this.heartRequest.value = request;
    this.heartDevices.value = [];
    this.heartSelected.value = "";
    this.heartError.value = "";
    this.heartPairing.value = false;
    this._scan();
  }

  _scan() {
    const entry = this._heart;
    if (entry === null) return;
    this.heartScanning.value = true;
    this.heartDevices.value = [];
    this.heartSelected.value = "";
    this.heartError.value = "";
    backend().call.heartScan(HEART_SCAN_SECONDS).then((found) => {
      if (this._heart !== entry) return;
      this.heartScanning.value = false;
      this.heartDevices.value = listOf(found).filter((value) => typeof value === "object" && value !== null).map((value) => /** @type {HeartDevice} */ (value));
      const first = this.heartDevices.value[0];
      if (this.heartSelected.value.length === 0 && first !== undefined) this.heartSelected.value = first.id;
    }).catch((error) => {
      if (this._heart !== entry) return;
      this.heartScanning.value = false;
      this.heartError.value = messageOf(error);
    });
  }

  /** @param {unknown[]} value */
  _found(value) {
    if (this._heart === null) return;
    const devices = value.filter((entry) => typeof entry === "object" && entry !== null).map((entry) => /** @type {HeartDevice} */ (entry));
    this.heartDevices.value = devices;
    const first = devices[0];
    if (this.heartSelected.value.length === 0 && first !== undefined) this.heartSelected.value = first.id;
  }

  /** Scan again for sensors nearby. */
  scanAgain() {
    this._scan();
  }

  /** @param {string} id */
  selectHeart(id) {
    this.heartSelected.value = id;
  }

  /** The chosen sensor's name, or "" when there is none. @returns {string} */
  selectedHeartName() {
    const device = this.heartDevices.value.find((entry) => entry.id === this.heartSelected.value);
    return device === undefined ? "" : heartDeviceName(device);
  }

  /** Connect the chosen sensor and answer the asking app with it. */
  async pairHeart() {
    const entry = this._heart;
    if (entry === null || this.heartPairing.value) return;
    const id = this.heartSelected.value;
    const found = this.heartDevices.value.find((device) => device.id === id);
    if (found === undefined) return;
    this.heartPairing.value = true;
    this.heartError.value = "";
    try {
      const answer = await backend().call.heartConnect(entry.request.app, id);
      if (this._heart !== entry) return;
      if (answer.ok !== true) {
        this.heartPairing.value = false;
        this.heartError.value = answer.reason.length > 0 ? answer.reason : "the sensor did not connect";
        return;
      }
      this._finishHeart(entry, { device: { id: found.id, name: heartDeviceName(found) || t("fitness.picker.unknown") } });
    } catch (error) {
      if (this._heart !== entry) return;
      this.heartPairing.value = false;
      this.heartError.value = messageOf(error);
    }
  }

  /** Close the picker with no sensor. */
  cancelHeart() {
    const entry = this._heart;
    if (entry === null) return;
    this._finishHeart(entry, { device: null });
  }

  /** @param {{ request: HeartRequest, resolve: (answer: PickAnswer) => void }} entry @param {PickAnswer} answer */
  _finishHeart(entry, answer) {
    if (this._heart === entry) {
      this._heart = null;
      this.heartRequest.value = null;
      this.heartPairing.value = false;
      const next = this._heartQueue.shift();
      if (next !== undefined) this._startHeart(next.request, next.resolve);
    }
    entry.resolve(answer);
  }

  /** @param {string} id @param {boolean} on */
  setAccessSwitch(id, on) {
    const access = this.access.value;
    if (access === null) return;
    this.access.value = { ...access, kinds: { ...access.kinds, [id]: on } };
  }

  /** @param {boolean} earlier */
  setAccessEarlier(earlier) {
    const access = this.access.value;
    if (access === null) return;
    this.access.value = { ...access, earlier };
  }

  /** Allow the access sheet's kinds, recording the narrowed grant. */
  allowAccess() {
    const access = this.access.value;
    if (access === null) return;
    const kinds = kindsFromSwitches(access.kinds, access.permission);
    return permissions.answerFitness("allow", kinds, sinceFor(access.earlier, Date.now()));
  }

  /** @param {string} id */
  openAppPage(id) {
    this.openApp.value = id;
    this.deleteOpen.value = false;
    this.deleteError.value = "";
  }

  closeAppPage() {
    this.openApp.value = "";
  }

  /**
   * Turn one kind of the access sheet's switches on or off for an app, keeping its grant.
   * @param {string} id
   * @param {string} permission
   * @param {string} switchId
   * @param {boolean} on
   * @returns {Promise<void>}
   */
  async toggleScope(id, permission, switchId, on) {
    const record = this._record(id);
    if (record === null) return;
    const kept = scopeOf(/** @type {Kept} */ (/** @type {unknown} */ (record)), permission);
    const switches = switchesFromKinds(kept.kinds, permission);
    switches[switchId] = on;
    const kinds = kindsFromSwitches(switches, permission);
    const next = scopedAfter({ granted: record.granted, refused: record.refused, scopes: /** @type {Kept} */ (/** @type {unknown} */ (record)).scopes }, permission, kinds, kept.since);
    await this._keep(record, next);
  }

  /**
   * Allow or refuse all-day steps for an app, through the broker.
   * @param {string} id
   * @param {boolean} on
   * @returns {Promise<void>}
   */
  async toggleStepsAccess(id, on) {
    await permissions.set("app:" + id, "activity:read", on ? "allow" : "refuse");
  }

  /**
   * Take every fitness permission back from an app.
   * @param {string} id
   * @returns {Promise<void>}
   */
  async removeAccess(id) {
    const record = this._record(id);
    if (record === null) return;
    for (const permission of ["fitness:read", "fitness:write", "activity:read"])
      if (record.uses.includes(permission) || record.granted.includes(permission) || record.refused.includes(permission))
        await permissions.set("app:" + id, permission, "refuse");
    this.closeAppPage();
  }

  /** Ask before deleting the whole shared record. */
  confirmDelete() {
    this.deleteError.value = "";
    this.deleteOpen.value = true;
  }

  cancelDelete() {
    if (this.deleting.value) return;
    this.deleteOpen.value = false;
  }

  /** Delete every row of the five models that make the shared record. */
  async deleteRecord() {
    if (this.deleting.value) return;
    this.deleting.value = true;
    this.deleteError.value = "";
    try {
      for (const model of [workout, route, day, pulse, count]) await model.removeAll({});
      this.deleteOpen.value = false;
    } catch (error) {
      this.deleteError.value = messageOf(error);
    } finally {
      this.deleting.value = false;
    }
  }

  /** @param {boolean} on */
  setSteps(on) {
    return preferences.save(/** @type {Partial<import("../models/setting.js").Setting>} */ (/** @type {unknown} */ ({ [STEPS_FIELD]: on })));
  }

  /** @param {string} id @returns {Installed | null} */
  _record(id) {
    return apps.byId(id);
  }

  /** @param {Installed} record @param {Kept} kept */
  async _keep(record, kept) {
    await act("apps.update", {
      id: record.id,
      choice: /** @type {Record<string, unknown>} */ ({
        granted: kept.granted,
        refused: kept.refused,
        scopes: kept.scopes,
        start: record.start,
        notifications: record.notifications,
      }),
    });
  }
}

const fitness = new Fitness();

/**
 * Show the system's Bluetooth picker over the asking app and resolve the sensor the person paired,
 * or `{ device: null }` when they cancelled.
 * @param {string} app
 * @param {string} appName
 * @returns {Promise<PickAnswer>}
 */
export const pickHeartSheet = (app, appName) => fitness.pickHeart(app, appName);

export default fitness;
