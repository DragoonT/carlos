/**
 * @file The system's Bluetooth as the shell page sees it (docs/bluetooth.md): the state BlueZ
 * keeps, pushed on every change, the pairing question the agent asks, and the actions that change
 * it. The pure parts stay here so Settings, Quick settings and the status bar read one picture;
 * the views only draw it.
 */
import { Controller } from "@lightstart/light/controller/class";
import { t } from "@lightstart/i18n";
import { signal } from "@lightstart/light/signals";
import { backend } from "../lib/backend/index.js";

/** @import { BluetoothAsk, BluetoothChoice, BluetoothDevice, BluetoothResult, BluetoothState, BluetoothStateResult } from "../../../contract.ts" */
/** @import { Signal } from "@lightstart/light/signals" */

/** @param {unknown} error @returns {string} */
const messageOf = (error) => (error instanceof Error ? error.message : String(error));

/**
 * Whether a value is a Bluetooth state the page can draw.
 * @param {unknown} value
 * @returns {value is BluetoothState}
 */
const isState = (value) =>
  typeof value === "object" && value !== null && Array.isArray(/** @type {Record<string, unknown>} */ (value)["devices"]);

/**
 * Whether a value is a pairing question the sheet can answer.
 * @param {unknown} value
 * @returns {value is BluetoothAsk}
 */
const isAsk = (value) =>
  typeof value === "object" && value !== null && typeof (/** @type {Record<string, unknown>} */ (value))["askId"] === "string";

/**
 * Whether a value is an app's Web Bluetooth chooser the picker can show.
 * @param {unknown} value
 * @returns {value is BluetoothChoice}
 */
const isChoice = (value) =>
  typeof value === "object" &&
  value !== null &&
  typeof (/** @type {Record<string, unknown>} */ (value))["promptId"] === "string" &&
  typeof (/** @type {Record<string, unknown>} */ (value))["name"] === "string" &&
  Array.isArray(/** @type {Record<string, unknown>} */ (value)["devices"]);

class Bluetooth extends Controller {
  /** The system's picture: null until the backend's first answer. @type {Signal<BluetoothState | null>} */
  state = signal(/** @type {BluetoothState | null} */ (null));
  /** The pairing question to answer, or null. @type {Signal<BluetoothAsk | null>} */
  ask = signal(/** @type {BluetoothAsk | null} */ (null));
  /** An app's Web Bluetooth chooser waiting for an answer, or null. @type {Signal<BluetoothChoice | null>} */
  choice = signal(/** @type {BluetoothChoice | null} */ (null));
  /** Why the last change failed, in plain words, shown where it was taken. */
  error = signal("");
  /** Why the pairing sheet's answer failed, in plain words. */
  askError = signal("");
  /** Whether Add a device is open (and the scan runs while it is). */
  adding = signal(false);
  /** Whether the unnamed devices under Nearby are shown. */
  unnamedOpen = signal(false);
  /** Whether a change is under way. */
  busy = signal(false);
  /** Whether the pairing call is waiting on the agent's question. */
  pairing = signal(false);
  /** The paired device whose actions are open, "" for none. */
  selected = signal("");
  /** Whether forgetting the selected device is being confirmed. */
  confirmingForget = signal(false);

  constructor() {
    super("bluetooth");
  }

  connected() {
    this.$own(backend().on("bluetoothState", (value) => this._receive(value)));
    this.$own(backend().on("bluetoothAsk", (value) => this._question(value)));
    this.$own(backend().on("bluetoothChoose", (value) => this._choose(value)));
    void this.load();
    return null;
  }

  /** Read the state again. @returns {Promise<void>} */
  async load() {
    try {
      const state = await backend().call.bluetoothState();
      if (isState(state)) this.state.value = state;
    } catch (error) {
      this.error.value = messageOf(error);
    }
  }

  /** The devices BlueZ knows, paired or found while scanning. @returns {BluetoothDevice[]} */
  devices() {
    return this.state.value?.devices ?? [];
  }

  /** The paired devices, connected or not. @returns {BluetoothDevice[]} */
  paired() {
    return this.devices().filter((device) => device.paired);
  }

  /** The devices found while Add a device is open, not yet paired. @returns {BluetoothDevice[]} */
  found() {
    return this.devices().filter((device) => !device.paired);
  }

  /** The paired device whose actions are open, or null. @returns {BluetoothDevice | null} */
  selectedDevice() {
    return this.paired().find((device) => device.id === this.selected.value) ?? null;
  }

  /** Whether the system's Bluetooth is available at all. @returns {boolean} */
  available() {
    return this.state.value?.available === true;
  }

  /** Whether any device is connected. @returns {boolean} */
  anyConnected() {
    return this.devices().some((device) => device.connected);
  }

  /** @param {unknown} value */
  _receive(value) {
    if (!isState(value)) return;
    this.state.value = value;
  }

  /** @param {unknown} value */
  _question(value) {
    if (!isAsk(value)) return;
    this.askError.value = "";
    this.ask.value = value;
  }

  /** @param {unknown} value */
  _choose(value) {
    if (!isChoice(value)) return;
    this.choice.value = value;
  }

  /**
   * Answer the app's chooser with a device id, or with "" when the person cancelled. A chooser that
   * already left the screen is answered once, so a late event cannot pick for it.
   * @param {string} deviceId
   */
  answerChoice(deviceId) {
    const choice = this.choice.value;
    if (choice === null) return;
    this.choice.value = null;
    try {
      backend().call.bluetoothChoose(choice.promptId, deviceId);
    } catch {}
  }

  /** Pick one device for the asking app. @param {string} id */
  choose(id) {
    this.answerChoice(id);
  }

  /** Close the picker without a device. */
  cancelChoice() {
    this.answerChoice("");
  }

  /** @param {unknown} result @returns {boolean} */
  _apply(result) {
    if (typeof result !== "object" || result === null) return true;
    const answer = /** @type {BluetoothResult & Partial<BluetoothStateResult>} */ (result);
    if (answer.state !== undefined && isState(answer.state)) this.state.value = answer.state;
    if (answer.ok === false) {
      this.error.value = typeof answer.reason === "string" && answer.reason.length > 0 ? answer.reason : t("bluetooth.errors.failed");
      return false;
    }
    return true;
  }

  /**
   * Run one change, once at a time, keeping its failure in plain words.
   * @param {() => Promise<BluetoothResult | BluetoothStateResult>} call
   * @returns {Promise<boolean>}
   */
  async _change(call) {
    if (this.busy.value) return false;
    this.busy.value = true;
    this.error.value = "";
    try {
      return this._apply(await call());
    } catch (error) {
      this.error.value = messageOf(error);
      return false;
    } finally {
      this.busy.value = false;
    }
  }

  /** @param {boolean} on @returns {Promise<boolean>} */
  setPowered(on) {
    return this._change(() => backend().call.bluetoothSetPowered(on));
  }

  /** @param {string} name @returns {Promise<boolean>} */
  setName(name) {
    const value = name.trim();
    if (value.length === 0 || value === this.state.value?.name) return Promise.resolve(true);
    return this._change(() => backend().call.bluetoothSetName(value));
  }

  /** Open Add a device and start the scan. @returns {Promise<boolean>} */
  openAdd() {
    this.adding.value = true;
    this.unnamedOpen.value = false;
    return this._change(() => backend().call.bluetoothScan(true));
  }

  /** Show or hide the unnamed devices under Nearby. */
  toggleUnnamed() {
    this.unnamedOpen.value = !this.unnamedOpen.value;
  }

  /** Leave Add a device and stop the scan. @returns {Promise<boolean>} */
  closeAdd() {
    this.adding.value = false;
    this.unnamedOpen.value = false;
    return this._change(() => backend().call.bluetoothScan(false));
  }

  /** Stop the scan quietly when the page closes. @returns {Promise<void>} */
  async leave() {
    this.adding.value = false;
    this.unnamedOpen.value = false;
    this.selected.value = "";
    this.confirmingForget.value = false;
    this.choice.value = null;
    if (this.state.value?.scanning !== true) return;
    try {
      const result = await backend().call.bluetoothScan(false);
      this._apply(result);
    } catch {}
  }

  /** Pair a device found while scanning; the agent's question opens the sheet. @param {string} id @returns {Promise<boolean>} */
  async pair(id) {
    if (this.pairing.value) return false;
    this.pairing.value = true;
    this.error.value = "";
    try {
      return this._apply(await backend().call.bluetoothPair(id));
    } catch (error) {
      this.error.value = messageOf(error);
      return false;
    } finally {
      this.pairing.value = false;
    }
  }

  /** @param {string} id */
  openDevice(id) {
    this.selected.value = id;
    this.confirmingForget.value = false;
    this.error.value = "";
  }

  closeDevice() {
    this.selected.value = "";
    this.confirmingForget.value = false;
  }

  /** Connect the paired device whose actions are open. @returns {Promise<boolean>} */
  connectSelected() {
    const id = this.selected.value;
    if (id.length === 0) return Promise.resolve(false);
    return this._change(() => backend().call.bluetoothConnect(id));
  }

  /** Disconnect the paired device whose actions are open. @returns {Promise<boolean>} */
  disconnectSelected() {
    const id = this.selected.value;
    if (id.length === 0) return Promise.resolve(false);
    return this._change(() => backend().call.bluetoothDisconnect(id));
  }

  askForget() {
    this.confirmingForget.value = true;
  }

  cancelForget() {
    this.confirmingForget.value = false;
  }

  /** Forget the selected device after the confirmation. @returns {Promise<boolean>} */
  async forgetSelected() {
    const id = this.selected.value;
    if (id.length === 0) return false;
    const ok = await this._change(() => backend().call.bluetoothForget(id));
    if (ok) this.closeDevice();
    return ok;
  }

  /**
   * Answer the pairing question; a missing PIN is empty.
   * @param {boolean} accept
   * @param {string} [pin]
   * @returns {Promise<void>}
   */
  async answer(accept, pin) {
    const ask = this.ask.value;
    if (ask === null) return;
    this.askError.value = "";
    try {
      await backend().call.bluetoothAnswer(ask.askId, accept, pin);
      if (this.ask.value?.askId === ask.askId) this.ask.value = null;
    } catch (error) {
      this.askError.value = messageOf(error);
    }
  }

  /** Closing the sheet answers no. @returns {Promise<void>} */
  closeAsk() {
    return this.answer(false);
  }
}

export default new Bluetooth();
