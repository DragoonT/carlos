import assert from "node:assert/strict";
import { mkdtempSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";
import type { MobileData } from "@carlos/models/device.ts";
import { Args } from "../host/service.ts";
import { RunResult } from "../host/run.ts";
import {
  Hotspot,
  HOTSPOT_WORDS,
  iwSupportsAp,
  parseLeases,
  parseReverseName,
  parseStationDump,
  type Run,
} from "../src/hotspot.ts";
import { Network, networkService } from "../src/network.ts";

const result = (stdout: string, status = 0, stderr = ""): RunResult => new RunResult(status, stdout, stderr, false);

const mobile = (overrides: Partial<Awaited<ReturnType<Network["mobileData"]>>> = {}) => ({
  present: true,
  on: true,
  problem: "" as const,
  carrier: { name: "", code: "" },
  apn: { mode: "auto" as const, name: "", username: "", hasPassword: false, ipType: "" as const },
  ...overrides,
});

interface FakeOptions {
  device?: string;
  ap?: boolean;
  iwAp?: boolean;
  radio?: string;
  exists?: boolean;
  active?: boolean;
  ssid?: string;
  gsm?: boolean;
  failUp?: boolean;
  failUpMessage?: string;
  stations?: string;
  leases?: string;
  iwMissing?: boolean;
  neighbours?: string;
  addresses?: string;
  lookup?: (ip: string, gateway: string) => RunResult;
}

interface Call {
  command: string;
  args: string[];
  stdin: string;
  timeoutMs?: number;
}

const fake = (options: FakeOptions = {}) => {
  const calls: Call[] = [];
  let exists = options.exists ?? false;
  let active = options.active ?? false;
  let gsm = options.gsm ?? true;
  let ssid = options.ssid ?? "";
  let radio = options.radio ?? "enabled";
  let failUp = options.failUp ?? false;
  let failUpMessage = options.failUpMessage ?? "Error: Connection activation failed: secrets were required, but not provided";
  const deviceLine = options.device === undefined ? "wlan0:wifi\neth0:ethernet\n" : options.device;
  const run: Run = (command, args, runOptions) => {
    calls.push({ command, args, stdin: runOptions?.stdin ?? "", timeoutMs: runOptions?.timeoutMs });
    if (command === "ip") {
      if (args[0] === "neigh") return Promise.resolve(result(options.neighbours ?? ""));
      if (args[0] === "-4" && args[1] === "addr") return Promise.resolve(result(options.addresses ?? ""));
      return Promise.resolve(result("", 1));
    }
    if (command === "nslookup") {
      if (options.lookup !== undefined) return Promise.resolve(options.lookup(args[0] ?? "", args[1] ?? ""));
      return Promise.resolve(result("", 1));
    }
    if (command === "iw") {
      if (options.iwMissing === true) return Promise.resolve(result("", 1, "spawn iw ENOENT"));
      if (args[0] === "list") {
        const ap = options.iwAp ?? false;
        return Promise.resolve(result((ap ? "Supported interface modes:\n\t * managed\n\t * AP\n" : "Supported interface modes:\n\t * managed\n") + "Band 1:\n"));
      }
      if (args[0] === "dev" && args[2] === "station" && args[3] === "dump") return Promise.resolve(result(options.stations ?? ""));
      return Promise.resolve(result("", 1));
    }
    if (command !== "nmcli") return Promise.resolve(result("", 1));
    if (args[0] === "-t" && args[2] === "DEVICE,TYPE" && args[3] === "dev") return Promise.resolve(result(deviceLine));
    if (args[0] === "-f" && args[1] === "WIFI-PROPERTIES" && args[2] === "device" && args[3] === "show") {
      return Promise.resolve(result("WIFI-PROPERTIES.AP: " + (options.ap === false ? "no" : "yes") + "\n"));
    }
    if (args[0] === "-t" && args[2] === "WIFI" && args[3] === "g") return Promise.resolve(result(radio + "\n"));
    if (args[0] === "radio" && args[1] === "wifi") {
      radio = args[2] ?? radio;
      return Promise.resolve(result(""));
    }
    if (args[0] === "-t" && args[2] === "NAME,TYPE,ACTIVE" && args[3] === "connection" && args[4] === "show") {
      const lines: string[] = [];
      if (exists) lines.push("carlos-hotspot:802-11-wireless:" + (active ? "yes" : "no"));
      lines.push("mobile:gsm:" + (gsm ? "yes" : "no"));
      lines.push("Home-5G:802-11-wireless:yes");
      return Promise.resolve(result(lines.join("\n") + "\n"));
    }
    if (args[0] === "-t" && args[2] === "802-11-wireless.ssid" && args[3] === "connection" && args[4] === "show") {
      if (!exists) return Promise.resolve(result("", 1));
      return Promise.resolve(result("802-11-wireless.ssid:" + ssid + "\n"));
    }
    if (args[0] === "connection" && args[1] === "add") {
      exists = true;
      const at = args.indexOf("802-11-wireless.ssid");
      if (at >= 0) ssid = args[at + 1] ?? "";
      return Promise.resolve(result(""));
    }
    if (args[0] === "connection" && args[1] === "modify") {
      const at = args.indexOf("802-11-wireless.ssid");
      if (at >= 0) ssid = args[at + 1] ?? "";
      return Promise.resolve(result(""));
    }
    if (args[0] === "connection" && args[1] === "up") {
      if (failUp) return Promise.resolve(result("", 1, failUpMessage));
      active = true;
      return Promise.resolve(result(""));
    }
    if (args[0] === "connection" && args[1] === "down") {
      active = false;
      return Promise.resolve(result(""));
    }
    return Promise.resolve(result("", 1));
  };
  return {
    run,
    calls,
    state: () => ({ exists, active, ssid, radio, gsm }),
    setGsm: (value: boolean) => {
      gsm = value;
    },
    setFailUp: (value: boolean, message?: string) => {
      failUp = value;
      if (message !== undefined) failUpMessage = message;
    },
  };
};

interface ConfigFiles {
  readConfig: (path: string) => unknown;
  writeConfig: (path: string, value: unknown) => void;
  files: Map<string, unknown>;
  writes: number;
}

const makeConfig = (initial: unknown = undefined): ConfigFiles => {
  const files = new Map<string, unknown>();
  if (initial !== undefined) files.set("/hotspot.json", initial);
  const handle: ConfigFiles = {
    files,
    writes: 0,
    readConfig: (path) => files.get(path),
    writeConfig: (path, value) => {
      handle.writes += 1;
      files.set(path, value);
    },
  };
  return handle;
};

const build = (
  options: FakeOptions = {},
  mobileData: MobileData | (() => Promise<MobileData>) = mobile(),
  clock: () => number = () => 1000000,
) => {
  const f = fake(options);
  const config = makeConfig();
  const readMobile = typeof mobileData === "function" ? mobileData : () => Promise.resolve(mobileData);
  const hotspot = new Hotspot({
    run: f.run,
    mobileData: readMobile,
    configFile: "/hotspot.json",
    clock,
    readConfig: config.readConfig,
    writeConfig: config.writeConfig,
    readFile: (path) => (path.endsWith("dnsmasq-wlan0.leases") ? options.leases ?? "" : ""),
  });
  return { hotspot, fake: f, config };
};

describe("hotspot parsing", () => {
  it("parses iw station dumps into MAC, bytes and connected time", () => {
    const dump = [
      "Station aa:bb:cc:dd:ee:01 (on wlan0)",
      "\tinactive time:\t100 ms",
      "\trx bytes:\t1200",
      "\ttx bytes:\t300",
      "\tsignal:\t-50 [-50, -50] dBm",
      "\tconnected time:\t75 seconds",
      "",
      "Station aa:bb:cc:dd:ee:02 (on wlan0)",
      "\trx bytes:\t10",
      "\ttx bytes:\t20",
      "\tconnected time:\t5 seconds",
      "",
    ].join("\n");
    assert.deepEqual(parseStationDump(dump), [
      { mac: "aa:bb:cc:dd:ee:01", rx: 1200, tx: 300, connectedSeconds: 75 },
      { mac: "aa:bb:cc:dd:ee:02", rx: 10, tx: 20, connectedSeconds: 5 },
    ]);
  });

  it("parses dnsmasq leases by MAC, with * as no name and a later name filling in", () => {
    const leases = [
      "1700000000 aa:bb:cc:dd:ee:01 192.168.1.20 * *",
      "1700000100 aa:bb:cc:dd:ee:02 192.168.1.21 Laptop 01:02:03:04",
      "1700000200 aa:bb:cc:dd:ee:03 192.168.1.22 * *",
      "1700000300 aa:bb:cc:dd:ee:03 192.168.1.22 Phone *",
    ].join("\n");
    const names = parseLeases(leases);
    assert.equal(names.get("aa:bb:cc:dd:ee:01"), "");
    assert.equal(names.get("aa:bb:cc:dd:ee:02"), "Laptop");
    assert.equal(names.get("aa:bb:cc:dd:ee:03"), "Phone");
    assert.equal(names.get("aa:bb:cc:dd:ee:04"), undefined);
  });

  it("parses reverse DNS answers to the first host label", () => {
    assert.equal(parseReverseName("193.0.42.10.in-addr.arpa\tname = Anas-iPhone\n"), "Anas-iPhone");
    assert.equal(parseReverseName("193.0.42.10.in-addr.arpa name = Host.lan.\n"), "Host");
    assert.equal(parseReverseName("Server: 10.42.0.1\n"), "");
  });

  it("reads iw list's supported interface modes without bleeding into other sections", () => {
    assert.equal(iwSupportsAp("Supported interface modes:\n\t * managed\n\t * AP\nBand 1:\n"), true);
    assert.equal(iwSupportsAp("Supported interface modes:\n\t * managed\nBand 1:\n\t * AP\n"), false);
    assert.equal(iwSupportsAp("Band 1:\n\t * AP\n"), false);
  });
});

describe("hotspot reading", () => {
  it("is absent cheaply without a Wi-Fi device, an AP-capable device or a modem", async () => {
    let mobileCalls = 0;
    const absent = { present: false, on: false, problem: "", name: "", autoOff: true, clients: [] };

    const noDevice = build({ device: "" });
    assert.deepEqual(await noDevice.hotspot.hotspot(), absent);

    const noAp = fake({ ap: false, iwAp: false });
    const config = makeConfig();
    const hotspotNoAp = new Hotspot({
      run: noAp.run,
      mobileData: () => {
        mobileCalls += 1;
        return Promise.resolve(mobile());
      },
      configFile: "/hotspot.json",
      readConfig: config.readConfig,
      writeConfig: config.writeConfig,
    });
    assert.deepEqual(await hotspotNoAp.hotspot(), absent);
    assert.equal(mobileCalls, 0);
    assert.equal(config.writes, 0, "absent reads do not create a config");

    const withAp = fake({ ap: false, iwAp: true });
    const hotspotIw = new Hotspot({
      run: withAp.run,
      mobileData: () => Promise.resolve(mobile({ present: false })),
      configFile: "/hotspot.json",
      readConfig: makeConfig().readConfig,
      writeConfig: makeConfig().writeConfig,
    });
    assert.deepEqual(await hotspotIw.hotspot(), absent);
  });

  it("reads off with its saved name and auto-off", async () => {
    const { hotspot } = build({});
    const changed = await hotspot.setHotspotConfig("My Phone", "secret-pass", false);
    assert.deepEqual(changed, { present: true, on: false, problem: "", name: "My Phone", autoOff: false, clients: [] });
    assert.deepEqual(await hotspot.hotspot(), { present: true, on: false, problem: "", name: "My Phone", autoOff: false, clients: [] });
  });

  it("reports no-sim and no-mobile-data as problems", async () => {
    const noSim = build({ gsm: false }, mobile({ on: false, problem: "no-sim" }));
    assert.equal((await noSim.hotspot.hotspot()).problem, "no-sim");
    const noData = build({ gsm: false }, mobile({ on: false, problem: "" }));
    assert.equal((await noData.hotspot.hotspot()).problem, "no-mobile-data");
  });

  it("polls cheaply: one nmcli call while off, and mobileData only on the first read", async () => {
    let mobileCalls = 0;
    const { hotspot, fake: f } = build({}, () => {
      mobileCalls += 1;
      return Promise.resolve(mobile());
    });
    assert.equal((await hotspot.hotspot()).on, false);
    assert.equal(mobileCalls, 1, "the first read asks mobile data for the SIM");
    f.calls.length = 0;
    assert.equal((await hotspot.hotspot()).on, false);
    assert.equal(f.calls.length, 1, "a poll while off runs one command");
    assert.deepEqual(f.calls[0]?.args, ["-t", "-f", "NAME,TYPE,ACTIVE", "connection", "show"]);
    assert.equal(mobileCalls, 1, "an unchanged poll does not ask mobile data");
    f.calls.length = 0;
    await hotspot.hotspot();
    assert.equal(f.calls.length, 1);
    assert.equal(mobileCalls, 1);
  });

  it("polls cheaply while on: the connection state and iw's station dump", async () => {
    let mobileCalls = 0;
    const { hotspot, fake: f } = build({ exists: true, active: true }, () => {
      mobileCalls += 1;
      return Promise.resolve(mobile());
    });
    await hotspot.hotspot();
    const firstMobileCalls = mobileCalls;
    f.calls.length = 0;
    const reading = await hotspot.hotspot();
    assert.equal(reading.on, true);
    assert.deepEqual(f.calls.map((call) => call.command + " " + call.args.join(" ")), [
      "nmcli -t -f NAME,TYPE,ACTIVE connection show",
      "iw dev wlan0 station dump",
    ]);
    assert.equal(mobileCalls, firstMobileCalls, "an unchanged on poll does not ask mobile data");
  });

  it("asks mobileData only when gsm-active changes between polls", async () => {
    let mobileCalls = 0;
    const { hotspot, fake: f } = build({}, () => {
      mobileCalls += 1;
      return Promise.resolve(mobile());
    });
    assert.equal((await hotspot.hotspot()).problem, "");
    assert.equal(mobileCalls, 1);
    assert.equal((await hotspot.hotspot()).problem, "");
    assert.equal(mobileCalls, 1);

    f.setGsm(false);
    assert.equal((await hotspot.hotspot()).problem, "no-mobile-data");
    assert.equal(mobileCalls, 2, "a flip to gsm off asks the full answer");
    assert.equal((await hotspot.hotspot()).problem, "no-mobile-data");
    assert.equal(mobileCalls, 2);

    f.setGsm(true);
    assert.equal((await hotspot.hotspot()).problem, "");
    assert.equal(mobileCalls, 3, "a flip to gsm on asks the full answer");
  });

  it("caches the hardware probe once found", async () => {
    const { hotspot, fake: f } = build({});
    await hotspot.hotspot();
    f.calls.length = 0;
    await hotspot.hotspot();
    assert.equal(f.calls.some((call) => call.args.includes("DEVICE,TYPE")), false, "the Wi-Fi device is cached");
    assert.equal(f.calls.some((call) => call.args.includes("WIFI-PROPERTIES")), false, "AP support is cached");
    assert.equal(f.calls.some((call) => call.command === "iw" && call.args[0] === "list"), false, "iw list is cached");
  });

  it("re-probes an absent device at most once every five minutes", async () => {
    let now = 1_000_000;
    const { hotspot, fake: f } = build({ device: "" }, mobile(), () => now);
    assert.equal((await hotspot.hotspot()).present, false);
    assert.equal(f.calls.length, 1);
    f.calls.length = 0;
    now += 299_999;
    assert.equal((await hotspot.hotspot()).present, false);
    assert.equal(f.calls.length, 0, "an absent probe waits five minutes");
    now += 1;
    assert.equal((await hotspot.hotspot()).present, false);
    assert.equal(f.calls.length, 1, "five minutes later it looks again");
  });

  it("joins stations with leases while on, ordered by when they joined", async () => {
    const now = 2_000_000;
    const stations = [
      "Station AA:BB:CC:DD:EE:02 (on wlan0)",
      "\trx bytes:\t200",
      "\ttx bytes:\t100",
      "\tconnected time:\t50 seconds",
      "",
      "Station AA:BB:CC:DD:EE:01 (on wlan0)",
      "\trx bytes:\t1000",
      "\ttx bytes:\t500",
      "\tconnected time:\t120 seconds",
      "",
    ].join("\n");
    const leases = "1700000000 aa:bb:cc:dd:ee:02 192.168.1.21 Laptop *\n1700000000 aa:bb:cc:dd:ee:01 192.168.1.20 * *\n";
    const { hotspot } = build({ exists: true, active: true, stations, leases }, mobile(), () => now);
    await hotspot.setHotspotConfig("Cafe", "secret-pass", true);
    // The config change restarted the profile; the fake still reports it active, but turn it on cleanly.
    const { hotspot: onHotspot } = build({ exists: true, active: true, stations, leases }, mobile(), () => now);
    assert.deepEqual((await onHotspot.hotspot()).clients, [
      { mac: "aa:bb:cc:dd:ee:01", name: "", bytes: 1500, since: now - 120000 },
      { mac: "aa:bb:cc:dd:ee:02", name: "Laptop", bytes: 300, since: now - 50000 },
    ]);
  });

  const oneStation = (mac = "aa:bb:cc:dd:ee:01", seconds = 10): string =>
    "Station " + mac + " (on wlan0)\n\trx bytes:\t10\n\ttx bytes:\t5\n\tconnected time:\t" + seconds + " seconds\n";

  it("needs no nslookup for a station named from the leases file", async () => {
    const leases = "1700000000 aa:bb:cc:dd:ee:01 10.42.0.193 Phone *\n";
    const { hotspot, fake: f } = build(
      {
        exists: true,
        active: true,
        stations: oneStation(),
        leases,
        neighbours: "10.42.0.193 lladdr aa:bb:cc:dd:ee:01 REACHABLE\n",
        addresses: "inet 10.42.0.1/24 scope global wlan0\n",
        lookup: () => result("193.0.42.10.in-addr.arpa name = Other\n"),
      },
      mobile(),
      () => 100000,
    );
    const reading = await hotspot.hotspot();
    assert.equal(reading.clients[0]?.name, "Phone");
    assert.equal(f.calls.some((call) => call.command === "nslookup"), false);
  });

  it("falls back to ip neigh and reverse DNS when the leases file is unreadable", async () => {
    const seen: string[][] = [];
    const { hotspot, fake: f } = build(
      {
        exists: true,
        active: true,
        stations: oneStation("aa:bb:cc:dd:ee:01"),
        neighbours: [
          "10.42.0.193 lladdr aa:bb:cc:dd:ee:01 REACHABLE",
          "fe80::1234 lladdr aa:bb:cc:dd:ee:01 REACHABLE",
          "",
        ].join("\n"),
        addresses: "2: wlan0: <BROADCAST,MULTICAST,UP>\n    inet 10.42.0.7/24 scope global wlan0\n",
        lookup: (ip, gateway) => {
          seen.push([ip, gateway]);
          return result("193.0.42.10.in-addr.arpa\tname = Anas-iPhone\n");
        },
      },
      mobile(),
      () => 100000,
    );
    const reading = await hotspot.hotspot();
    assert.equal(reading.clients[0]?.name, "Anas-iPhone");
    assert.deepEqual(seen, [["10.42.0.193", "10.42.0.7"]]);
    const lookup = f.calls.find((call) => call.command === "nslookup");
    assert.deepEqual(lookup?.args, ["10.42.0.193", "10.42.0.7"]);
    assert.equal(lookup?.timeoutMs, 3000);
  });

  it("skips FAILED and INCOMPLETE neighbour entries", async () => {
    const stations = oneStation("aa:bb:cc:dd:ee:01") + oneStation("aa:bb:cc:dd:ee:02", 20);
    const { hotspot, fake: f } = build(
      {
        exists: true,
        active: true,
        stations,
        neighbours: [
          "10.42.0.193 lladdr aa:bb:cc:dd:ee:01 FAILED",
          "10.42.0.194 lladdr aa:bb:cc:dd:ee:02 INCOMPLETE",
          "10.42.0.195  FAILED",
          "",
        ].join("\n"),
        addresses: "inet 10.42.0.1/24 scope global wlan0\n",
        lookup: () => result("193.0.42.10.in-addr.arpa name = ShouldNotHappen\n"),
      },
      mobile(),
      () => 100000,
    );
    const reading = await hotspot.hotspot();
    assert.deepEqual(reading.clients.map((client) => client.name), ["", ""]);
    assert.equal(f.calls.some((call) => call.command === "nslookup"), false);
  });

  it("treats a failed lookup as no name and retries it only after two minutes", async () => {
    let now = 100000;
    let lookups = 0;
    const { hotspot, fake: f } = build(
      {
        exists: true,
        active: true,
        stations: oneStation(),
        neighbours: "10.42.0.193 lladdr aa:bb:cc:dd:ee:01 REACHABLE\n",
        lookup: () => {
          lookups += 1;
          return lookups === 1 ? result("", 1, "not found") : result("193.0.42.10.in-addr.arpa name = Host.lan.\n");
        },
      },
      mobile(),
      () => now,
    );
    assert.equal((await hotspot.hotspot()).clients[0]?.name, "");
    assert.equal(lookups, 1);
    assert.deepEqual(f.calls.find((call) => call.command === "nslookup")?.args, ["10.42.0.193", "10.42.0.1"]);

    now += 119_999;
    f.calls.length = 0;
    assert.equal((await hotspot.hotspot()).clients[0]?.name, "");
    assert.equal(lookups, 1, "an unnamed MAC waits two minutes");
    assert.equal(f.calls.some((call) => call.command === "nslookup"), false);

    now += 1;
    assert.equal((await hotspot.hotspot()).clients[0]?.name, "Host");
    assert.equal(lookups, 2, "two minutes later it tries again");
  });

  it("uses the cached name on the next poll", async () => {
    let now = 100000;
    let lookups = 0;
    const { hotspot, fake: f } = build(
      {
        exists: true,
        active: true,
        stations: oneStation(),
        neighbours: "10.42.0.193 lladdr aa:bb:cc:dd:ee:01 REACHABLE\n",
        addresses: "inet 10.42.0.1/24 scope global wlan0\n",
        lookup: () => {
          lookups += 1;
          return result("193.0.42.10.in-addr.arpa name = Phone\n");
        },
      },
      mobile(),
      () => now,
    );
    assert.equal((await hotspot.hotspot()).clients[0]?.name, "Phone");
    assert.equal(lookups, 1);
    now += 30_000;
    f.calls.length = 0;
    assert.equal((await hotspot.hotspot()).clients[0]?.name, "Phone");
    assert.equal(lookups, 1);
    assert.equal(f.calls.some((call) => call.command === "nslookup"), false);
    assert.equal(f.calls.some((call) => call.command === "ip"), false);
  });

  it("clears the name cache when the hotspot turns off", async () => {
    let now = 100000;
    let lookups = 0;
    const { hotspot } = build(
      {
        exists: true,
        active: true,
        stations: oneStation(),
        neighbours: "10.42.0.193 lladdr aa:bb:cc:dd:ee:01 REACHABLE\n",
        addresses: "inet 10.42.0.1/24 scope global wlan0\n",
        lookup: () => {
          lookups += 1;
          return result("193.0.42.10.in-addr.arpa name = Phone\n");
        },
      },
      mobile(),
      () => now,
    );
    assert.equal((await hotspot.hotspot()).clients[0]?.name, "Phone");
    assert.equal(lookups, 1);
    await hotspot.setHotspot(false);
    await hotspot.setHotspot(true);
    assert.equal((await hotspot.hotspot()).clients[0]?.name, "Phone");
    assert.equal(lookups, 2, "the cache was cleared on the way off");
  });

  it("degrades gracefully when iw or the leases file is missing", async () => {
    const stations = "Station aa:bb:cc:dd:ee:01 (on wlan0)\n\trx bytes:\t10\n\ttx bytes:\t5\n\tconnected time:\t10 seconds\n";
    const noLeases = build({ exists: true, active: true, stations }, mobile(), () => 100000);
    assert.deepEqual((await noLeases.hotspot.hotspot()).clients, [{ mac: "aa:bb:cc:dd:ee:01", name: "", bytes: 15, since: 90000 }]);
    const noIw = build({ exists: true, active: true, iwMissing: true, stations }, mobile(), () => 100000);
    assert.deepEqual((await noIw.hotspot.hotspot()).clients, []);
  });
});

describe("hotspot control", () => {
  it("refuses to start without a SIM or mobile data with plain reasons", async () => {
    const noSim = build({}, mobile({ on: false, problem: "no-sim" }));
    await assert.rejects(noSim.hotspot.setHotspot(true), /No SIM card/);
    const noData = build({}, mobile({ on: false, problem: "" }));
    await assert.rejects(noData.hotspot.setHotspot(true), /Mobile data is off/);
    assert.equal(noSim.fake.calls.some((call) => call.args.includes("up")), false);
  });

  it("creates the profile, turns Wi-Fi on and activates with the password on stdin only", async () => {
    const { hotspot, fake: f } = build({ device: "wlan0:wifi\n", radio: "disabled" });
    await hotspot.setHotspotConfig("Jane's phone", "hunter2-secret", true);
    const callsBefore = f.calls.length;
    const reading = await hotspot.setHotspot(true);
    assert.equal(reading.on, true);
    assert.equal(reading.name, "Jane's phone");
    const calls = f.calls.slice(callsBefore);
    assert.ok(calls.some((call) => call.command === "nmcli" && call.args.join(" ") === "radio wifi on"));
    const add = calls.find((call) => call.command === "nmcli" && call.args[0] === "connection" && call.args[1] === "add");
    assert.ok(add);
    assert.deepEqual(add.args, [
      "connection", "add", "type", "wifi", "ifname", "wlan0", "con-name", "carlos-hotspot", "autoconnect", "no",
      "802-11-wireless.mode", "ap", "802-11-wireless.band", "bg",
      "802-11-wireless.ssid", "Jane's phone",
      "ipv4.method", "shared", "ipv6.method", "ignore",
      "wifi-sec.key-mgmt", "wpa-psk", "wifi-sec.proto", "rsn",
      "wifi-sec.pairwise", "ccmp", "wifi-sec.group", "ccmp", "wifi-sec.psk-flags", "2",
    ]);
    const up = calls.find((call) => call.command === "nmcli" && call.args[0] === "connection" && call.args[1] === "up");
    assert.ok(up);
    assert.deepEqual(up.args, ["connection", "up", "carlos-hotspot", "passwd-file", "/dev/stdin"]);
    assert.equal(up.stdin, "802-11-wireless-security.psk:hunter2-secret\n");
    for (const call of calls) assert.equal(call.args.join(" ").includes("hunter2-secret"), false, "the password is never in argv");
  });

  it("modifies the profile when the name changes and turns off with connection down", async () => {
    const { hotspot, fake: f } = build({});
    await hotspot.setHotspotConfig("First", "password-one", true);
    await hotspot.setHotspot(true);
    await hotspot.setHotspot(false);
    assert.equal(f.calls.some((call) => call.args.join(" ") === "connection down carlos-hotspot"), true);
    assert.equal((await hotspot.hotspot()).on, false);
    await hotspot.setHotspotConfig("Second", "", true);
    await hotspot.setHotspot(true);
    const modify = f.calls.find((call) => call.args[0] === "connection" && call.args[1] === "modify" && call.args.includes("Second"));
    assert.ok(modify);
    assert.deepEqual(modify.args, ["connection", "modify", "carlos-hotspot", "802-11-wireless.ssid", "Second"]);
    assert.equal(f.calls.filter((call) => call.args[1] === "add" && call.args[0] === "connection").length, 1);
    const up = f.calls.filter((call) => call.args[1] === "up" && call.args[0] === "connection").pop();
    assert.equal(up?.stdin, "802-11-wireless-security.psk:password-one\n", "an empty password keeps the current one");
  });

  it("restarts a running hotspot when the config changes", async () => {
    const { hotspot, fake: f } = build({});
    await hotspot.setHotspotConfig("Before", "password-one", true);
    await hotspot.setHotspot(true);
    f.calls.length = 0;
    const reading = await hotspot.setHotspotConfig("After", "password-two", false);
    assert.equal(reading.on, true);
    assert.equal(reading.name, "After");
    assert.equal(reading.autoOff, false);
    const downs = f.calls.filter((call) => call.args[0] === "connection" && call.args[1] === "down");
    assert.equal(downs.length, 1);
    const up = f.calls.find((call) => call.args[0] === "connection" && call.args[1] === "up");
    assert.equal(up?.stdin, "802-11-wireless-security.psk:password-two\n");
    const modify = f.calls.find((call) => call.args[0] === "connection" && call.args[1] === "modify");
    assert.ok(modify?.args.includes("After"));
  });

  it("marks a failed start as failed until a later start succeeds or the config changes", async () => {
    const { hotspot, fake: f } = build({ failUp: true });
    await hotspot.setHotspotConfig("Phone", "password-one", true);
    await assert.rejects(hotspot.setHotspot(true), /password was not accepted/);
    assert.equal((await hotspot.hotspot()).problem, "failed");
    assert.equal((await hotspot.hotspot()).on, false);
    f.setFailUp(false);
    assert.equal((await hotspot.setHotspot(true)).problem, "");
    assert.equal((await hotspot.hotspot()).problem, "");

    const second = build({ failUp: true });
    await second.hotspot.setHotspotConfig("Phone", "password-one", true);
    await assert.rejects(second.hotspot.setHotspot(true), /password was not accepted/);
    assert.equal((await second.hotspot.hotspot()).problem, "failed");
    await second.hotspot.setHotspotConfig("Phone 2", "", true);
    assert.equal((await second.hotspot.hotspot()).problem, "");
  });
});

describe("hotspot config", () => {
  it("validates the name and password with plain reasons", async () => {
    const { hotspot, config } = build({});
    await assert.rejects(hotspot.setHotspotConfig("", "", true), /1 to 32 bytes/);
    await assert.rejects(hotspot.setHotspotConfig("   ", "", true), /cannot be blank/);
    await assert.rejects(hotspot.setHotspotConfig("x".repeat(33), "", true), /1 to 32 bytes/);
    await assert.rejects(hotspot.setHotspotConfig("é".repeat(17), "", true), /1 to 32 bytes/);
    await assert.rejects(hotspot.setHotspotConfig("Phone", "short", true), /8 to 63 characters/);
    await assert.rejects(hotspot.setHotspotConfig("Phone", "x".repeat(64), true), /8 to 63 characters/);
    await assert.rejects(hotspot.setHotspotConfig("Phone", "abc\ndefgh", true), /printable ASCII/);
    await assert.rejects(hotspot.setHotspotConfig("Phone", "okaypass", "yes" as unknown as boolean), /autoOff/);
    await assert.doesNotReject(hotspot.setHotspotConfig("a", "12345678", true));
    await assert.doesNotReject(hotspot.setHotspotConfig("x".repeat(32), "x".repeat(63), true));
    assert.equal(config.files.size, 1);
  });

  it("makes defaults once, saves them, and reuses them", async () => {
    const config = makeConfig();
    const first = new Hotspot({ configFile: "/hotspot.json", readConfig: config.readConfig, writeConfig: config.writeConfig });
    const made = first.config();
    assert.match(made.name, /^carlOS-[0-9A-F]{4}$/);
    assert.match(made.password, /^[a-z]+-[a-z]+-[a-z]+-\d{2}$/);
    for (const word of made.password.split("-").slice(0, 3)) assert.ok(HOTSPOT_WORDS.includes(word), word);
    assert.equal(made.autoOff, true);
    assert.equal(config.writes, 1);
    assert.deepEqual(config.files.get("/hotspot.json"), made);

    const again = new Hotspot({ configFile: "/hotspot.json", readConfig: config.readConfig, writeConfig: config.writeConfig });
    assert.deepEqual(again.config(), made);
    assert.equal(config.writes, 1, "the saved defaults are reused");
    assert.equal(first.password(), made.password);
  });

  it("writes the config file privately with mode 0600", () => {
    const dir = mkdtempSync(join(tmpdir(), "carlos-hotspot-"));
    try {
      const file = join(dir, "hotspot.json");
      const hotspot = new Hotspot({ configFile: file });
      const config = hotspot.config();
      assert.equal(statSync(file).mode & 0o777, 0o600);
      assert.deepEqual(new Hotspot({ configFile: file }).config(), config);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});

describe("hotspot auto-off", () => {
  it("turns off after ten minutes with nobody and not before", async () => {
    let now = 1_000_000;
    const { hotspot, fake: f } = build({}, mobile(), () => now);
    await hotspot.setHotspotConfig("Phone", "password-one", true);
    await hotspot.setHotspot(true);
    f.calls.length = 0;

    now += 599_999;
    const before = await hotspot.hotspot();
    assert.equal(before.on, true);
    assert.equal(f.calls.some((call) => call.args[1] === "down"), false);

    now += 1;
    const after = await hotspot.hotspot();
    assert.equal(after.on, false);
    assert.deepEqual(after.clients, []);
    assert.equal(f.calls.filter((call) => call.args[0] === "connection" && call.args[1] === "down").length, 1);
  });

  it("counts a client as seen and stays on while clients are joined", async () => {
    let now = 1_000_000;
    const options: FakeOptions = {
      stations: "Station aa:bb:cc:dd:ee:01 (on wlan0)\n\trx bytes:\t1\n\ttx bytes:\t1\n\tconnected time:\t1 seconds\n",
    };
    const f = fake(options);
    let stations = options.stations ?? "";
    const run: Run = (command, args, runOptions) => {
      if (command === "iw" && args[0] === "dev") return Promise.resolve(result(stations));
      return f.run(command, args, runOptions);
    };
    const hotspot = new Hotspot({
      run,
      mobileData: () => Promise.resolve(mobile()),
      configFile: "/hotspot.json",
      clock: () => now,
      readConfig: makeConfig().readConfig,
      writeConfig: makeConfig().writeConfig,
      readFile: () => "",
    });
    await hotspot.setHotspotConfig("Phone", "password-one", true);
    await hotspot.setHotspot(true);
    now += 300_000;
    assert.equal((await hotspot.hotspot()).on, true, "a client resets the idle timer");
    now += 300_000;
    assert.equal((await hotspot.hotspot()).on, true, "five minutes since the last client is not ten");
    stations = "";
    now += 300_000;
    assert.equal((await hotspot.hotspot()).on, true, "still five minutes since the last client was seen");
    now += 300_000;
    assert.equal((await hotspot.hotspot()).on, false);
  });

  it("never turns off by itself when autoOff is false", async () => {
    let now = 1_000_000;
    const { hotspot, fake: f } = build({}, mobile(), () => now);
    await hotspot.setHotspotConfig("Phone", "password-one", false);
    await hotspot.setHotspot(true);
    now += 30 * 60 * 1000;
    assert.equal((await hotspot.hotspot()).on, true);
    assert.equal(f.calls.some((call) => call.args[0] === "connection" && call.args[1] === "down"), false);
  });
});

describe("hotspotPassword", () => {
  it("answers the saved password through the network service", async () => {
    const config = makeConfig({ name: "Saved", password: "saved-password", autoOff: false });
    const f = fake({});
    const network = new Network({ run: f.run });
    const hotspot = new Hotspot({
      run: f.run,
      network,
      configFile: "/hotspot.json",
      readConfig: config.readConfig,
      writeConfig: config.writeConfig,
    });
    const service = networkService(network, hotspot);
    const method = service.methods.find((entry) => entry.name === "hotspotPassword");
    assert.ok(method);
    assert.equal(await method.invoke(new Args([])), "saved-password");
  });
});
