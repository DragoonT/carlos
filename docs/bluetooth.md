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
- [Apps: one core, two APIs](#apps-one-core-two-apis)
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
- **Heart-rate sensors** (the fitness work, `system/backend/src/heart.ts`, in progress): BlueZ read through
  `gdbus`, one `gdbus monitor` waking a refresh, an LE scan filtered to the
  Heart Rate service, pair and connect of the one picked, `heart.pick` and the system's Bluetooth
  picker sheet over the asking app. Its docs already name a "Settings › Bluetooth" where a picked
  sensor is forgotten; that page does not exist.
- **Audio routes for calls** (`system/backend/src/calls.ts`) already follow WirePlumber, Bluetooth included.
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

- Apps talk to their own low-energy devices (a sensor, a watch, a scale) through the backend's
  core, with the carlOS API or the standard `navigator.bluetooth` over it, and carlOS's picker
  ([below](#apps-one-core-two-apis)).

Does not (later, each its own decision): sending files (OBEX), sharing the connection (PAN),
other phones finding this one outside the pairing sheet, and a device's battery beyond what BlueZ
reports.

## The model

The backend keeps one picture, pushed to the page whenever BlueZ changes it:

```ts
interface BluetoothState {
  available: boolean;        // a controller exists and BlueZ answers
  present: boolean;          // the machine has Bluetooth at all (rfkill, hci devices or BlueZ)
  powered: boolean;
  name: string;              // what other devices see ("carlOS", the hostname by default)
  scanning: boolean;         // only while Add a device is open
  devices: BluetoothDevice[];
  reason: string;            // why it is unavailable, in plain words; empty while available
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
2. **A small agent helper of carlOS's own** in C (`system/native/`, like `chromium-launch`), statically
   built, that registers the agent and speaks one JSON line per question and answer over its
   standard input and output. Exact, but a D-Bus library to link statically (or a minimal wire
   client) and one more binary per architecture.
3. **`bt-agent` from bluez-tools**: fixed answers only (no passkey shown to the person), so a
   keyboard's PIN cannot be typed. Not enough on its own.

Recommendation: 1 now, behind one small interface in the backend, so 2 can replace it if the text
proves brittle.

## The backend

- `system/backend/src/bluetooth.ts`: the module. Reads adapters and devices from BlueZ's object manager,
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
  `gdbus call … GetManagedObjects`, whose GVariant text is parsed by `system/backend/src/gvariant.ts` (see
  its one captured output, `system/backend/test/fixtures/bluez-managed-scan.txt`). Calls and property sets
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
- **When Bluetooth is unavailable the state says why**: the bluetooth OpenRC service is not running
  (the bluez bus name is absent), rfkill blocks a bluetooth entry (its soft or hard file), or BlueZ
  answers with no adapter. The Settings page and Quick settings tile stay shown whenever the
  machine has any Bluetooth at all (an rfkill bluetooth entry, `/sys/class/bluetooth`, or
  `/etc/init.d/bluetooth`), and hide only when it has none. Turning Bluetooth on while it is
  unavailable asks `carlos-root`'s `bluetooth-up` verb (rfkill unblock bluetooth, then
  `rc-service bluetooth start` if stopped), waits a few seconds for an adapter, and powers it on.

## The carlOS API

A new area for the shell page (`system/backend/contract.ts`), privileged: the page only, not apps.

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
gets it; apps use their own API ([below](#apps-one-core-two-apis)).

## Apps: one core, two APIs

Tried on the phone on 2026-12-13: Chromium's own Web Bluetooth (behind `WebBluetooth` switches on
Linux) works in a plain page, but not in a controlled frame, where every carlOS app runs: there
`requestDevice` answers "Web Bluetooth is not supported on this platform" before any chooser, so
carlOS's picker never gets the request. And a page's Bluetooth stops when the page is frozen (the
screen off, the app closed), which is why the heart-rate sensors already go through the backend.

So apps get Bluetooth from the backend, through two interfaces over one core:

- **The core** (`system/backend/src/bluetooth-gatt.ts`): every app connection to a low-energy device goes
  through BlueZ in the backend: connect, the GATT services and characteristics BlueZ resolved,
  read, write, and notifications (`StartNotify`, the `Value` changes through the one gdbus
  monitor). It keeps a connection while an app subscribes to it or a system session (a workout)
  needs it, and lets it go 30 s after neither does. Apps reach only low-energy GATT, only on
  devices granted to them, and never a service the Web Bluetooth blocklist keeps out (HID, the
  ones that pair or reset a device).
- **The carlOS API for apps** (level 5, the `bluetooth` use):

| Method | Answer |
|---|---|
| `bluetooth.pick({ services?, name?, namePrefix?, all? })` | `{ device: { id, name } \| null }`: carlOS's picker, filtered; the device picked is granted to the app |
| `bluetooth.devices()` | the app's granted devices, `{ id, name, connected }` |
| `bluetooth.connect({ device })` | `{ ok, reason, services: [{ uuid, characteristics: [{ uuid, properties }] }] }` |
| `bluetooth.disconnect({ device })` | `{ ok, reason }` |
| `bluetooth.read({ device, service, characteristic })` | `{ ok, reason, value }` (base64) |
| `bluetooth.write({ device, service, characteristic, value, response })` | `{ ok, reason }` |
| `bluetooth.notify({ device, service, characteristic, on })` | `{ ok, reason }` |
| `bluetooth.forget({ device })` | `{ ok, reason }`: the app gives the device back (`not granted` when it was not the app's) |

  Events: `bluetooth.value` (`{ device, service, characteristic, value }`) and
  `bluetooth.disconnected` (`{ device }`).
- **`navigator.bluetooth`**, the web's standard, as a layer over that API, put into the frames of
  apps that declare `bluetooth`: `requestDevice` (filters, `acceptAllDevices`, `optionalServices`),
  `getDevices`, a device's `gatt.connect()`, `getPrimaryService(s)`, `getCharacteristic(s)`,
  `readValue`, `writeValue(WithResponse|WithoutResponse)`, `startNotifications` and the
  `characteristicvaluechanged` and `gattserverdisconnected` events, with the standard UUID names
  (`heart_rate`, `battery_service`, ...) and the standard errors (`NotFoundError` when the person
  cancels the picker, `SecurityError` without the declaration). Web code written for Chrome runs
  unchanged; an app that needs more (a connection that outlives its page) uses the carlOS API.
- **The heart-rate API** becomes a shortcut over the core: `heart.pick` is the picker filtered to
  the Heart Rate service, `heart.connect` subscribes to its measurement, and the workout keeps
  recording with the screen off, as before; its calls do not change.

**The permission.** An app declares `bluetooth` in its record's `uses`; the picker is the consent
(the person picks one device, or none), with no prompt before it. A grant covers the picker's
filter services plus `optionalServices`, and nothing else on the device. A device picked stays the
app's until the person removes it in Settings › Privacy › Permissions › Bluetooth, or the app
forgets it; picking it again grants it again. An app that did not declare `bluetooth` gets
`SecurityError` from the layer and a refusal from the API, with nothing shown.

Chromium's own Web Bluetooth is off again: no switches, no chooser handed to the backend.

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
- **Apps:** one Bluetooth core in the backend; apps reach it through the carlOS API and through
  `navigator.bluetooth` as a standard layer over it; the heart-rate API is a shortcut over the same
  core; declared as `bluetooth` in `uses`, the picker being the consent (level 5).
- **The name:** the device's hostname, as BlueZ already answers, editable in Settings › Bluetooth.

## Still open

- Whether an app's connection may outlive its page outside a system session (a watch syncing in
  the background): not in this round; the core keeps a connection only for subscriptions and
  sessions.
