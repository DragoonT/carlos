# TODO

Five threads. The CSS series (1) needs nothing new and can start now; the USB image (5) is the
longest to test and can run in parallel; capture (2), then the studio (3) and editor (4), feed it.

## 1. Modern CSS video series (start now)

**The hook:** open on the finished control with no preamble — "I can't believe CSS can do this" —
then show the plain HTML, then a CSS tab that builds the look line by line, then back to the
result. One control per episode: checkbox, select, input, radio, range, file, button, details.

Format like the reference: a short vertical/square cut of a live demo, with a code panel and a
measurement on screen. 45–60 s, hook → result → HTML tab → CSS tab → result.

- [ ] Write the format: a board in `design/video/` with the beats, aspect ratios, type, colours,
      the hook variants, and where the code panel / HUD / captions sit.
- [ ] Settle the loop and try three hooks ("I can't believe CSS can do this", "This is just HTML",
      "No JavaScript. Just CSS."), and pick the one that holds attention.
- [ ] Build a **CSS lab page** template (`design/css/` or `design/test-pages/`): a stage, a toggle
      for broken/fixed, a debug overlay (hit areas, gaps, boxes), a dead-zone/measurement HUD, and
      a code panel with **HTML and CSS tabs** that scrolls to the lines being explained.
- [ ] Make a series template for `scripts/video/assemble` (or a sibling) that takes a CSS episode
      JSON: title, hook, demo take, HTML, CSS lines, payoff; exports 9:16 and 1:1 (and 16:9).
- [ ] Record the demo with the tools that already exist (`system/backend/tools/capture.ts` /
      Playwright), then switch to the capture app in thread 2 when it lands.
- [ ] Episode 1: **dead zones between nav links** — `li + li a::before`, `inset-block`,
      `inset-inline-end`, `inline-size: var(--gap)`.
- [ ] **Form controls queue** (each its own episode):
  - [ ] Checkbox as a toggle switch (`:checked`, `::before`, `transition`).
  - [ ] `<select>` with a custom options list (`appearance: base-select`, `::picker`, `:open`).
  - [ ] Text input with a floating label (`:placeholder-shown`, `:focus-within`, `:user-valid`).
  - [ ] Radio group as a segmented control (`:has(:checked)`).
  - [ ] Range slider with a filled track (`accent-color`, `::-webkit-slider-thumb`, `::-moz-range-*`).
  - [ ] File input as a drop zone (`::file-selector-button`, `:drag`, `:focus-visible`).
  - [ ] `<details>` accordion that animates (`interpolate-size`, `::details-content`, `calc-size`).
  - [ ] Button press and shine (`:active`, `@starting-style`, `color-mix()`).
  - [ ] Progress/meter styling (`accent-color`, `::-webkit-progress-value`).
  - [ ] Color input and swatch (`input[type=color]`, `:has()`, `color-mix()`).
- [ ] Other queue: `:has()`, container queries, anchor positioning, view transitions,
      scroll-driven animations, subgrid, `text-wrap: balance`, popover.
- [ ] Pick/generate the music; note its licence beside it.

## 2. Screenshot and screen recording

The phone already takes a screenshot with volume down + power (`platforms/phone/session.sh`,
`system/shell/src/controllers/screenshot.js`). Turn that into a real feature on phone and desktop.

- [ ] Decide the surface: a Capture app, a Quick settings tile, a key combo, or all three.
- [x] Screenshots: volume down + power, Print and Shift+Print (an area) go through the capture
      service into `Pictures/Screenshots`; flash + notice; open in Gallery (which lists subfolders
      of `Pictures`).
- [ ] Recording backend: capture the real output (Wayland/ffmpeg or CDP screencast), H.264/VP9,
      to `Videos/Screencasts`; start/stop without dropping frames.
- [ ] Recorder UI: countdown, timer, mic on/off, stop; Quick settings indicator while recording.
- [ ] Phone recording combo (e.g. volume up + power) beside the existing screenshot combo.
- [ ] Test in the desktop VM and on the phone; put the measured frame drop in `measurements.md`.

## 3. Webcam and the studio (compositing)

A camera is already an app permission (`apps/camera`, `system/backend/src/camera.ts`), so the Studio reuses
that backend instead of opening the device twice. One app, the **Studio**, owns sources, scenes and
the output; a small **Webcam** app can be its front door (preview, photo, clip) if it earns a tile.

- [ ] Decide the split: Studio owns compositing; Camera/Webcam only preview and capture; both talk
      to one backend camera service.
- [ ] Webcam app: camera picker, preview, photo, record a clip, mirror; save to Pictures/Videos.
- [ ] Studio sources: full screen, one program/window, webcam, image, video, solid colour; each
      with position, size, crop, opacity, rounded corners and shadow.
- [ ] Scenes: full screen, PiP corner, side by side, code + demo; switch without dropping a frame,
      and a clear recording state.
- [ ] Overlays: lower thirds, captions, the CSS series' code panel and measurement HUD, timers.
- [ ] Effects and audio: drag/snap, chroma key for a green screen, background blur (later), and a
      mix of mic, system and app audio.
- [ ] Output: record the composite to `Videos/`, or hand it straight to the editor; streaming later.
- [ ] Phone: front/back camera over the screen, PiP. Desktop: window/program capture beside the
      webcam.
- [ ] Prove it on the CSS-series shot: screen + webcam bubble + code panel, recorded in one take.

## 4. Video editor

First an editor for the series (cut, caption, code overlay, music, aspect presets), not a full NLE.

- [ ] Choose the project format: reuse the episode JSON from thread 1 so `assemble` and the app
      render the same edit.
- [ ] Backend service over ffmpeg: trim, reorder, speed, captions, code panel, music, exports.
- [ ] App UI: clip/timeline, preview, caption and code fields, export presets (9:16, 1:1, 16:9).
- [ ] Edit the first CSS episode entirely in it; keep `scripts/video/assemble` as the headless path.

## 5. Desktop image you can boot from a USB stick

`platforms/desktop/desktop-image` makes a `.qcow2` for virt-manager today. A USB boot is a different image:
bare-metal firmware, disk and network drivers, no cloud-init, and a writable or live root.

- [ ] Decide the mode: **live** (RAM, nothing kept), **live + persistence** (a partition), or an
      installer. Recommend live + persistence first.
- [ ] Build a raw `.img` (or hybrid ISO) that boots on BIOS and UEFI from a stick, with the
      kernel/firmware a laptop needs, carlOS autologin, and the page prepared.
- [ ] Write `scripts/desktop-usb` (or `platforms/desktop/desktop-image --usb`) and name the artifact in
      releases (`carlos-VERSION-x86_64-usb.img`).
- [ ] Test on real hardware: boot, Wi-Fi, GPU, audio, suspend, shutdown; note what fails.
- [ ] Document it in `README.md` (Install) and `DEVELOPMENT.md`; add a writing step with
      `dd`/Etcher and a warning about the target disk.

## Carried over

- [ ] Add a left/right theme switch on the preview.
- [ ] Create the change to the Android style.
- [ ] Get or generate a song to play.
- [ ] Make a demo video: change the theme, play a song, then start using it.
- [ ] Evaluate building Undo (`docs/undo.md`): the held kind (the Undo window and `undo.hold`) is
      small and Send needs it; the reversible steps pay off once Carlos changes data (the feed,
      WebMCP), so they belong with that work and its API level, not level 6 in a rush.
- [ ] Replace yt-dlp for the media picker's YouTube and page imports with something without Python
      (carlOS stopped shipping yt-dlp in 0.6.6: with Python and Deno it was some 160 MB on every
      phone): an existing tool that fits, or our own importer in the backend (YouTube needs its
      player's JavaScript run to sign a download, which is why yt-dlp pulls in Deno; the page
      already has a JavaScript engine). Until then the importer works when a person installs
      yt-dlp themselves.
- [ ] A native fullscreen video player (GStreamer with waylandsink, on the phone's hardware decoder:
      1080p HEVC played at about 2% CPU on the Redmi): Gallery opens a video Chromium cannot play in it
      at once (its own controls, back closes it) while the copy converts in the background; then
      the Browser hands an HEVC plain file or HLS stream it cannot play to the same player through
      the shell's DevTools connection (with the tab's cookies). Not a custom Chromium build, not
      libVLC, not a native window laid over the page (it lags behind scrolling, nothing on the page
      can draw over it, and touch goes to it). HEVC-only Media Source sites and DRM stay
      unsupported. Decide after the conversion's battery benchmark.

## Suggested order

1. **1** — the CSS format, lab page, template, and episode 1, using today's capture tools.
2. **5** — in parallel; it is the slowest to validate on real hardware.
3. **2** — screenshot/recording, which also improves thread 1's takes.
4. **3** — the Studio, once screen and camera can be captured at the same time.
5. **4** — the editor, once the Studio produces real recordings to cut.
