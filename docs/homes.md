# The homes: one arrangement, two looks

Written and agreed 2026-12-28; [the order of the work](#the-order-of-the-work) says what is built.
The boards are `design/homes`.
It covers the phone's two homes, Metro (Start's tiles, drawn by the shell) and Mustache
(`apps/home-mustache`, a home package): changing, moving, removing and adding what is on them,
Metro's room, and how the two share their logic so neither falls behind the other.

## What there was before

**Neither home can be arranged.**

- Metro's tiles are a fixed list in the code (`system/shell/src/lib/home.js`).
- Mustache's first block starts with nine apps named in the code (`PINNED` in `lib/home-apps.js`).
- The dock is written in the code, once per home.
- The only choice a person has is Pin to Start on the sheet that installs an app. It is on by default,
  and later only a game's update sheet shows it again. carlOS's own apps have no such choice.
- The Studio boards (`design/studio`) already say a word can be held and moved. That was never built.

**Metro drops tiles without saying so.** `design/GUIDELINES.md` decided that Start fits the screen
and does not scroll, and that the rest is in All apps. The grid keeps that rule by removing the
tiles of lowest priority. Installed apps are pinned by default, so Start fills up by itself. The
places kept for the first two pinned apps have a lower priority than the ones added later, so the
oldest go first. Measured with the shell's own list and grid code on a 360 × 800 screen, with tasks
for today:

| Apps pinned | Left out |
|---|---|
| up to 4 | nothing |
| 6 | Settings |
| 8 | Settings, Files, the 2nd app pinned |
| 12 | Settings, Files, the 1st, 2nd, 10th, 11th and 12th |

**The two homes do not show the same things.**

| | Mustache | Metro |
|---|---|---|
| The running workout, with Pause and Lap | yes | no |
| Apps' live lines, with their action | yes | no |
| Apps with notifications waiting | yes | Messages' tile only |
| Counts on apps | every app | Phone and Messages in the dock |
| The song, its controls | yes | yes, with the cover |
| Today's tasks | the next one | three, which can be checked off |
| What an app puts on its tile (`tile.set`) | no | yes |
| Marks stay readable on any theme (the contrast rule) | yes | no, its colours are fixed |
| Every app can be reached from the home | yes, by swiping | All apps only |

So Metro is behind on what is live, and Mustache is behind on `tile.set`. Three of Metro's tiles
(Runs, Suggested, Workshop) wait for events that no part of the backend sends: on a phone they are
only doors to Tasks, Gallery and Settings.

**Why they drift.** Mustache's values are put together inside `controllers/host-api.js`, for packages
only. Metro's tiles each read the shell's controllers directly. A new thing to show has to be
written twice, and the workout and the live lines were written once.

## The design

### One arrangement

A person has one arrangement, and every home draws it:

    { version: 1,
      pages: [ [ { id: "tile:me", size: "large" }, { id: "files", size: "small" }, … ], … ],
      dock:  [ "phone", "browser", "messages", "camera" ] }

- An item is an app (`files`), a folder (`folder:studio`) or a live tile (`tile:today`).
- The order in a page is all that is kept. The grid packs it, so there are no holes to manage.
- `size` is Metro's (small, wide, large, full, strip); each kind of item says which it can take.
- Mustache draws the apps and folders in the same order and passes over sizes and live tiles,
  since its lines already say those things.
- It is one value in the settings row. Nothing is saved until the first change: until then each
  home shows its own default, which is what it shows today. The first change saves the arrangement
  on screen, and from then on both homes follow it. Saved from Mustache, it gets Metro's live tiles
  at the front of the first page.
- An app that is uninstalled leaves it. An id nobody knows is skipped, not an error.

### Metro gets pages

A page fits the screen and does not scroll, as now. What does not fit goes on the next page, and
nothing is dropped. A swipe moves between pages; All apps stays after the last one. Squares above
the dock show where the person is, only when there is more than one page. The mustache returns to
the first page; from an app, it goes back to the page the app was opened from. On a smaller screen a page that is too full continues on one after it, without
changing what is saved. A tile that grows (a workout) takes its room from Today and the player; it
never pushes another tile to another page.

*Considered and not taken: one tall page that scrolls, as Windows Phone had.* It is simpler, since
there are no page edges. But a tile's place would depend on how far one has scrolled, and Mustache
already pages sideways, so the two homes would move differently.

### Arranging

- **Metro.** Holding a tile makes the page step back and marks that tile, with a cross to remove it
  and a corner to change its size. Dragging moves it, across pages too. Add and Done are below.
- **Mustache.** Holding a word opens the person's order and the rest on one screen.
- **Adding** is one sheet, carlOS's own, for every home: live tiles, then apps. All apps and the
  App Store's installed list offer Pin to Start and Remove from Start.
- The dock's four are changed the same way.
- Without a finger: remove, change size, move earlier and move later are named actions, so a
  keyboard and a screen reader can do everything.

### One core, two looks

| Layer | Where | What it holds |
|---|---|---|
| The rules | `packages/carlos-ui/home/arrange.js` | Pure functions: add, move, remove, resize, cut into pages, the default. Tested in node. |
| Holding and dragging | `packages/carlos-ui/home/` | One gesture for both looks: hold, lift, follow, turn the page at the edge. |
| **The home's controller** | `system/shell/src/controllers/home.js` (new) | The arrangement and every value a home shows: apps with their marks, counts and lines; the workout, the song, today, the weather; and what can be done. |
| The looks | `carlos-start` and its tiles; `apps/home-mustache` | Drawing only. |

Metro reads the controller directly. Mustache gets the same values through the host API, which
stops building its own. A test gives both homes one set of values and fails when one of them leaves
out something the other shows, unless the difference is listed with its reason.

Metro stays in the shell and does not become a package. It is what stands in when a package fails
to draw and in safe mode, so it cannot depend on a frame.

The host API needs a new level (12): `home.apps` also gives the pages; `home.arrange` takes one
change (move, remove, resize or add); `home.pick` opens the Add sheet. The shell checks every
change. A home package that knows none of this still follows the arrangement.

### What changes for someone upgrading

Nothing moves. Metro shows today's Start in today's order, with the tiles it was dropping on a
second page. Runs, Suggested and Workshop become what they already are on a phone: Tasks, Gallery
and Settings. Mustache's first block stays as it is. The `start` flag of an installed app only
fills these defaults, and is not read once an arrangement is saved.

A newly installed app is still added by default, now at the end of the last page.

## The order of the work

1. **The core** (built 2026-12-28). The rules, the controller and the saved arrangement; both homes
   read it. Metro has pages, so nothing is dropped. Nothing saves an arrangement yet: step 2 does.
2. **Arranging Metro**: hold, move, remove, resize, Add, the dock, Pin to Start in All apps.
3. **Arranging Mustache**: API level 12 and its screen.
4. **Catching up**: the workout, live lines, counts and the contrast rule in Metro; `tile.set` in
   Mustache; the test that keeps them level.

Later, not in this plan: folders the person makes, the tablet's and the desktop's Start on the same
arrangement (step 1 keeps them working as they are), and an arrangement per profile.
