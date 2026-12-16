/**
 * @file Settings › Hotspot: the device's mirrored hotspot reading and the changes the page asks
 * for (the switch, the name, turning off on its own, mobile data), and the Share and Change sheets,
 * which ask the backend for the password only while they are open and drop it when they close.
 */
import { Controller } from "@lightstart/light/controller/class";
import { computed, signal } from "@lightstart/light/signals";
import { act } from "../lib/actions.js";
import { backend } from "../lib/backend/index.js";
import { hotspotNameError, hotspotPasswordError, makeUpPassword } from "../lib/hotspot.js";
import { messageOf } from "../lib/settings.js";
import device from "./device.js";
/** @import { Hotspot } from "@carlos/models/device.ts" */
/** @typedef {{ kind: "share" | "change", loading: boolean, busy: boolean, password: string, draft: string, error: string }} Sheet */

class HotspotController extends Controller {
  /** The hotspot as the device reports it, null until its first reading. @type {import("@lightstart/light/signals").Computed<Hotspot | null>} */
  state = computed(() => device.now("hotspot"));
  /** Whether this device can share a hotspot at all; true until a reading says otherwise. @type {import("@lightstart/light/signals").Computed<boolean>} */
  present = computed(() => this.state.value?.present !== false);
  /** The Wi-Fi network the phone is on now, "" when it is not connected to one. @type {import("@lightstart/light/signals").Computed<string>} */
  wifiNetwork = computed(() => {
    const wifi = device.now("wifi");
    return wifi !== null && wifi.connected ? wifi.network.trim() : "";
  });
  /** The carrier sharing the data, e.g. "Claro 4G", "" when none is known. @type {import("@lightstart/light/signals").Computed<string>} */
  carrier = computed(() => {
    const mobile = device.now("mobileData");
    const modem = device.now("modem");
    const operator = modem !== null && modem.present ? modem.operator.trim() : "";
    const tech = modem !== null && modem.present ? modem.tech.trim() : "";
    if (operator.length > 0) return tech.length > 0 ? operator + " " + tech : operator;
    return mobile !== null ? mobile.carrier.name.trim() : "";
  });
  /** Whether an action is under way. */
  busy = signal(false);
  /** Why the last action failed, in plain words, shown on the page. */
  error = signal("");
  /** The Share or Change sheet open over the page, or null; closing drops its password. @type {import("@lightstart/light/signals").Signal<Sheet | null>} */
  sheet = signal(/** @type {Sheet | null} */ (null));

  constructor() {
    super("hotspot");
  }

  /** Read the hotspot again when its page opens. @returns {Promise<void>} */
  async enter() {
    this.error.value = "";
    this.closeSheet();
    await device.refresh("hotspot").catch(() => undefined);
  }

  /** Drop an open sheet and a failure when its page closes. */
  leave() {
    this.closeSheet();
    this.error.value = "";
  }

  /**
   * Run one change once at a time, keeping its failure in plain words.
   * @param {() => Promise<unknown>} call
   * @returns {Promise<boolean>}
   */
  async _run(call) {
    if (this.busy.value) return false;
    this.busy.value = true;
    this.error.value = "";
    try {
      await call();
      return true;
    } catch (error) {
      this.error.value = messageOf(error);
      return false;
    } finally {
      this.busy.value = false;
    }
  }

  /** @param {boolean} on @returns {Promise<boolean>} */
  setOn(on) {
    return this._run(() => act("device.setHotspot", { on }));
  }

  /** @param {string} input @returns {Promise<boolean>} */
  async setName(input) {
    const name = input.trim();
    const state = this.state.value;
    if (state === null || name === state.name) return false;
    const problem = hotspotNameError(name);
    if (problem.length > 0) {
      this.error.value = problem;
      return false;
    }
    return this._run(() => act("device.setHotspotConfig", { name, password: "", autoOff: state.autoOff }));
  }

  /** @param {boolean} autoOff @returns {Promise<boolean>} */
  async setAutoOff(autoOff) {
    const state = this.state.value;
    if (state === null || autoOff === state.autoOff) return false;
    return this._run(() => act("device.setHotspotConfig", { name: state.name, password: "", autoOff }));
  }

  /** Turn mobile data on so the hotspot can share it. @returns {Promise<boolean>} */
  turnOnMobileData() {
    return this._run(async () => {
      await act("device.setMobileData", { on: true });
      await device.refresh("hotspot", "mobileData").catch(() => undefined);
    });
  }

  /** Open Share, asking the backend for the password only now. @returns {Promise<void>} */
  async openShare() {
    if (this.sheet.value !== null) return;
    /** @type {Sheet} */
    const sheet = { kind: "share", loading: true, busy: false, password: "", draft: "", error: "" };
    this.sheet.value = sheet;
    try {
      const password = await backend().call.hotspotPassword();
      if (this.sheet.value !== sheet) return;
      this.sheet.value = { ...sheet, loading: false, password };
    } catch (error) {
      if (this.sheet.value !== sheet) return;
      this.sheet.value = { ...sheet, loading: false, error: messageOf(error) };
    }
  }

  /** Open Change, asking the backend for the current password only now. @returns {Promise<void>} */
  async openChange() {
    if (this.sheet.value !== null) return;
    /** @type {Sheet} */
    const sheet = { kind: "change", loading: true, busy: false, password: "", draft: "", error: "" };
    this.sheet.value = sheet;
    try {
      const password = await backend().call.hotspotPassword();
      const current = this.sheet.value;
      if (current === null || current.kind !== "change") return;
      this.sheet.value = { ...current, loading: false, password, draft: current.draft.length > 0 ? current.draft : password };
    } catch (error) {
      const current = this.sheet.value;
      if (current === null || current.kind !== "change") return;
      this.sheet.value = { ...current, loading: false, error: messageOf(error) };
    }
  }

  closeSheet() {
    const sheet = this.sheet.value;
    if (sheet !== null && sheet.busy) return;
    this.sheet.value = null;
  }

  /** @param {string} value */
  setDraft(value) {
    const sheet = this.sheet.value;
    if (sheet === null || sheet.kind !== "change") return;
    this.sheet.value = { ...sheet, draft: value, error: "" };
  }

  makeUp() {
    const sheet = this.sheet.value;
    if (sheet === null || sheet.kind !== "change") return;
    this.sheet.value = { ...sheet, draft: makeUpPassword(), error: "" };
  }

  /** Validate the typed password and save it. @returns {Promise<boolean>} */
  async savePassword() {
    const sheet = this.sheet.value;
    const state = this.state.value;
    if (sheet === null || sheet.kind !== "change" || sheet.busy || sheet.loading || state === null) return false;
    const problem = hotspotPasswordError(sheet.draft);
    if (problem.length > 0) {
      this.sheet.value = { ...sheet, error: problem };
      return false;
    }
    this.sheet.value = { ...sheet, busy: true, error: "" };
    try {
      await act("device.setHotspotConfig", { name: state.name, password: sheet.draft, autoOff: state.autoOff });
      this.sheet.value = null;
      return true;
    } catch (error) {
      const current = this.sheet.value;
      if (current !== null) this.sheet.value = { ...current, busy: false, error: messageOf(error) };
      return false;
    }
  }
}

export default new HotspotController();
