/**
 * @file The hotspot's words and checks away from the page: the easy-to-say words a made-up
 * password is built from, the password and name rules, the Wi-Fi code Share draws, and the lines
 * the Settings list, the Network page and the hotspot page share.
 */
import { t } from "@lightstart/i18n";
import { formatCount, clockText, localeOf } from "./locale.js";
import { formatMemory } from "./switcher.js";
/** @import { Hotspot, HotspotClient } from "@carlos/models/device.ts" */

/** Common, easy-to-say lowercase words for a made-up password. */
export const HOTSPOT_WORDS = Object.freeze([
  "apple", "apricot", "arrow", "atlas", "autumn", "badge", "banana", "basket", "beach", "beacon",
  "bear", "beaver", "bell", "berry", "bicycle", "bird", "biscuit", "blue", "boat", "book",
  "bottle", "bread", "breeze", "bridge", "broom", "brush", "bucket", "butter", "button", "cabin",
  "cactus", "cake", "camel", "candle", "canoe", "canvas", "carpet", "carrot", "castle", "cedar",
  "chair", "cheese", "cherry", "chess", "chicken", "circle", "city", "clay", "cliff", "clock",
  "cloud", "clover", "coast", "coffee", "comet", "cookie", "copper", "coral", "cotton", "crate",
  "cream", "creek", "crown", "crystal", "cup", "curtain", "daisy", "dance", "dawn", "desert",
  "desk", "diamond", "dolphin", "donkey", "door", "dragon", "drum", "duck", "dune", "eagle",
  "earth", "ember", "emerald", "engine", "evening", "falcon", "farm", "feather", "fence", "field",
  "fig", "finch", "fire", "fish", "flag", "flame", "flute", "forest", "fountain", "fox",
  "frog", "fruit", "garden", "gate", "ginger", "globe", "gold", "goose", "grape", "grass",
  "green", "guitar", "harbor", "hazel", "heart", "hedge", "helmet", "hill", "honey", "horse",
  "house", "island", "ivory", "jade", "jasmine", "jelly", "jewel", "jungle", "kettle", "key",
  "kite", "kitten", "ladder", "lake", "lamp", "lantern", "lemon", "letter", "lilac", "lily",
  "linen", "lion", "lisbon", "lobster", "lotus", "maple", "marble", "market", "meadow", "melon",
  "metal", "mint", "mirror", "monkey", "moon", "morning", "moss", "mountain", "mouse", "mushroom",
  "music", "navy", "nest", "night", "north", "nut", "oak", "ocean", "olive", "onion",
  "orange", "orchid", "otter", "owl", "oyster", "paddle", "paper", "parrot", "peach", "pearl",
  "pebble", "pencil", "pepper", "petal", "piano", "pigeon", "pine", "planet", "plum", "pocket",
  "pond", "poppy", "potato", "pouch", "prism", "pumpkin", "puppy", "purple", "quartz", "quilt",
  "rabbit", "rain", "rainbow", "river", "robin", "rocket", "rose", "ruby", "saddle", "sail",
  "salmon", "sand", "scarlet", "school", "seed", "shadow", "shell", "ship", "shoe", "silver",
  "sky", "slate", "snow", "sparrow", "spoon", "spring", "spruce", "square", "stable", "star",
  "stone", "storm", "straw", "stream", "string", "sugar", "summer", "sun", "sunset", "swan",
  "sweet", "table", "tangerine", "teapot", "tent", "tiger", "toast", "tower", "toy", "train",
  "tree", "triangle", "tulip", "turtle", "valley", "vanilla", "velvet", "village", "violet", "walnut",
  "water", "wave", "whale", "wheat", "willow", "window", "winter", "wolf", "wood", "yellow",
  "zebra", "zephyr",
]);

/** A source of random values into the array it is given. @typedef {(array: Uint32Array) => void} RandomSource */

/**
 * A number from 0 to `max - 1`, without a bias.
 * @param {number} max
 * @param {RandomSource} randomValues
 * @returns {number}
 */
const randomInt = (max, randomValues) => {
  const limit = Math.floor(0x100000000 / max) * max;
  const array = new Uint32Array(1);
  for (;;) {
    randomValues(array);
    if (array[0] < limit) return array[0] % max;
  }
};

/**
 * An easy-to-say password: three different words and two digits, joined by "-".
 * @param {RandomSource} [randomValues]
 * @returns {string}
 */
export const makeUpPassword = (randomValues = (array) => {
  crypto.getRandomValues(/** @type {Uint32Array<ArrayBuffer>} */ (array));
}) => {
  const length = HOTSPOT_WORDS.length;
  const first = randomInt(length, randomValues);
  let second = randomInt(length, randomValues);
  if (second === first) second = (first + 1) % length;
  let third = randomInt(length, randomValues);
  if (third === first || third === second) third = (first + 2) % length;
  const digits = 10 + randomInt(90, randomValues);
  return [HOTSPOT_WORDS[first], HOTSPOT_WORDS[second], HOTSPOT_WORDS[third], String(digits)].join("-");
};

/**
 * Why a password cannot be used, or "" when it can: 8 to 63 printable ASCII characters.
 * @param {string} password
 * @returns {string}
 */
export const hotspotPasswordError = (password) => {
  if (password.length < 8 || password.length > 63) return t("settings.hotspot.passwordLength");
  for (let at = 0; at < password.length; at += 1) {
    const code = password.charCodeAt(at);
    if (code < 0x20 || code > 0x7e) return t("settings.hotspot.passwordAscii");
  }
  return "";
};

/**
 * Why a name cannot be used, or "" when it can: 1 to 32 bytes of UTF-8 and not blank.
 * @param {string} name
 * @returns {string}
 */
export const hotspotNameError = (name) => {
  const bytes = new TextEncoder().encode(name).length;
  if (bytes < 1 || bytes > 32 || name.trim().length === 0) return t("settings.hotspot.nameError");
  return "";
};

/**
 * The characters a Wi-Fi code escapes with a backslash.
 * @param {string} value
 * @returns {string}
 */
const escapeWifi = (value) => value.replace(/([\\;,:"])/g, "\\$1");

/**
 * The Wi-Fi code a phone's camera reads to join the hotspot.
 * @param {string} name
 * @param {string} password
 * @returns {string}
 */
export const wifiQrValue = (name, password) => `WIFI:T:WPA;S:${escapeWifi(name)};P:${escapeWifi(password)};;`;

/**
 * The last two bytes of a hardware address, upper-case, as "2B:7E".
 * @param {string} mac
 * @returns {string}
 */
export const shortMac = (mac) => mac.split(/[:-]/).filter((part) => part.length > 0).slice(-2).join(":").toUpperCase();

/**
 * A joined device's name, or "Unnamed device · ends 2B:7E" when it gave none.
 * @param {HotspotClient} client
 * @returns {string}
 */
export const hotspotClientName = (client) =>
  client.name.trim().length > 0 ? client.name : t("settings.hotspot.unnamedDevice", { address: shortMac(client.mac) });

/**
 * What a joined device has used and when it joined.
 * @param {HotspotClient} client
 * @returns {string}
 */
export const hotspotClientHint = (client) =>
  t("settings.hotspot.clientHint", {
    size: formatMemory(client.bytes) || "0 MB",
    time: clockText(new Date(client.since)),
  });

/**
 * The joined devices as a list in the interface's language.
 * @param {HotspotClient[]} clients
 * @returns {string}
 */
export const clientList = (clients) => new Intl.ListFormat(localeOf(), { style: "long", type: "conjunction" }).format(clients.map(hotspotClientName));

/**
 * The sentence saying which devices a new password disconnects.
 * @param {HotspotClient[]} clients
 * @returns {string}
 */
export const hotspotDisconnectText = (clients) => t("settings.hotspot.disconnect", { devices: clientList(clients) });

/**
 * The count of joined devices as words.
 * @param {number} count
 * @returns {string}
 */
const clientsText = (count) => {
  if (count <= 0) return t("settings.hotspot.nobodyYetShort");
  if (count === 1) return t("settings.hotspot.deviceCount");
  return t("settings.hotspot.devicesCount", { count: formatCount(count) });
};

/**
 * The switch's caption while it is not blocked by missing mobile data: on with who is joined, or off.
 * @param {Hotspot} state
 * @param {string} carrier
 * @returns {string}
 */
export const hotspotCaption = (state, carrier) => {
  if (state.problem === "no-mobile-data") return t("settings.hotspot.needsMobileData");
  if (state.problem === "no-sim") return t("settings.hotspot.noSim");
  if (!state.on) return t("settings.hotspot.off");
  const detail = clientsText(state.clients.length);
  const name = carrier.trim();
  return name.length > 0
    ? t("settings.hotspot.onSharing", { carrier: name, detail })
    : t("settings.hotspot.onOnly", { detail });
};

/**
 * The short state the Settings list and the Network page show: "On · 2 devices" or "Off".
 * @param {Hotspot} state
 * @returns {string}
 */
export const hotspotValue = (state) => {
  if (!state.on) return t("settings.hotspot.off");
  const count = state.clients.length;
  const detail = count <= 0 ? t("settings.hotspot.nobodyYetShort") : count === 1 ? t("settings.hotspot.deviceCount") : t("settings.hotspot.devicesCount", { count: formatCount(count) });
  return t("settings.hotspot.valueOn", { detail });
};
