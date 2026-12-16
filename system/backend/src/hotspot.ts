/**
 * @file The Wi-Fi hotspot through NetworkManager's shared mode: one `carlos-hotspot` profile on
 * the Wi-Fi device, its name and password kept in carlOS's own private state file, and its
 * clients read from `iw` and named from NetworkManager's dnsmasq leases or reverse DNS. Every outside reach is a field (the
 * command runner, the file readers, the clock), so tests run it against fakes.
 *
 * The password never goes on a command line: it is written to nmcli's stdin at activation and is
 * never saved by NetworkManager (`psk-flags 2`). Names, passwords, MACs and hostnames are private
 * and never logged.
 */
import { randomBytes } from "node:crypto";
import { readFileSync } from "node:fs";
import type { Hotspot as HotspotReading, HotspotClient, MobileData } from "@carlos/models/device.ts";
import { recordOf } from "../host/check.ts";
import { readJson, writeJson } from "../host/json-file.ts";
import { run, type RunResult, type Runner } from "../host/run.ts";
import type { Network } from "./network.ts";

export type Run = Runner;

/** The one NetworkManager profile the hotspot uses. */
const PROFILE = "carlos-hotspot";

/** Ten minutes with nobody joined turns the hotspot off when auto-off is on. */
export const AUTO_OFF_MS = 10 * 60 * 1000;

/** How long a failed probe waits before looking for the Wi-Fi device or modem again. */
export const PROBE_RETRY_MS = 5 * 60 * 1000;

/** How long an unnamed station waits before another reverse-DNS lookup. */
export const NAME_RETRY_MS = 2 * 60 * 1000;

/** How long a reverse-DNS lookup may take. */
const LOOKUP_TIMEOUT_MS = 3000;

/** NetworkManager's shared-mode default gateway address. */
const DEFAULT_GATEWAY = "10.42.0.1";

const DEFAULT_CONFIG_FILE = "/var/lib/carlos/hotspot.json";
const LEASES_DIR = "/var/lib/NetworkManager";

/** Common, easy-to-say lowercase words for the default password. */
export const HOTSPOT_WORDS = [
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
];

export interface HotspotConfig {
  name: string;
  password: string;
  autoOff: boolean;
}

export interface HotspotOptions {
  run?: Run;
  /** The network module, for the modem, SIM and mobile data state. */
  network?: Network;
  /** The mobile data reading; tests inject one instead of a Network. */
  mobileData?: () => Promise<MobileData>;
  /** Where the config JSON lives, written privately (0600). */
  configFile?: string;
  /** Milliseconds since the epoch; tests drive the auto-off timer with it. */
  clock?: () => number;
  /** Reads a text file's whole contents; "" when it cannot. */
  readFile?: (path: string) => string;
  /** Reads the config JSON; tests inject one instead of the filesystem. */
  readConfig?: (path: string) => unknown;
  /** Writes the config JSON; the default writes it 0600. */
  writeConfig?: (path: string, value: unknown) => void;
}

const defaultRun: Run = (command, args, options) =>
  run(command, args, {
    timeoutMs: options?.timeoutMs ?? 20000,
    stdin: options?.stdin,
    env: options?.env,
    cwd: options?.cwd,
  });

const defaultReadFile = (path: string): string => {
  try {
    return readFileSync(path, "utf8");
  } catch {
    return "";
  }
};

const defaultWriteConfig = (path: string, value: unknown): void => {
  writeJson(path, value, 0o600);
};

const absentMobile = (): MobileData => ({
  present: false,
  on: false,
  problem: "",
  carrier: { name: "", code: "" },
  apn: { mode: "auto", name: "", username: "", hasPassword: false, ipType: "" },
});

export const absentHotspot = (): HotspotReading => ({
  present: false,
  on: false,
  problem: "",
  name: "",
  autoOff: true,
  clients: [],
});

/** One nmcli terse line's fields: ':' splits, a backslash keeps the next character literal. */
const terseFields = (line: string): string[] => {
  const fields: string[] = [];
  let field = "";
  for (let at = 0; at < line.length; at += 1) {
    const char = line[at];
    if (char === "\\" && at + 1 < line.length) {
      field += line[at + 1];
      at += 1;
    } else if (char === ":") {
      fields.push(field);
      field = "";
    } else field += char;
  }
  fields.push(field);
  return fields;
};

const answer = (result: RunResult): string => (result.stderr.length > 0 ? result.stderr : result.stdout);

/** A start failure in plain words, never echoing the output (which may hold private names). */
export const startError = (result: RunResult): string => {
  const text = answer(result).toLowerCase();
  if (/not authorized|permission denied|insufficient privileges|not allowed/.test(text)) return "Not allowed to start the hotspot";
  if (/no wi-fi device|no such device|device .* not found|unknown connection|not running/.test(text)) return "Wi-Fi is not available";
  if (/secret|password|psk|802\.1x|authentication/.test(text)) return "The hotspot password was not accepted";
  if (/timed out|timeout|did not answer/.test(text)) return "The hotspot did not start in time";
  if (/ip configuration|could not be reserved|dhcp|shared/.test(text)) return "The hotspot could not share the connection";
  return "Could not start the hotspot";
};

/** Validate a hotspot name: 1 to 32 bytes of UTF-8 and not blank. */
export const validateHotspotName = (name: unknown): string => {
  if (typeof name !== "string") throw new Error("The hotspot name is text");
  const bytes = Buffer.byteLength(name, "utf8");
  if (bytes < 1 || bytes > 32) throw new Error("The hotspot name must be 1 to 32 bytes");
  if (name.trim().length === 0) throw new Error("The hotspot name cannot be blank");
  return name;
};

/** Validate a hotspot password: "" keeps the current one; otherwise 8 to 63 printable ASCII characters. */
export const validateHotspotPassword = (password: unknown): string => {
  if (typeof password !== "string") throw new Error("The hotspot password is text");
  if (password.length === 0) return "";
  if (password.length < 8 || password.length > 63) throw new Error("The hotspot password must be 8 to 63 characters");
  for (let at = 0; at < password.length; at += 1) {
    const code = password.charCodeAt(at);
    if (code < 0x20 || code > 0x7e) throw new Error("The hotspot password must be printable ASCII");
  }
  return password;
};

export interface Station {
  mac: string;
  rx: number;
  tx: number;
  connectedSeconds: number;
}

/** Parse `iw dev <dev> station dump` into one entry per station. */
export const parseStationDump = (text: string): Station[] => {
  const stations: Station[] = [];
  let current: Station | null = null;
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (line.length === 0) continue;
    const head = /^Station\s+([0-9a-fA-F:]+)\s+\(on\s+/.exec(line);
    if (head !== null) {
      if (current !== null) stations.push(current);
      current = { mac: (head[1] ?? "").toLowerCase(), rx: 0, tx: 0, connectedSeconds: 0 };
      continue;
    }
    if (current === null) continue;
    const rx = /^rx bytes:\s*(\d+)/i.exec(line);
    if (rx !== null) {
      current.rx = Number(rx[1]);
      continue;
    }
    const tx = /^tx bytes:\s*(\d+)/i.exec(line);
    if (tx !== null) {
      current.tx = Number(tx[1]);
      continue;
    }
    const connected = /^connected time:\s*(\d+)\s*seconds?/i.exec(line);
    if (connected !== null) current.connectedSeconds = Number(connected[1]);
  }
  if (current !== null) stations.push(current);
  return stations;
};

/** Parse NetworkManager's dnsmasq leases into client names by lower-case MAC; "*" is no name. */
export const parseLeases = (text: string): Map<string, string> => {
  const names = new Map<string, string>();
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (line.length === 0 || line.startsWith("#")) continue;
    const fields = line.split(/\s+/);
    if (fields.length < 4) continue;
    const mac = (fields[1] ?? "").toLowerCase();
    if (mac.length === 0) continue;
    const host = fields[3] ?? "";
    const name = host === "*" ? "" : host;
    const previous = names.get(mac);
    if (name.length > 0 || previous === undefined) names.set(mac, name);
  }
  return names;
};

/** Parse `ip neigh show dev <dev>` into IPv4 addresses by lower-case MAC; skip lines without lladdr. */
export const parseNeighbours = (text: string): Map<string, string> => {
  const addresses = new Map<string, string>();
  for (const raw of text.split("\n")) {
    const fields = raw.trim().split(/\s+/);
    const ip = fields[0] ?? "";
    if (!/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(ip)) continue;
    const at = fields.indexOf("lladdr");
    if (at < 0) continue;
    const mac = (fields[at + 1] ?? "").toLowerCase();
    if (!/^[0-9a-f]{2}(:[0-9a-f]{2}){5}$/.test(mac)) continue;
    const state = fields[at + 2] ?? "";
    if (state === "FAILED" || state === "INCOMPLETE") continue;
    addresses.set(mac, ip);
  }
  return addresses;
};

/** Parse the hotspot device's own IPv4 from `ip -4 addr show dev <dev>`; "" when absent. */
export const parseGateway = (text: string): string => {
  for (const raw of text.split("\n")) {
    const match = /^\s*inet\s+(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})\/\d+/.exec(raw);
    if (match !== null) return match[1] ?? "";
  }
  return "";
};

/** Parse the first host label from dnsmasq's reverse-DNS answer (`name = Host.lan.` gives `Host`). */
export const parseReverseName = (text: string): string => {
  for (const raw of text.split("\n")) {
    const match = /\bname\s*=\s*(\S+)/i.exec(raw);
    if (match === null) continue;
    const full = (match[1] ?? "").replace(/\.+$/, "");
    const label = full.split(".")[0] ?? "";
    if (label.length > 0) return label;
  }
  return "";
};

/** Whether `iw list` lists AP under its supported interface modes. */
export const iwSupportsAp = (text: string): boolean => {
  let inModes = false;
  for (const raw of text.split("\n")) {
    if (/^\s*Supported interface modes:\s*$/i.test(raw)) {
      inModes = true;
      continue;
    }
    if (!inModes) continue;
    const line = raw.trim();
    if (line.startsWith("*")) {
      if (line.slice(1).trim() === "AP") return true;
      continue;
    }
    if (line.length === 0) continue;
    inModes = false;
  }
  return false;
};

const randomIndex = (bytes: Buffer, at: number, length: number): number => (bytes[at] ?? 0) % length;

/** Make a default name and an easy-to-say password. */
const defaultConfig = (): HotspotConfig => {
  const nameBytes = randomBytes(2);
  const name = "carlOS-" + nameBytes.toString("hex").toUpperCase();
  const wordBytes = randomBytes(3);
  const first = HOTSPOT_WORDS[randomIndex(wordBytes, 0, HOTSPOT_WORDS.length)] ?? HOTSPOT_WORDS[0] ?? "apple";
  let second = HOTSPOT_WORDS[randomIndex(wordBytes, 1, HOTSPOT_WORDS.length)] ?? HOTSPOT_WORDS[1] ?? "orange";
  if (second === first) second = HOTSPOT_WORDS[(HOTSPOT_WORDS.indexOf(first) + 1) % HOTSPOT_WORDS.length] ?? "orange";
  let third = HOTSPOT_WORDS[randomIndex(wordBytes, 2, HOTSPOT_WORDS.length)] ?? HOTSPOT_WORDS[2] ?? "river";
  if (third === first || third === second) third = HOTSPOT_WORDS[(HOTSPOT_WORDS.indexOf(second) + 2) % HOTSPOT_WORDS.length] ?? "river";
  const digits = 10 + ((randomBytes(1)[0] ?? 0) % 90);
  const password = first + "-" + second + "-" + third + "-" + String(digits);
  return { name, password, autoOff: true };
};

export class Hotspot {
  run: Run;
  mobileData: () => Promise<MobileData>;
  configFile: string;
  clock: () => number;
  readFile: (path: string) => string;
  readConfig: (path: string) => unknown;
  writeConfig: (path: string, value: unknown) => void;
  private loaded: HotspotConfig | null;
  /** When a client was last seen (or the hotspot started), ms since the epoch; null when off or unseen. */
  private lastSeen: number | null;
  /** Whether the last start failed, kept until a later start succeeds or the config changes. */
  private failed: boolean;
  /** The AP-capable Wi-Fi device found once, kept between readings; null until found. */
  private deviceName: string | null;
  /** Whether a modem was found once, kept between readings. */
  private modemPresent: boolean;
  /** When a probe that found nothing may try again, ms since the epoch; null when found. */
  private probeRetryAt: number | null;
  /** Whether a reading has recorded the poll's mobile baseline yet. */
  private polled: boolean;
  /** Whether a gsm connection was active at the last poll. */
  private lastGsmActive: boolean;
  /** Whether the last full mobile data answer said there is no SIM. */
  private lastNoSim: boolean;
  /** Reverse-DNS names by lower-case MAC while the hotspot is on; "" is a failed lookup. */
  private names: Map<string, { name: string; at: number }>;

  constructor(options: HotspotOptions = {}) {
    this.run = options.run ?? defaultRun;
    const network = options.network;
    this.mobileData = options.mobileData ?? (network === undefined ? () => Promise.resolve(absentMobile()) : () => network.mobileData());
    this.configFile = options.configFile ?? DEFAULT_CONFIG_FILE;
    this.clock = options.clock ?? (() => Date.now());
    this.readFile = options.readFile ?? defaultReadFile;
    this.readConfig = options.readConfig ?? ((path) => readJson(path));
    this.writeConfig = options.writeConfig ?? defaultWriteConfig;
    this.loaded = null;
    this.lastSeen = null;
    this.failed = false;
    this.deviceName = null;
    this.modemPresent = false;
    this.probeRetryAt = null;
    this.polled = false;
    this.lastGsmActive = false;
    this.lastNoSim = false;
    this.names = new Map();
  }

  /** The saved name, password and auto-off, making and saving defaults the first time. */
  config(): HotspotConfig {
    if (this.loaded !== null) return this.loaded;
    const record = recordOf(this.readConfig(this.configFile));
    let config: HotspotConfig;
    if (
      record !== null &&
      typeof record["name"] === "string" &&
      record["name"].length > 0 &&
      typeof record["password"] === "string" &&
      record["password"].length > 0 &&
      typeof record["autoOff"] === "boolean"
    ) {
      config = { name: record["name"], password: record["password"], autoOff: record["autoOff"] };
    } else {
      config = defaultConfig();
      this.saveConfig(config);
    }
    this.loaded = config;
    return config;
  }

  /** The saved hotspot password; private: never logged. */
  password(): string {
    return this.config().password;
  }

  /** The reading: whether the device can share, whether it is on, why not, its name and who is joined. */
  async hotspot(): Promise<HotspotReading> {
    const now = this.clock();
    const probe = await this.hardware(now);
    if (!probe.present) return absentHotspot();
    const config = this.config();
    const state = await this.connections();
    if (!this.polled || state.gsmActive !== this.lastGsmActive) {
      const mobile = !this.polled && probe.mobile !== null ? probe.mobile : await this.mobileData();
      this.lastNoSim = mobile.problem === "no-sim";
      this.lastGsmActive = state.gsmActive;
      this.polled = true;
    }
    const problem = this.problemOfPoll();
    let on = state.exists && state.active;
    let clients: HotspotClient[] = [];
    if (!on) {
      this.lastSeen = null;
      this.names.clear();
      return { present: true, on: false, problem, name: config.name, autoOff: config.autoOff, clients };
    }
    clients = await this.clients(probe.device, now);
    if (config.autoOff) {
      if (clients.length > 0) {
        this.lastSeen = now;
      } else if (this.lastSeen === null) {
        this.lastSeen = now;
      } else if (now - this.lastSeen >= AUTO_OFF_MS) {
        await this.run("nmcli", ["connection", "down", PROFILE]);
        on = false;
        clients = [];
        this.lastSeen = null;
        this.names.clear();
      }
    }
    return { present: true, on, problem, name: config.name, autoOff: config.autoOff, clients: on ? clients : [] };
  }

  /** Turn the hotspot on or off. On refuses without a SIM or mobile data; a failed start is "failed". */
  async setHotspot(on: boolean): Promise<HotspotReading> {
    if (!on) {
      await this.run("nmcli", ["connection", "down", PROFILE]);
      this.lastSeen = null;
      this.names.clear();
      return this.hotspot();
    }
    const probe = await this.hardware(this.clock());
    if (!probe.present) throw new Error("The hotspot is not available");
    const mobile = probe.mobile !== null ? probe.mobile : await this.mobileData();
    const problem = this.problemOf(mobile);
    if (problem === "no-sim") throw new Error("No SIM card");
    if (problem === "no-mobile-data") throw new Error("Mobile data is off");
    const config = this.config();
    const radio = await this.run("nmcli", ["-t", "-f", "WIFI", "g"]);
    if (radio.code === 0 && radio.stdout.trim().toLowerCase() !== "enabled") {
      await this.run("nmcli", ["radio", "wifi", "on"]);
    }
    await this.start(probe.device, config);
    return this.hotspot();
  }

  /** Change the name, password ("" keeps it) and auto-off; a running hotspot restarts with them. */
  async setHotspotConfig(name: string, password: string, autoOff: boolean): Promise<HotspotReading> {
    const checkedName = validateHotspotName(name);
    const checkedPassword = validateHotspotPassword(password);
    if (typeof autoOff !== "boolean") throw new Error("autoOff is true or false");
    const current = this.config();
    const next: HotspotConfig = {
      name: checkedName,
      password: checkedPassword.length === 0 ? current.password : checkedPassword,
      autoOff,
    };
    this.saveConfig(next);
    this.failed = false;
    const conn = await this.connections();
    if (conn.exists && conn.active) {
      const device = await this.wifiDevice();
      await this.run("nmcli", ["connection", "down", PROFILE]);
      this.lastSeen = null;
      this.names.clear();
      if (device.length > 0) await this.start(device, next);
    }
    return this.hotspot();
  }

  private saveConfig(config: HotspotConfig): void {
    this.loaded = config;
    this.writeConfig(this.configFile, config);
  }

  private problemOf(mobile: MobileData): HotspotReading["problem"] {
    if (mobile.problem === "no-sim") return "no-sim";
    if (!mobile.on) return "no-mobile-data";
    if (this.failed) return "failed";
    return "";
  }

  /** The problem from the poll's gsm state and the last full mobile data answer's no-sim. */
  private problemOfPoll(): HotspotReading["problem"] {
    if (!this.lastGsmActive) return this.lastNoSim ? "no-sim" : "no-mobile-data";
    if (this.failed) return "failed";
    return "";
  }

  /**
   * Whether the hotspot can run here: an AP-capable Wi-Fi device and a modem. Once found they are
   * kept; a probe that finds nothing tries again every five minutes, since they may come up late.
   */
  private async hardware(now: number): Promise<{ present: boolean; device: string; mobile: MobileData | null }> {
    if (this.deviceName !== null && this.modemPresent) return { present: true, device: this.deviceName, mobile: null };
    if (this.probeRetryAt !== null && now < this.probeRetryAt) return { present: false, device: "", mobile: null };
    let device = this.deviceName;
    if (device === null) {
      device = await this.wifiDevice();
      if (device.length === 0) {
        this.probeRetryAt = now + PROBE_RETRY_MS;
        return { present: false, device: "", mobile: null };
      }
      if (!(await this.supportsAp(device))) {
        this.probeRetryAt = now + PROBE_RETRY_MS;
        return { present: false, device: "", mobile: null };
      }
      this.deviceName = device;
    }
    let mobile: MobileData | null = null;
    if (!this.modemPresent) {
      mobile = await this.mobileData();
      if (!mobile.present) {
        this.probeRetryAt = now + PROBE_RETRY_MS;
        return { present: false, device: "", mobile: null };
      }
      this.modemPresent = true;
    }
    this.probeRetryAt = null;
    return { present: true, device, mobile };
  }

  private async wifiDevice(): Promise<string> {
    const result = await this.run("nmcli", ["-t", "-f", "DEVICE,TYPE", "dev"]);
    if (result.code !== 0) return "";
    for (const line of result.stdout.split("\n")) {
      if (line.length === 0) continue;
      const fields = terseFields(line);
      const type = (fields[1] ?? "").trim();
      if (type === "wifi" || type === "802-11-wireless") return (fields[0] ?? "").trim();
    }
    return "";
  }

  private async supportsAp(device: string): Promise<boolean> {
    const props = await this.run("nmcli", ["-f", "WIFI-PROPERTIES", "device", "show", device]);
    if (props.code === 0) {
      for (const line of props.stdout.split("\n")) {
        const match = /^\s*WIFI-PROPERTIES\.AP\s*:\s*(\S+)/i.exec(line);
        if (match !== null && (match[1] ?? "").toLowerCase() === "yes") return true;
      }
    }
    const iw = await this.run("iw", ["list"]);
    if (iw.code !== 0) return false;
    return iwSupportsAp(iw.stdout);
  }

  /** Whether carlos-hotspot exists and is active, and whether a gsm connection is active. */
  private async connections(): Promise<{ exists: boolean; active: boolean; gsmActive: boolean }> {
    const result = await this.run("nmcli", ["-t", "-f", "NAME,TYPE,ACTIVE", "connection", "show"]);
    if (result.code !== 0) return { exists: false, active: false, gsmActive: false };
    let exists = false;
    let active = false;
    let gsmActive = false;
    for (const line of result.stdout.split("\n")) {
      if (line.length === 0) continue;
      const fields = terseFields(line);
      const name = (fields[0] ?? "").trim();
      const type = (fields[1] ?? "").trim();
      const isActive = (fields[2] ?? "").trim().toLowerCase() === "yes";
      if (name === PROFILE) {
        exists = true;
        if (isActive) active = true;
      }
      if (type === "gsm" && isActive) gsmActive = true;
    }
    return { exists, active, gsmActive };
  }

  private async profileSsid(): Promise<string> {
    const result = await this.run("nmcli", ["-t", "-f", "802-11-wireless.ssid", "connection", "show", PROFILE]);
    if (result.code !== 0) return "";
    for (const line of result.stdout.split("\n")) {
      if (line.length === 0) continue;
      const fields = terseFields(line);
      return fields[1] ?? "";
    }
    return "";
  }

  /** Create the profile when missing, and update its name when it changed. */
  private async ensureProfile(device: string, config: HotspotConfig): Promise<void> {
    const conn = await this.connections();
    if (!conn.exists) {
      const added = await this.run("nmcli", [
        "connection",
        "add",
        "type",
        "wifi",
        "ifname",
        device,
        "con-name",
        PROFILE,
        "autoconnect",
        "no",
        "802-11-wireless.mode",
        "ap",
        "802-11-wireless.band",
        "bg",
        "802-11-wireless.ssid",
        config.name,
        "ipv4.method",
        "shared",
        "ipv6.method",
        "ignore",
        "wifi-sec.key-mgmt",
        "wpa-psk",
        "wifi-sec.proto",
        "rsn",
        "wifi-sec.pairwise",
        "ccmp",
        "wifi-sec.group",
        "ccmp",
        "wifi-sec.psk-flags",
        "2",
      ]);
      if (added.code !== 0) throw new Error(startError(added));
      return;
    }
    const current = await this.profileSsid();
    if (current !== config.name) {
      const modified = await this.run("nmcli", ["connection", "modify", PROFILE, "802-11-wireless.ssid", config.name]);
      if (modified.code !== 0) throw new Error(startError(modified));
    }
  }

  /** Bring the profile up with the password on stdin, never on the command line. */
  private async start(device: string, config: HotspotConfig): Promise<void> {
    try {
      await this.ensureProfile(device, config);
    } catch (error) {
      this.failed = true;
      throw error;
    }
    const up = await this.run("nmcli", ["connection", "up", PROFILE, "passwd-file", "/dev/stdin"], {
      stdin: "802-11-wireless-security.psk:" + config.password + "\n",
    });
    if (up.code !== 0) {
      this.failed = true;
      throw new Error(startError(up));
    }
    this.failed = false;
    this.lastSeen = this.clock();
  }

  /** Who is joined: iw's station dump, names from leases and reverse DNS, cached by MAC while on. */
  private async clients(device: string, now: number): Promise<HotspotClient[]> {
    const dump = await this.run("iw", ["dev", device, "station", "dump"]);
    if (dump.code !== 0) return [];
    const stations = parseStationDump(dump.stdout);
    if (stations.length === 0) return [];
    const leases = parseLeases(this.readFile(LEASES_DIR + "/dnsmasq-" + device + ".leases"));
    const names = new Map<string, string>();
    const need: Station[] = [];
    for (const station of stations) {
      const leased = leases.get(station.mac) ?? "";
      if (leased.length > 0) {
        names.set(station.mac, leased);
        this.names.set(station.mac, { name: leased, at: now });
        continue;
      }
      const cached = this.names.get(station.mac);
      if (cached !== undefined && (cached.name.length > 0 || now - cached.at < NAME_RETRY_MS)) {
        names.set(station.mac, cached.name);
        continue;
      }
      names.set(station.mac, "");
      need.push(station);
    }
    if (need.length > 0) {
      const neigh = await this.run("ip", ["neigh", "show", "dev", device]);
      const addresses = neigh.code === 0 ? parseNeighbours(neigh.stdout) : new Map<string, string>();
      const lookups: { station: Station; ip: string }[] = [];
      for (const station of need) {
        const ip = addresses.get(station.mac);
        if (ip === undefined) this.names.set(station.mac, { name: "", at: now });
        else lookups.push({ station, ip });
      }
      if (lookups.length > 0) {
        const addr = await this.run("ip", ["-4", "addr", "show", "dev", device]);
        const parsed = addr.code === 0 ? parseGateway(addr.stdout) : "";
        const gateway = parsed.length > 0 ? parsed : DEFAULT_GATEWAY;
        for (const { station, ip } of lookups) {
          const reply = await this.run("nslookup", [ip, gateway], { timeoutMs: LOOKUP_TIMEOUT_MS });
          const name = reply.code === 0 ? parseReverseName(reply.stdout) : "";
          this.names.set(station.mac, { name, at: now });
          names.set(station.mac, name);
        }
      }
    }
    const clients: HotspotClient[] = stations.map((station) => ({
      mac: station.mac,
      name: names.get(station.mac) ?? "",
      bytes: station.rx + station.tx,
      since: now - station.connectedSeconds * 1000,
    }));
    clients.sort((a, b) => a.since - b.since || a.mac.localeCompare(b.mac));
    return clients;
  }
}
