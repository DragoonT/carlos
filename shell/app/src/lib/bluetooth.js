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
