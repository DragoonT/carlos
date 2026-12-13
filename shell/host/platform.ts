import { accessSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

export type InitSystem = "systemd" | "openrc" | "unknown";
export type LogindSystem = "systemd" | "elogind" | "none";
export type NetworkKind = "networkd" | "networkmanager" | "none";
export type AudioKind = "pipewire" | "pulseaudio" | "none";

export interface PlatformOptions {
  path?: string;
  exists?: (path: string) => boolean;
  readdir?: (path: string) => string[];
  requestsDir: string;
}

const hasTool = (folders: string[], exists: (path: string) => boolean, tool: string): boolean => {
  for (const folder of folders) if (exists(join(folder, tool))) return true;
  return false;
};

/** A folder's entries, or none when it cannot be read. @param readdir @param path */
const list = (readdir: (path: string) => string[], path: string): string[] => {
  try {
    return readdir(path);
  } catch {
    return [];
  }
};

// The mmcli tool is installed on desktops and phones alike; what makes a modem worth following is
// the system starting ModemManager. OpenRC links a service into a runlevel (/etc/runlevels/*), so
// one of those holds it; systemd links its unit into a target's .wants folder, or leaves the unit's
// invocation in /run/systemd/units while it runs.
const runsModemManager = (
  init: InitSystem,
  exists: (path: string) => boolean,
  readdir: (path: string) => string[],
): boolean => {
  if (init === "openrc") {
    for (const level of list(readdir, "/etc/runlevels")) {
      if (exists(join("/etc/runlevels", level, "modemmanager"))) return true;
    }
    return false;
  }
  if (init !== "systemd") return false;
  if (exists("/run/systemd/units/invocation:ModemManager.service")) return true;
  for (const entry of list(readdir, "/etc/systemd/system")) {
    if (!entry.endsWith(".wants")) continue;
    if (exists(join("/etc/systemd/system", entry, "ModemManager.service"))) return true;
  }
  return false;
};

export class Platform {
  init: InitSystem;
  logind: LogindSystem;
  network: NetworkKind;
  audio: AudioKind;
  modem: boolean;
  rootRunner: boolean;
  folders: string[];
  exists: (path: string) => boolean;

  constructor(options: PlatformOptions) {
    const exists = options.exists ?? existsSync;
    // scriptc takes a library function only as a call, not as a value.
    const readdir = options.readdir ?? ((path: string): string[] => readdirSync(path));
    const pathValue = options.path ?? (process.env.PATH ?? "");
    const folders: string[] = [];
    for (const entry of pathValue.split(":")) if (entry.length > 0) folders.push(entry);
    this.folders = folders;
    this.exists = exists;

    if (exists("/run/systemd/system")) this.init = "systemd";
    else if (exists("/run/openrc") || exists("/sbin/openrc-run")) this.init = "openrc";
    else this.init = "unknown";

    const loginctl = hasTool(folders, exists, "loginctl");
    const systemctl = hasTool(folders, exists, "systemctl");
    // elogind keeps its state in /run/systemd and its daemon in /usr/libexec (postmarketOS): without
    // systemd, a loginctl is elogind's.
    const elogind = exists("/run/elogind") || hasTool(folders, exists, "elogind");
    if (this.init === "systemd" && (loginctl || systemctl)) this.logind = "systemd";
    else if (elogind || loginctl) this.logind = "elogind";
    else this.logind = "none";

    if (hasTool(folders, exists, "nmcli") && exists("/run/NetworkManager")) this.network = "networkmanager";
    else if (hasTool(folders, exists, "networkctl") && exists("/run/systemd/netif")) this.network = "networkd";
    else this.network = "none";

    if (hasTool(folders, exists, "wpctl")) this.audio = "pipewire";
    else if (hasTool(folders, exists, "pactl")) this.audio = "pulseaudio";
    else this.audio = "none";

    this.modem = hasTool(folders, exists, "mmcli") && runsModemManager(this.init, exists, readdir);

    this.rootRunner = false;
    if (exists(options.requestsDir)) {
      try {
        accessSync(options.requestsDir, 2);
        this.rootRunner = true;
      } catch {
        this.rootRunner = false;
      }
    }
  }

  has(tool: string): boolean {
    return hasTool(this.folders, this.exists, tool);
  }

  describe(): string {
    return (
      "platform: init " +
      this.init +
      ", logind " +
      this.logind +
      ", network " +
      this.network +
      ", audio " +
      this.audio +
      ", modem " +
      (this.modem ? "yes" : "no") +
      ", root runner " +
      (this.rootRunner ? "yes" : "no")
    );
  }
}

export const readPlatform = (options: PlatformOptions): Platform => new Platform(options);
