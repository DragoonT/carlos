# Building the Browser, the tools pane, Carlos at work and Video's tools

The plan to build what `design/browser` and `design/video-editor` draw (`docs/browser.md`,
`docs/video-tools.md`), from a survey of the code on 2026-12-16. Each step names what exists, what
it adds, where, and how it is checked; the steps are ordered by what depends on what. It ends with
the end-to-end test of Carlos editing a video, on the laptop, live and on the phone.

## What exists, in short

| Area | Exists | Missing |
|---|---|---|
| WebMCP in the backend | Tools listed and called per frame, owners app or site, timeouts and cancel (`system/backend/src/webmcp.ts`, `contract.ts` `webmcpTools`, `webmcpCall`) | An event when a frame's tools change; which frame is in front (a tab, a window) |
| Carlos's loop | Tools read again after each call, `use_new_tool`, the gate, one last undo (`packages/carlos-ai/loop.ts`) | A real stop (no `AbortSignal` anywhere: `cancel()` in `controllers/carlos.js` only hides later events, so a tool can still run after Cancel), pause, words added mid-task, a history of the task's steps, undo of the whole task |
| Carlos's face | Phases idle to error, a full-screen face, the site's confirmation (`views/carlos-face.js`, `lib/carlos-confirm.js`) | The strip that leaves the app visible, the edge, the tag, paused and take-over states, what he sees in the app in front |
| The Browser | Address (bottom on a phone), tabs page with downloads, a new tab of installed apps, More (forward, reload, new tab, downloads, site permissions, zoom), site permissions, Store's Add a site (`views/carlos-browser-*.js`, `controllers/browser.js`) | Tools mark, the site sheet from the lock, find in page, Reader and Listen, Share, bookmarks, read later and history (only in-memory back and forward), private tabs (every tab is `persist:web`), error pages (a failed load is only logged), Install from the Browser |
| The tools pane | Nothing in the shell lists tools; Light validates JSON Schema and has form renderers for models (`@lightstart/form`) | The pane, the edge gesture and handle, forms from a tool's schema, answers, What ran here, the per-site choice for Carlos, demo fixtures (the demo backend answers no tools) |
| Video's core (`packages/carlos-studio`) | Projects and timelines as files, clip operations (`timeline/ops.js`: patch, remove, add, `splitLayer`), volume as a keyframe channel, word-timed transcripts from the library and captions from them (`lib/captions-build.js`), an undo stack of file snapshots (`host/index.js` `history`: labels only, in memory, one step at a time) | Cutting by words with the rest closing up, pauses and filler words found from the transcript, ducking from the speech spans, who made each step, undo since a point, a history that survives a reload |
| Video's tools (`apps/video/src/lib/tools.js`) | list, describe, make, render, render status | Every edit tool, read transcript, find moments, what changed, send to Posts, delete |
| Video on a phone | The desktop editor (the creator-apps session's) | The 390 px layout: stage, transport with undo, words, timeline and layers pivots, the command bar |

## Who works where

This session builds the shell and Carlos (`system/shell`, `system/backend`, `packages/carlos-ai`).
`apps/video` and `packages/carlos-studio` are the creator-apps session's: steps V1 to V4 are
agreed with it first, then built by whichever session it says. `packages/carlos-models` is shared:
new models (history, bookmarks) are their own small commits.

## Step 0: the four unknowns, answered first

Each is a short spike with a written answer in this file before the step that needs it.

1. **Which frame is in front.** A tool's `frame` key is the backend's `session|frameId`; the shell
   knows the front window (`controllers/windows.js`) and the active tab (`controllers/browser.js`).
   Find how to tie a `<controlledframe>` element to its DevTools target (its URL and a marker the
   shell sets, or the target's `openerId`), so the backend can say which tab or window a tool
   belongs to.
2. **Find in page in a controlled frame**: whether `<controlledframe>` has `find()` as `<webview>`
   had, or it goes through `executeScript` and the CDP.
   **Answered (2026-12-16, a spike in the real backend's Chromium 158):** `<controlledframe>` has no
   `find()` (its prototype is `WebViewElement` without it). The CSS Custom Highlight API through
   `executeScript` does it without touching the page's DOM: text ranges from a `TreeWalker`, two
   highlights (`carlos-find`, `carlos-find-active`) and their `::highlight` styles; the count, the
   active match, next and previous (scrolling it into view), and stop clearing both, in about 7 ms
   on a small page. `window.find` works but gives no count. Limits: iframes need it run in each
   frame, open shadow roots need their own walk, a match split across elements is missed.
3. **The page's text**: Readability-style extraction through `executeScript` (licence checked), or
   the accessibility tree over the CDP, for Reader and for Carlos.
   **Answered (same spike, a 1,478-word test article with nav, ads and images):** Reader uses
   Mozilla's Readability 0.6.0 (Apache-2.0, 90 KB unminified, cached on the page after the first
   call): title, byline, clean text without nav, ads or footer, the article's images with their
   `src` and `alt`, about 9 KB, 33 ms the first time and 5 ms after. Carlos reads the accessibility
   tree (`Accessibility.getFullAXTree` in the frame's session, about 11 ms, 239 nodes) turned into
   text without the banner, navigation, contentinfo, complementary, search and toolbar landmarks:
   it works on any page, not only articles, and leaves hidden content out; Readability first for
   an article, the tree for everything else.
5. **Correcting a line with the agents on the host**: the chat model's messages can be rewritten,
   but Claude's and opencode's conversations cannot; the likely way is a new agent session seeded
   with the task so far, the corrected line in place, told to go on from it. Try it live.
4. **Telling Carlos something mid-task with the agents on the host**: Claude and opencode take a
   new user message only between turns; the phone's loop can carry the person's words in the next
   tool result, as `use_new_tool`'s note does. Try it live with both.

## Step 1: the foundations

1. **A real stop.** An `AbortSignal` through `runTurn`, `Model.turn` (the host models abort their
   fetch and post `/v1/cancel`, which exists), the chat model, and `webmcpCall` (the backend's
   `cancelInvocation` exists). Stop ends at once: no tool runs after it. Tests: a scripted model
   whose second call never runs after Stop; a frame tool cancelled mid-call.
2. **Pause and Continue.** The loop finishes the step under way and waits on a resume; the
   person's words while paused (Step 0.4) go into the next result. Tests in `loop.test.ts`.
3. **The task's history.** The loop keeps every step (tool, input, app or site, outcome, its undo)
   instead of one `lastUndo`; `done` carries them; Undo all runs the steps' undos in reverse.
4. **Correcting a line** (`docs/browser.md`, Correcting him): the history is editable. Editing the
   heard words runs the task again from them; editing a step's line undoes the steps after it (those
   that can be; the rest are named), keeps the steps before it, and goes on with the corrected line
   as that step's outcome (Step 0.5 for the host's agents). A corrected line is marked as the
   person's. Tests: a scripted model's later steps undone and redone from a corrected outcome; a
   step that cannot be undone named, never run twice.
5. **Tools changing as an event.** The backend emits `webmcpChanged { frame, owner }` on
   added, removed, navigation and detach (a new event in `contract.ts`); `docs/api` if it reaches
   apps. The loop and the pane stop polling.
6. **What is in front.** From Step 0.1: `webmcpTools` answers each tool's tab or window; the turn
   gets the front app or site, its tools first and its name in the eyebrow.

## Step 2: the tools pane

1. The pane view (`carlos-tools-pane`), always for the thing in front; at home (no app in front)
   carlOS's own pane, the system's controls as its tools (Carlos's built-in device tools, run by
   hand); opened by a swipe in from the right edge (the outer 16 px,
   over any app) and by the address's wrench; the handle for three seconds when the front frame's
   tools appear. Docked at a desktop window's right.
2. The list: title, the description as the owner's words, what it does (reads only, changes
   something, asks you first; carlOS's own apps: can be undone where the app says so).
3. **A form from a tool's schema**: `fromJsonSchema` into `T` fields, drawn with Light's form
   renderers (text, number, a choice, a switch, required); the submit named for the tool. Checked
   with the same strict `checkJson` as Carlos's calls.
4. The answer: fields as lines, a list as rows, the raw JSON behind a toggle, untrusted content
   marked; errors and timeouts in plain words.
5. What ran here: a log of tool runs per owner (who, when, the answer's first line), 30 days, in
   the backend's state; the pane's last part and the site sheet's row read it.
6. The per-site choice for Carlos (read without asking, ask before everything, never), stored
   with the site's permissions and honoured in `frameTools`; private tabs never offer tools.
7. Ask Carlos at the pane's foot, with suggestions from the tools.
8. Demo fixtures: the demo backend lists largo.rio's three tools and answers them, so the pane
   can be tried with `?backend=demo`.
Checks: Node tests for the schema form and the log; a browser test of the pane; the e2e of
Step 6.

## Step 3: Carlos at work

1. The face's strip mode: the app stays, the strip above the bar says what he does, where and
   which step; the edge in the ground's colour (amber where the ground would not show); paused
   dims it.
2. Pause, Take over (touches go to the app, the loop waits), Continue (the loop reads what
   changed: the app's own history or the page), telling him something while paused, Stop.
3. The end: every step with where it ran and who did it, Undo all beside Keep; Stopped lists
   done and not done.
4. Every line editable in place, the keyboard up, what depends on it marked to be redone, Run it
   again or Go on from here; corrected lines with the YOU mark.
5. **The tag in the app**: carlOS tells the app in front that Carlos acts in it
   (`assistant.acting { step, tool }`, an event on the next API level), so an app can mark what he
   changes (Video's spans in amber). Sites get no event; the strip names the site.
6. Holding the mustache over an app or site: what he sees (its name, its tools, for a page its
   title), suggestions from them.
Checks: controller tests per state; `carlos.browser.test.js` through each state.

## Step 4: the Browser

In this order, each its own commit, each with its tests and the board it builds:

1. The address as drawn: the field with the lock, the host, the tools mark (Step 1.5) and the
   blocked count; forward, reload and downloads into More on a phone.
2. The site sheet from the lock: identity, permissions (today's sheet), what it stores and Clear
   (the backend's `clearSiteData`, exposed), what was blocked, Install as an app (the Store's
   `inspectSite`), its tools and Carlos's choice.
3. More: the twelve commands, Install, zoom.
4. Error pages: offline, unreachable, a wrong certificate (read from the load's error), blocked.
5. Private tabs: an in-memory partition per private session, the inverted surface, nothing kept.
6. History, bookmarks and read later: models in `@carlos/models`, the library page, the start page
   from them, a bookmark to Start.
7. Find in page (Step 0.2), Reader and Listen (Step 0.3, Carlos's voice), Share (people, link, QR,
   PDF into Files).

## Step 5: Video

1. **V1, the core's edits** (`packages/carlos-studio`): cut words with the rest closing up (the
   transcript's times to the clips' in and out points, captions rebuilt), cut a range, filler words
   (a list per language), pauses from the gaps between words, music ducked from the speech spans
   (volume keyframes), split, trim, move, add media and music, text, caption style, reframe. Each
   a pure function over a timeline and a transcript, with a Node test on a fixture project.
2. **V2, the history**: each step with an id, a label, who made it (the person, Carlos, a tool
   run by hand), the length before and after; undo since a step; kept with the project so it
   survives a reload.
3. **V3, the tools** in `apps/video/src/lib/tools.js`, as `docs/video-tools.md` lists them, each
   answering what changed in the person's terms; the record's `actions` grows with them.
4. **V4, the phone layout** of the editor and the amber marks on `assistant.acting` (Step 3.4).

## Step 6: the end tests

### Video editing, end to end

1. **The core, in Node**: a fixture project (the episode, 0:48, five beats) with its transcript;
   remove fillers, tighten pauses, duck the music, trim; the timeline's length after each, the
   words gone from the captions, and undo restoring the files byte for byte.
2. **The real app, in real Chromium** (`system/backend/test/video-editing.e2e.test.ts`, like
   `system-people.e2e.test.ts` and `webmcp.e2e.test.ts`): the real backend, Video as a system app,
   the fixture in a temporary `Videos/Projects` and its transcript in the library. A turn of Carlos
   with a scripted model: open Video, then its tools through `use_new_tool`; then:
   - the project's timeline on disk is 0:48 → about 0:45, "um" and "so" gone, three pauses at
     0.25 s, the music's volume keyframes under the speech;
   - What changed lists three steps by Carlos;
   - **Pause** after step 1 runs nothing more until Continue; a trim by the test in between is
     named at the end;
   - **Stop** during step 2 leaves step 3 unrun (the abort, Step 1.1);
   - **Undo all** restores the original timeline file;
   - **correcting a step** (Tightened to 0.4 s) redoes only that step: the pauses are 0.4 s, the
     other changes unchanged;
   - **the video itself**: render the result and read the rendered file with `gst-discoverer`:
     its duration is the timeline's, within a frame.
3. **Live, with the agents** (`system/ai/suite`): tasks "cut the ums, tighten it and make the
   music quieter when I talk", "make it under 45 seconds", in English and Portuguese, against a
   simulated Video that answers as the core does; Claude and opencode, numbers in
   `docs/measurements.md`. Then once against the real app of the e2e, with Claude through the host,
   as a manual run.
4. **On the phone**: the build installed (asked first), the fixture project copied in, the request
   spoken while holding the mustache; the run recorded with carlOS's own screen recording, the
   rendered file's duration checked on the phone, and Undo all. Its time and memory in
   `docs/measurements.md`.

### The Browser and the pane, end to end

A local site like largo.rio (three tools) in the Browser's partition, in real Chromium: the wrench
counts 3, the pane lists them, Check availability run by hand answers three times, Carlos books
through the site's confirmation, What ran here lists both runs, and a private tab offers him none.

## Order and size

Step 0 and Step 1 come first, since everything stands on them. Then Step 2 and Step 3 together,
the Browser (Step 4) and Video (Step 5) after them in parallel, and Step 6's tests built alongside
the steps they check, not at the end. A step is done when its tests pass, `scripts/check --quick`
passes, its board matches a screenshot at 390 and 1440 px, and the docs say it is built.

## Where it stands (2026-12-16)

Built and committed: Steps 0 to 5 and the end tests of Step 6 on the laptop.

- **The end tests**: Carlos editing Video's real project with a scripted model
  (`apps/video/test/carlos-editing.test.js`), the same in real Chromium down to the rendered file's
  length and sound (`system/backend/test/video-editing.e2e.test.ts`), the Browser and the pane in
  real Chromium (`system/backend/test/browser-tools.e2e.test.ts`), and the suite's Video tasks live:
  Claude 4/4, opencode 4/4 (`docs/measurements.md`).
- **What the tests found and what was fixed**: Video did not start under carlOS (its demo's files
  were not in the bundle); its edits failed on a real project (a file:/// address given to the undo
  history); it never read the person's transcripts (it asked for library:all instead of
  library:read); an app's steps could not be undone by Carlos (the undo convention in
  `docs/webmcp.md`); ducking touched one fragment of the music; renders had no sound (the voice,
  the library's music and the ducking were all left out of the mix); the store still served API
  level 6; the phone's navigation bar was squeezed by a cascade-layer change in Light; and
  Chromium 158's WebMCP drops a tool's title, so the pane shows the name made readable.
- **On the phone** (Step 6, item 4, `docs/measurements.md`, "Carlos editing a video on the
  phone"): typed into Ask Carlos with DeepSeek through the paired Mac, 48 s to 44.75 s and a
  44.78 s render, in 164 s. The run found and fixed: Studio unavailable without a snippets folder,
  Video asking for the screen on opening, the right-edge swipe dead over apps, opencode refusing
  every tool for one empty input schema, the cuts lost to an open editor's stale copy, and Undo
  all saying "Undone" when nothing was.
- **Trust**: Video is a system app since 0.3.7, and Carlos trusts every app the person installed
  (`docs/webmcp.md`, "Whom Carlos trusts"); run 4 edited without a confirmation and Undo all
  restored the project byte for byte.
- **Open**: the request spoken rather than typed, and recorded
  with carlOS's screen recording; a run with Claude through the host (now logged in on the Mac); an app
  reinstalled while it runs keeps its old code until reopened; the stage and the project's poster
  showed the library hash instead of the video's frame, and Undo all's button drew over the step
  lines (both fixed 2026-12-17; exports had the same hash card, also fixed, docs/measurements.md).
