# Fitness

**Status: proposed (2026-12-12).** What carlOS's Fitness app should be, and what the system gives
it and any other app that moves with the person: a workout that keeps running with the screen off,
the route, the steps, a heart-rate strap, and a shared record the person controls. Its boards are
the Fitness band of `design/mobile`, drawn in the Mustache look in Cobalt.

## What exists

- **Location**: the backend reads the modem's GPS through ModemManager (`system/backend/src/location.ts`)
  while a frame uses `navigator.geolocation`, behind the asked `location` permission with its dot
  in the status bar ([permissions.md](permissions.md)). The excalibur gets a fix, indoors too
  ([porting.md](porting.md), GNSS).
- **Sensors**: the accelerometer and proximity over IIO through `iio-sensor-proxy`; rotation and
  proximity work. Nothing counts steps.
- **Bluetooth**: BlueZ drives the controller once Wi-Fi is up; a headset pairs and plays. Nothing
  reads a Bluetooth LE sensor.
- **Sleep**: the phone suspends (`s2idle`) 30 s after the screen goes off, and the session yields
  only to sound, a call, an upgrade and an ssh login. A run would stop recording at the first
  pocket.
- **Runs**, the Workshop's example app (`design/mobile`, Made apps), logs a run's distance and
  time. It shows what the person wants, and also what an app alone cannot do: it has no way to
  keep going with the screen off.

## What others learned

- **The platform keeps the session alive, the app owns the session.** Android runs a workout as
  a foreground service of the `health` or `location` type, with a notification the person can
  see; iOS gives a workout app a background session and a Live Activity on the lock screen;
  Wear OS's Health Services runs the exercise in the system and hands the app its samples. In each,
  the person can see that something is recording, and can stop it.
- **A shared record, with permission for each kind of data.** Android's Health Connect and
  Apple's HealthKit keep workouts, steps and heart rate on the device; an app reads or writes only
  the kinds of data the person ticked, and each record keeps the app that wrote it. Health Connect
  keeps a new app from reading history from before the grant unless it asks for that too.
- **The app keeps its own data as well.** Strava, OpenTracks and the gym loggers keep their full
  model (plans, routines, sets, segments) in their own storage and write a summary to the shared
  record. The shared record holds what other apps can understand, not the whole app.
- **Standard sensors need no vendor SDK.** Chest straps and most watches broadcast the Bluetooth
  Heart Rate Profile (service `0x180D`, characteristic `0x2A37`: beats per minute, RR intervals,
  sensor contact); Gadgetbridge and OpenTracks read it directly. GPX and FIT are the formats every
  service imports.
- **Counting steps all day takes a sensor hub.** Phones count steps in a low-power co-processor
  (Android's `TYPE_STEP_COUNTER`) while the main processor sleeps. Reading the accelerometer from
  the main processor while it sleeps does not work; keeping the processor awake to do it would
  drain the battery.

## The model

Fitness is an ordinary app. It keeps its own data and calls only what any app can call; it gets
no privileged access, so a store app or one the person makes in the Workshop can do everything
Fitness does. The system does only what an app cannot do alone:

1. **The session.** An app starts a workout; the system keeps the phone awake with the screen off
   (suspend held, the app's frame kept awake), records the GPS track and the heart rate, and shows
   the workout on the lock and the home with Pause and Lap, which work without unlocking. The
   person can always see that a workout is recording and can end it.
2. **The sensors.** The route through the existing `location` permission, steps and active
   minutes through a new asked permission, and a heart-rate sensor through the system's Bluetooth
   picker, which shares with the app only the device the person picked.
3. **The shared record**, optional. Workouts, routes, daily steps and heart rate, each record
   marked with the app that wrote it. An app reads or writes only the kinds of data the person
   allowed; Settings › Privacy › Fitness lists who reads and writes what, and deletes it.

Fitness writes its summaries into the shared record when the person leaves that on, and keeps
its plans, routines and each set in its own storage. Runs could read the person's runs from the
record without asking Fitness for anything.

## The carlOS API (level 5)

| What | How | Permission |
|---|---|---|
| Run a workout | `workout.start({ kind, gps, heart })`, from the front only; `workout.update`, `workout.pause`, `workout.resume`, `workout.lap`, `workout.end`; the event `workout.control` when the person acts from the lock or the home | `workout`, install |
| The route | `workout.sample` events with the position while a workout records `gps`; `workout.samples({ id, since })` reads back what the system kept | `location`, asked (the existing one) |
| Say a split | `workout.announce({ text })`: the screen wakes for a moment with the line on the lock, and the phone vibrates | `workout`, install |
| Steps and active minutes | `activity.today()`, `activity.days({ from, to })`; the mirrored value `activity.today` | `activity:read`, asked |
| What it is doing, with one action, on the home | `live.set({ label, text, action? })`, cleared with `null`; the event `live.action` when the person taps the action | `live`, install |
| A heart-rate sensor | `heart.pick()`: the system's Bluetooth picker; then `heart.connect({ device })` and the `heart.rate` event | none to pick; only the picked device |
| Read the shared record | rows of `workout`, `route`, `day`, `pulse` and `count` over `stores.request` | `fitness:read`, asked, narrowed to the kinds ticked |
| Write to it | the same rows, written as the app's own; an app changes or removes only its own records | `fitness:write`, asked, narrowed to the kinds ticked |

Never to an ordinary app: the GPS while no workout of its own is running and it is not in front;
another app's heart-rate sensor; the record's history from before the grant unless the sheet
asked for it.

### The methods in detail

- **`workout.start({ kind, gps?, heart? })`**: `kind` is `run`, `walk`, `ride`, `strength` or
  `other`; `gps` asks for the route (and the `location` prompt the first time); `heart` names a
  device from `heart.pick`. Only while the app is in front, one workout at a time on the phone (a
  second fails with `a workout is already running in <app>`). Answers `{ id }`. From here until
  `workout.end`, the system holds suspend, keeps the app's frame awake (its sleep exemption,
  counted in the task manager), runs the GNSS at 1 Hz when `gps` is set, and shows the status
  bar's location dot.
- **`workout.update({ id, title, figures, state? })`**: what the lock and the home show:
  a title ("Run · 5.24 km") and up to four `{ label, value }` figures, which the app computes
  (pace, the set, the rest left). At most once a second. The system never computes a figure for
  the app.
- **`workout.pause|resume|lap|end({ id })`**: from the app. The same actions from the lock or the
  home come to the app as the `workout.control` event `{ id, action, from }`, and the system
  applies pause and resume to its own recording at once, before the app answers.
- **`workout.sample`** events: `{ id, at, lat, lon, alt, accuracy, speed, heading, bpm? }`. The
  system also writes them to the workout's own file under the app's storage, so a frame that
  crashed or was killed reads them back with `workout.samples({ id, since })`. Nothing is lost
  between the two.
- **`workout.announce({ text })`**: at most one every 30 s; the lock shows the line for 4 s with a
  short vibration ("Kilometre 5 · 5:21"). Read aloud later, when carlOS has speech.
- **`live.set({ label, text, action? })`**: what the app is doing now, said once and drawn by
  whichever layout the person chose: a short label ("Push-ups"), the text ("40 today") and at most
  one action `{ id, label }` ("+20"). Mustache draws it as one of the home's lines, Metro on the
  back of the app's live tile, an Android-style home as a row of its widget; the lock shows it
  where Settings allows. A tap on it opens the app; a tap on the action sends `live.action`
  `{ action }` to the app, waking its frame if it sleeps, and the layout shows the app's next
  `live.set`. `null` clears it. One per app. The name follows the system's own word for an app's
  state (a live tile, a live app's state after its name), not any one layout's shape; `tile.set`
  (level 3) stays as it is, and Metro draws `live` on a tile whose app set none.
- **`activity.today()`** → `{ available, steps, activeMinutes, byHour }`, `byHour` 24 counts,
  `available` false where the phone has no step counter carlOS can read; the goal is the app's own;
  **`activity.days({ from, to })`** → one row per day, at most 366 days.
- **`heart.pick({ for? })`** → `{ device: { id, name } }` or `{ device: null }` when the person
  cancelled. The picker scans for the Heart Rate service only, names each device with its signal
  and battery, and pairs the one picked. **`heart.connect({ device })`** then subscribes;
  `heart.rate` events carry `{ device, at, bpm, rr?, contact? }`. A device belongs to the app that
  picked it until the person forgets it in Settings › Bluetooth.

### The shared record's models

- **`workout`**: `{ id, app, kind, start, end, seconds, movingSeconds, meters?, ascent?,
  energy?, avgBpm?, maxBpm?, sets?, title?, notes? }`; `sets` is a summary
  (`[{ exercise, reps, kg }]`) for a strength workout.
- **`route`**: `{ id, workout, app, points }`, the points as `[at, lat, lon, alt]`; GPX in and out
  is the app's to do (`files`), the record keeps the points.
- **`day`**: `{ date, steps, activeMinutes, byHour }`, written by the system's step counter only;
  apps may read it, never write it.
- **`pulse`**: `{ id, app, workout?, at, bpm }`, one heart-rate reading, kept at one per 5 s outside a
  workout.
- **`count`**: `{ id, app, exercise, reps, at }`, one row per add (twenty push-ups at 10:15). A
  day's total is the sum of its rows; a day with no rows has no total, not a zero.

Each row carries `app`, the one that wrote it. The read grant is narrowed to the kinds ticked on
the sheet, which the permission broker has not done before: today a grant is a capability, whole.
The narrowing is kept with the grant (`fitness:read` with `{ kinds: ["workout", "route"] }`) and the
rows are filtered in the shell, as `photos:read`'s rows are.

### New permissions

| Id | Name | Kind | Sentence |
|---|---|---|---|
| `workout` | Workouts | install | keep a workout running with the screen off and show it on the lock |
| `activity:read` | Your steps | asked | read your steps and active minutes |
| `fitness:read` | Your fitness record | asked | read your workouts, routes or heart rate |
| `fitness:write` | Your fitness record | asked | add workouts, routes or heart rate |
| `live` | Live state | install | show what it is doing on your home and lock, with one action |

`location` keeps its sign while in use; a running workout's own line on the lock is the sign that
the route is recording.

## The design in detail

### The services (`system/backend/src`)

- **`workout.ts`**: the one workout: start and end, a suspend inhibitor like the one a call
  holds (`platforms/phone/session.sh` yields to it), the frame's sleep exemption, the GNSS at 1 Hz through
  `location.ts`, the samples to the app's storage, the lock's and the home's block, the controls
  from the lock, the announce. If the app's frame dies, the recording goes on and the block says
  so ("Fitness stopped; still recording"); opening the app picks it up.
- **`activity.ts`**: the step counter. The spike decides where steps come from (see the plan);
  the counts per hour go into the `day` rows, kept 2 years.
- **`heart.ts`**: BlueZ over D-Bus: scan filtered to the `0x180D` service, pair, subscribe to
  `0x2A37`, parse the flags (8 or 16 bit, contact, RR), and the battery service. It reconnects when the
  strap comes back in range during a workout.
- **The record**: the four models in `packages/carlos-models`, served as rows through the
  broker's table (`system/shell/src/lib/host-rows.js`) with the narrowing above.
- **The API's tables**: `host-api.js` (methods at level 5, `API_LEVEL` raised, the level's entry
  in `LEVELS`), `permissions.js`, then `node scripts/host-api-reference` regenerates the
  reference.

### The system's surfaces (the shell)

- **The lock and the home**: a running workout is the system's block, from `workout.update`: it
  grows last on the Mustache lock and home, nearest the thumb, as music does, keyed Running (or
  Paused): the title, the figures, Pause and Lap; resting between sets shows the countdown. Metro
  shows the same on the lock's glance and on the app's tile. The day's line, `Moved` (the steps and
  the exercise last counted, with its +20), is not the system's: it is Fitness's one `live` line,
  so a phone without a fitness app shows no such line, and another app can draw its own.
- **The Bluetooth picker** (`heart.pick`): a sheet over the asking app, "Fitness wants a heart
  rate sensor", the devices found with signal and battery, Pair.
- **The access sheet** (`fitness:read`, `fitness:write`): the app, the kinds of data with a tick
  each, read or write said plainly, Allow and Don't allow.
- **Settings › Privacy › Fitness**: each app with what it reads and writes, opening its own page with
  a switch per kind of data; step counting on or off with what it costs; Delete the record.

### The app (`apps/fitness`)

A Light app like People and Music, on level 5, in Metro's red (`#e51400`, apart from Tasks' crimson and
Music's magenta). The red means recording: it is the app's mark, the dot of a workout recording and
the current heart zone, never a button; primary actions take the theme's primary as every app's do.
Its places are pivots on the phone and the nav pane on the desktop:

- **today**: the steps against the goal, leading; active minutes; the day by hour; today's
  workouts; Start.
- **history**: the weeks, each workout a row (its kind told by its glyph), the week's totals.
- **plans**: routines for strength (exercises with their sets, kg and reps, rest), saved routes
  later.
- **A workout**: choosing the kind (the last one first, the chosen one in full ink; Strength names
  the routine it starts), with what it needs (the GPS, the strap). Start never waits for a fix: the
  route begins when the GPS finds the person. A run's figures full screen, with the current
  kilometre and the last split rather than a map; Pause and Lap; paused, Resume and Hold to end, so
  a pocket or a stray tap never ends a run. A strength set with what was lifted last time, steppers
  for kg and reps, Done set, which starts the rest's countdown (it vibrates at the end). The summary
  is the run already saved: its title (editable), the route, the splits, the heart's zones, Share,
  Edit, and Delete under More with a confirm. A finished workout is never lost to a misplaced tap.
- **Counts**: exercises done any time, outside a workout: twenty push-ups now, twenty more an
  hour later, and the day's total grows by what was done. Adding is one tap: today's Counts
  under the steps, each exercise with its total, the times it was added, and buttons for the
  amount used last and its neighbours (+10, +20); holding one types another amount, and each add
  can be undone for a few seconds. Only what was logged counts: nothing is planned or pre-filled,
  so a day with none leaves no zero and no broken streak, and no reminder comes unless the person
  sets one. On the Mustache home, an exercise counted today is a line ("Push-ups · 40 today")
  with its +20 beside it, added without opening Fitness; a day with none has no line. Start's
  field takes "20 push-ups" and offers Add, as it adds a task.
- **Its own storage**: plans, routines, each set, the counted exercises, zones and goals. It writes each saved workout and
  its route into the shared record when the person allows, and exports GPX through Files.

## The boards

`design/mobile`, the Fitness band (Dec 12), Mustache in Cobalt: the home's `Moved` line and the
workout grown on it, the lock during a run, today, choosing a workout, a run (going, paused, done),
a strength set and the rest, Counts (today's tallies, the home's line with its +20, adding from Start's field), history, the Bluetooth picker, another app asking for the record, and
Settings › Privacy › Fitness.

## The plan

Each phase ends tested, committed and tried in the browser's demo; on the phone where only the
phone can tell.

1. **The spikes on the excalibur.** (a) A 30-minute walk with the screen off, suspend held: the
   track's quality, the fix's time to first position outdoors, and the battery it costs per hour,
   written in `measurements.md`. (b) Steps: whether the sensor hub exposes a step counter through
   `iio-sensor-proxy`, and whether it keeps counting in `s2idle` with `hexagonrpcd` stopped by
   `carlos-sleep`. (c) A Polar-class strap's `0x2A37` notifications through BlueZ for 30 minutes
   with the screen off.
2. **`workout.ts`** and the API's workout methods, with the lock and home block. *Verified*:
   unit tests with a fake GNSS; a browser test that the block's controls reach the app;
   a walk on the phone.
3. **`heart.ts`** and the picker. *Verified*: the parser on recorded notifications; the strap on
   the phone.
4. **The shared record**, its narrowed grants, the access sheet and Settings › Privacy › Fitness.
   *Verified*: browser tests that rows outside a grant never reach the frame; the reference
   regenerated.
5. **`activity.ts`**, if the spike found a counter that runs while the phone sleeps.
6. **The Fitness app** on level 5. *Verified*: its tests, `light carlos:check --sizes --sleep`, the demo,
   a run and a strength session on the phone.

## Still open

- **Steps without a sensor hub.** If the excalibur's hub cannot count while the phone sleeps,
  all-day steps are out of reach on it: the `Moved` line would show only the workouts' steps, and
  the line would say so rather than show a low number. Waking the processor to poll the accelerometer
  is not worth the battery.
- **Watches**: the Heart Rate Profile covers broadcasting watches; a watch's own workouts and
  sleep need its vendor's protocol (Gadgetbridge's work), not planned.
- **Maps**: the route is drawn as a line, with no map under it. Map tiles would be a network
  request per workout, to a server the person would have to choose; deferred.
- **Energy (kcal)**: an estimate from heart rate needs weight, age and sex in Fitness's own
  settings; left out until someone asks for it.
- **The grant's narrowing** is new to the broker; whether it should become a general feature
  (photos by album, files by folder) is a separate decision.
