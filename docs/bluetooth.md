# Bluetooth

Bluetooth as the person meets it: turning it on and off, pairing a headset or a watch, seeing what
is connected, and forgetting a device. A design for review (2026-12-13); nothing below is built yet
except what "What exists" says.

## Contents

- [What exists](#what-exists)
- [What v1 does, and does not](#what-v1-does-and-does-not)
- [The model](#the-model)
- [Pairing needs an agent](#pairing-needs-an-agent)
- [The backend](#the-backend)
- [The carlOS API](#the-carlos-api)
- [Apps: Web Bluetooth](#apps-web-bluetooth)
- [The screens](#the-screens)
- [Audio](#audio)
- [The phone's chip](#the-phones-chip)
- [The plan](#the-plan)
- [Decided](#decided)
- [Still open](#still-open)

## What exists

- **The system.** BlueZ 5.86 runs on the phone and the desktop (`bluez`, `bluez-openrc`, from
  `carlos-phone` and `carlos-desktop`). On the Xiaomi its controller is powered once Wi-Fi is up
  (`carlos-xiaomi-excalibur`'s `bluetooth-after-wifi`), because the WCN399x crashes when nothing
  drives it; `carlos-sleep` keeps a stuck chip from blocking suspend. On the phone on 2026-12-13:
  powered, not pairable, not discoverable, nothing paired, and the adapter offers Audio Sink and
  Source (A2DP) and Handsfree (HFP) through PipeWire.
- **No agent.** No program answers BlueZ's pairing questions (a passkey to compare, a PIN to type);
  `bluetoothctl` is installed, `bt-agent` is not.
- **Heart-rate sensors** (the fitness work, `shell/src/heart.ts`, in progress): BlueZ read through
  `gdbus`, one `gdbus monitor` waking a refresh, an LE scan filtered to the
  Heart Rate service, pair and connect of the one picked, `heart.pick` and the system's Bluetooth
  picker sheet over the asking app. Its docs already name a "Settings › Bluetooth" where a picked
  sensor is forgotten; that page does not exist.
- **Audio routes for calls** (`shell/src/calls.ts`) already follow WirePlumber, Bluetooth included.
- **Nothing in Settings, Quick settings or the status bar** shows Bluetooth.

## What v1 does, and does not

Does:

- Bluetooth on and off (Settings and a Quick settings toggle), remembered across boots.
- My devices: the paired ones, connected or not; connect, disconnect, forget.
- Add a device: a scan while the page is open, the found devices by name and kind, pairing with the
  passkey or PIN asked in carlOS's own sheet.
- A headset or speaker as the sound output, and in calls (with what the phone's audio allows).
- The status bar's Bluetooth mark when on, and when something is connected.
- One BlueZ module in the backend that the heart-rate sensors use too.

- Apps talk to their own devices (a sensor, a watch, a scale) through Web Bluetooth, with carlOS's
  picker in place of Chromium's ([below](#apps-web-bluetooth)).

Does not (later, each its own decision): sending files (OBEX), sharing the connection (PAN),
other phones finding this one outside the pairing sheet, and a device's battery beyond what BlueZ
reports.

## The model

The backend keeps one picture, pushed to the page whenever BlueZ changes it:

```ts
interface BluetoothState {
  available: boolean;        // a controller exists and BlueZ answers
  powered: boolean;
  name: string;              // what other devices see ("carlOS", the hostname by default)
  scanning: boolean;         // only while Add a device is open
  devices: BluetoothDevice[];
}

interface BluetoothDevice {
  id: string;                // the address, as BlueZ keys it
  name: string;              // Alias, else Name, else the address
  kind: "headset" | "speaker" | "keyboard" | "mouse" | "watch" | "heart" | "phone" | "computer" | "other";
  paired: boolean;
  connected: boolean;
  battery: number;           // -1 when BlueZ does not know it (the fitness contract's convention)
  rssi: number | null;       // only while scanning
}
```

Kind comes from BlueZ's `Icon` and service UUIDs. Paired devices persist in BlueZ itself
(`/var/lib/bluetooth`); carlOS keeps no second list.

## Pairing needs an agent

BlueZ asks an agent, an object registered on the system bus, to confirm a passkey or supply a PIN;
without one, pairing a headset or keyboard fails or silently accepts. `busctl` can call BlueZ but
cannot be called back, so the backend alone cannot be the agent. Three ways:

1. **`bluetoothctl` as a child process** in agent mode (`agent KeyboardDisplay`, `default-agent`),
   its prompts ("Confirm passkey 123456 (yes/no)") read from its output and the answers written to
   it. Nothing new to build or package; prompts are text and can change between BlueZ versions.
2. **A small agent helper of carlOS's own** in C (`pkgs/`, like `chromium-launch`), statically
   built, that registers the agent and speaks one JSON line per question and answer over its
   standard input and output. Exact, but a D-Bus library to link statically (or a minimal wire
   client) and one more binary per architecture.
3. **`bt-agent` from bluez-tools**: fixed answers only (no passkey shown to the person), so a
   keyboard's PIN cannot be typed. Not enough on its own.

Recommendation: 1 now, behind one small interface in the backend, so 2 can replace it if the text
proves brittle.

## The backend

- `shell/src/bluetooth.ts`: the module. Reads adapters and devices from BlueZ's object manager,
  follows changes through the one `gdbus monitor` (shared with `heart.ts`, which becomes a user of
  this module rather than its own client), and runs the calls: `Powered`, `Alias`, `Pair`,
  `Trusted`, `Connect`, `Disconnect`, `RemoveDevice`. Discovery is not one of those calls: see below.
  Every call answers in plain words and never throws, as `heart.ts` does.
- The agent (above) runs only while Bluetooth is on; a question it receives becomes a
  `bluetooth.ask` event to the page, answered by `bluetooth.answer`; no answer in 30 s is a no.
- Pairable and discoverable are on only while Add a device is open.
- Power is BlueZ's `Powered`; on the Xiaomi the power-up waits for Wi-Fi as today.

What the phone taught (postmarketOS, BlueZ 5.86, a WCN399x, a QCY H3 in pairing mode), and what
the backend now does:

- **A discovery session belongs to the D-Bus client that started it and ends when that client
  disconnects.** `busctl call … StartDiscovery` exits at once, so BlueZ dropped the session and
  `Discovering` stayed false; `bluetoothctl --timeout 20 scan on`, one process kept connected,
  found twenty devices. Discovery is therefore owned by the long-lived `bluetoothctl` from
  `bluetooth-agent.ts`: the system's scan writes `menu scan`, `transport auto`, `back`, `scan on`
  (and `scan off` to stop), and a heart-rate scan writes `transport le` with the Heart Rate UUID
  filter. One session is shared: `Bluetooth` owns it and `Heart` is given it in `backend.ts`, so a
  heart scan and the system's scan do not race each other for the adapter.
- **`busctl --json` cannot carry these dictionaries.** A scanned device's `ManufacturerData` is a
  dict keyed by `uint16`, and `busctl --json=short … GetManagedObjects` exits 1 with no output as
  soon as such a device is present; the backend read that as "no Bluetooth". Reads now go through
  `gdbus call … GetManagedObjects`, whose GVariant text is parsed by `shell/src/gvariant.ts` (see
  its one captured output, `shell/test/fixtures/bluez-managed-scan.txt`). Calls and property sets
  that return nothing (`Powered`, `Alias`, `Pair`, `Trusted`, `Connect`, `Disconnect`,
  `RemoveDevice`) still go through `busctl`.
- **Availability is "BlueZ is absent or has no adapter", not "a read failed".** A failed read keeps
  the last good state, writes one `carlos-shell: bluetooth: <what> failed: <reason>` line in the
  journal (not repeated for the same failure in a row) and retries on the next change. Every failed
  action writes the same kind of line besides its plain-words answer.
- **A scan floods the monitor** with RSSI and property changes many times a second, so a refresh
  while `Discovering` is debounced by about 500 ms instead of one read per signal.
- **BlueZ's default name** is `BlueZ` or `BlueZ <version>`, not the hostname. The first time the
  adapter is read with that name, the backend sets its `Alias` to `os.hostname()` once.
- **Every call has its own timeout**: pairing waits up to 60 s for the person, connecting 30 s,
  disconnecting 15 s, and property sets and forgetting keep 5 s; a call killed at its timeout
  answers in plain words, naming the device when it is known ("QCY H3 did not answer in time"), not
  "the call failed".
- **A successful pair and trust connects the device** when its kind is headset, speaker, keyboard,
  mouse or other; a failed connect is journaled but still answers the pairing as done, with the
  device left paired.

## The carlOS API

A new area for the shell page (`shell/contract.ts`), privileged: the page only, not apps.

| Method | Answer |
|---|---|
| `bluetooth.state()` | `BluetoothState` |
| `bluetooth.setPowered(on)` | the new state |
| `bluetooth.setName(name)` | the new state |
| `bluetooth.scan(on)` | the new state; off by itself after 30 s |
| `bluetooth.pair(id)` | `{ ok, reason }` |
| `bluetooth.connect(id)`, `bluetooth.disconnect(id)` | `{ ok, reason }` |
| `bluetooth.forget(id)` | `{ ok, reason }` |
| `bluetooth.answer(askId, accept, pin?)` | nothing |

Events: `bluetooth.state` (the whole state, on every change) and `bluetooth.ask` (`{ askId, device,
kind: "confirm" | "pin" | "passkey", passkey? }`). This is the system's own Bluetooth: an app never
gets it; apps use Web Bluetooth.

## Apps: Web Bluetooth

Two kinds of Bluetooth, two interfaces. The system's (the adapter's power, pairing a headset or a
keyboard, classic audio devices, forgetting) is the backend's API above, for the shell page only.
An app talking to its own device (a heart strap, a watch, a scale, a toy) uses Web Bluetooth, the
web's standard: `navigator.bluetooth.requestDevice` with the services it wants, then GATT reads,
writes and notifications. Light apps, installed sites and PWAs then all use one API documented
everywhere, and carlOS does not grow a GATT API of its own to keep in step with the standard.

Tried on the phone on 2026-12-13 with Alpine's Chromium 158, in a throwaway browser:

- Off by default on Linux (`navigator.bluetooth` is undefined). With `--enable-features=WebBluetooth`
  and `--enable-blink-features=WebBluetooth` it is there and `getAvailability()` answers true.
- `requestDevice` opens Chromium's device chooser, which the DevTools protocol hands to the
  backend: `DeviceAccess.enable`, then `DeviceAccess.deviceRequestPrompted` with the devices found
  so far (it fired 90 times in 12 s as the scan found the devices nearby), answered by
  `DeviceAccess.selectPrompt` or `DeviceAccess.cancelPrompt` (the page's promise then rejects with
  `NotFoundError`, as when a person cancels).

So the backend shows carlOS's own picker sheet over the asking app (the fitness work's heart-rate
picker, generalised) and answers Chromium with the device picked.

**The permission.** An app declares `bluetooth` in its record's `uses`. Declared, its request opens
the picker with no prompt before it: the picker is the consent (the person picks one device, or
none), as the standard intends. Not declared, the backend cancels the request without showing
anything, as carlOS does for every use an app did not declare. A device picked stays the app's
(Chromium remembers it per origin, `navigator.bluetooth.getDevices()` finds it again) until the
person removes it in the app's permissions in Settings. The permission is documented with the next
API level, with `heart.pick` either kept as a shortcut over this or folded into it, decided with
the fitness work.

## The screens

Following `design/GUIDELINES.md`; each row is the Settings list-row pattern the other pages use.

- **Settings › Bluetooth** (`carlos-settings-bluetooth.js`): the switch at the top; "Visible as
  carlOS" with the name editable; **My devices**, each with its kind's icon, connected or not, and
  its battery when known; tapping one opens its sheet (Connect or Disconnect, Forget); **Add a
  device**, which starts the scan, lists what it finds under the paired ones, and stops when the
  page closes.
- **The pairing sheet** (`carlos-sheet`): "Pair with Sony WH-1000XM4?" with the passkey large when
  there is one to compare ("Does it show 123456?" Yes / No), or a field for a PIN; it is the
  `bluetooth.ask` event's answer.
- **Quick settings**: a Bluetooth toggle beside Wi-Fi; a long press opens Settings › Bluetooth.
- **The status bar**: the Bluetooth mark while on, filled while something is connected.
- **The heart-rate picker** (fitness) becomes this picker filtered to heart sensors.
- **The demo backend** answers all of it with two paired devices and two found ones, so the page
  works in a tab.

## Audio

PipeWire and WirePlumber already handle A2DP (music) and HFP (calls) once a device is connected;
carlOS's part is choosing the output. Settings › Sound lists a connected headset among the outputs,
and a call's route button gains it (`calls.ts`'s routes). On the Xiaomi a call's audio runs through
the modem's own path (q6voice); whether HFP can carry it there is unknown and is the first thing to
try on the phone.

## The phone's chip

The WCN399x crashed a minute after setup when nothing drove it; with `bluetoothd` running it powers
up and scans on most boots, and on some its first command times out. Turning Bluetooth off in
Settings must power the adapter off through BlueZ only, never unload the driver, and turning it on
must survive one timeout (retry once, then say it failed in plain words).

## The plan

1. The backend module and the agent, with tests against a fake bus (as `heart.ts` has); `heart.ts`
   moved onto it, together with the fitness work's owner.
2. The contract, the demo handlers, Settings › Bluetooth and the pairing sheet; Quick settings and
   the status bar.
3. On the phone: a headset paired and playing, a keyboard paired with a PIN, a heart strap through
   the picker, a call through the headset; the desktop VM with a USB dongle if one is at hand.
4. Audio routing in Settings › Sound and calls.

## Decided

- **The agent:** `bluetoothctl` as a child process, behind one small interface, so a helper of
  carlOS's own can replace it.
- **Calls over Bluetooth on the Xiaomi:** in v1 if HFP carries the modem's audio when tried on the
  phone; otherwise music first and calls after.
- **Apps:** Web Bluetooth with carlOS's picker, declared as `bluetooth` in `uses`, no prompt beyond
  the picker; documented in the next API level.
- **The name:** the device's hostname, as BlueZ already answers, editable in Settings › Bluetooth.

## Still open

- Which Chromium switch is needed for Web Bluetooth (both were passed together in the test).
- Revoking a picked device for an app: Chromium keeps it per origin; how the backend removes one
  (site settings over the DevTools protocol, or the profile) is to be found.
