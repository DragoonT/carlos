/**
 * @file The words and marks Bluetooth's devices share: the icon for a device's kind and the kind's
 * name, the status bar's shape too.
 */
import { t } from "@lightstart/i18n";

/** @typedef {"headset" | "speaker" | "keyboard" | "mouse" | "watch" | "heart" | "phone" | "computer" | "other"} BluetoothKind */
/** @typedef {{ powered: boolean, connected: boolean }} BluetoothMark */

/** The shell icon for each kind of device. @type {Readonly<Record<string, string>>} */
export const KIND_ICONS = Object.freeze({
  headset: "os-headset",
  speaker: "os-volume",
  keyboard: "os-keyboard",
  mouse: "os-mouse",
  watch: "os-watch",
  heart: "os-heart",
  phone: "os-phone",
  computer: "os-computer",
  other: "os-bluetooth",
});

/**
 * The shell icon that marks a device's kind.
 * @param {string} kind
 * @returns {string}
 */
export const kindIcon = (kind) => KIND_ICONS[kind] ?? KIND_ICONS.other;

/**
 * What a device's kind is called in the current language.
 * @param {string} kind
 * @returns {string}
 */
export const kindName = (kind) => t("bluetooth.kinds." + (KIND_ICONS[kind] === undefined ? "other" : kind));

/**
 * An address without its separators, for comparing a name to an address.
 * @param {string} value
 * @returns {string}
 */
const digitsOf = (value) => value.replace(/[:-]/g, "").toUpperCase();

/**
 * Whether a device has no name: BlueZ's Alias is its address, in colons or dashes, or it has none.
 * @param {{ id: string, name: string }} device
 * @returns {boolean}
 */
export const isUnnamed = (device) => device.name === "" || digitsOf(device.name) === digitsOf(device.id);

/**
 * The end of an address, its last two bytes, as "C2:82".
 * @param {string} id
 * @returns {string}
 */
export const shortAddress = (id) => id.split(/[:-]/).slice(-2).join(":");

/**
 * What an unnamed device is called: "Unnamed device" and the end of its address.
 * @param {{ id: string }} device
 * @returns {string}
 */
export const unnamedName = (device) => t("bluetooth.picker.unnamed") + " · " + shortAddress(device.id);

/**
 * The strongest signal first; a device with no signal last.
 * @template {{ rssi: number | null }} T
 * @param {ReadonlyArray<T>} devices
 * @returns {T[]}
 */
export const bySignal = (devices) => [...devices].sort((left, right) => (right.rssi ?? -999) - (left.rssi ?? -999));
