import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";
import { readPlatform } from "../host/platform.ts";

const withFolder = (run: (folder: string) => void): void => {
  const folder = mkdtempSync(join(tmpdir(), "carlos-platform-"));
  try {
    run(folder);
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
};

const existing = (paths: string[], extraFolder: string) => {
  const known: string[] = [...paths, extraFolder];
  return (path: string): boolean => known.includes(path);
};

describe("host platform", () => {
  it("reads a systemd image with networkd", () => {
    withFolder((folder) => {
      const platform = readPlatform({
        path: "/usr/bin:/bin",
        requestsDir: folder,
        exists: existing(["/run/systemd/system", "/run/systemd/netif", "/usr/bin/networkctl", "/usr/bin/loginctl"], folder),
      });
      assert.equal(platform.init, "systemd");
      assert.equal(platform.logind, "systemd");
      assert.equal(platform.network, "networkd");
      assert.equal(platform.audio, "none");
      assert.equal(platform.modem, false);
      assert.equal(platform.rootRunner, true);
      assert.equal(platform.has("networkctl"), true);
      assert.equal(platform.has("nmcli"), false);
      assert.equal(
        platform.describe(),
        "platform: init systemd, logind systemd, network networkd, audio none, modem no, root runner yes",
      );
    });
  });

  it("takes postmarketOS's elogind, which keeps no /run/elogind, from loginctl", () => {
    withFolder((folder) => {
      const platform = readPlatform({ path: "/usr/bin:/bin:/sbin", requestsDir: folder, exists: existing(["/run/openrc", "/usr/bin/loginctl"], folder) });
      assert.equal(platform.init, "openrc");
      assert.equal(platform.logind, "elogind");
    });
  });

  it("reads an OpenRC phone with NetworkManager, PipeWire and a modem", () => {
    withFolder((folder) => {
      const platform = readPlatform({
        path: "/usr/bin:/bin:/sbin",
        requestsDir: folder,
        readdir: () => ["default"],
        exists: existing(
          [
            "/run/openrc",
            "/run/NetworkManager",
            "/run/elogind",
            "/usr/bin/nmcli",
            "/usr/bin/wpctl",
            "/usr/bin/mmcli",
            "/etc/runlevels",
            "/etc/runlevels/default/modemmanager",
          ],
          folder,
        ),
      });
      assert.equal(platform.init, "openrc");
      assert.equal(platform.logind, "elogind");
      assert.equal(platform.network, "networkmanager");
      assert.equal(platform.audio, "pipewire");
      assert.equal(platform.modem, true);
      assert.equal(platform.rootRunner, true);
      assert.equal(platform.has("nmcli"), true);
      assert.equal(platform.has("mmcli"), true);
    });
  });

  it("does not call a machine with mmcli but no ModemManager service a modem", () => {
    withFolder((folder) => {
      const platform = readPlatform({
        path: "/usr/bin:/bin",
        requestsDir: folder,
        readdir: () => ["multi-user.target.wants"],
        exists: existing(["/run/systemd/system", "/usr/bin/mmcli", "/etc/systemd/system"], folder),
      });
      assert.equal(platform.init, "systemd");
      assert.equal(platform.modem, false);
    });
  });

  it("takes a systemd machine with ModemManager.service in a target's wants as a modem", () => {
    withFolder((folder) => {
      const platform = readPlatform({
        path: "/usr/bin:/bin",
        requestsDir: folder,
        readdir: () => ["multi-user.target.wants"],
        exists: existing(
          [
            "/run/systemd/system",
            "/usr/bin/mmcli",
            "/etc/systemd/system",
            "/etc/systemd/system/multi-user.target.wants/ModemManager.service",
          ],
          folder,
        ),
      });
      assert.equal(platform.modem, true);
    });
  });

  it("takes a systemd machine running ModemManager as a modem", () => {
    withFolder((folder) => {
      const platform = readPlatform({
        path: "/usr/bin:/bin",
        requestsDir: folder,
        readdir: () => [],
        exists: existing(
          ["/run/systemd/system", "/usr/bin/mmcli", "/run/systemd/units/invocation:ModemManager.service"],
          folder,
        ),
      });
      assert.equal(platform.modem, true);
    });
  });
});
