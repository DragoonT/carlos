# The video player

carlOS has one way to watch a video: the native player (`carlos-player`), started by the backend
and shown in its own fullscreen window over the page. It is always used; the page's own player
component and the Settings choice between the two are gone. Gallery is the first way in, and the
backend's route is the one apps use through the carlOS API.

## Why

Measured on the Redmi Note 9 Pro (docs/measurements.md, 2026-12-19): with the hardware decoder
and its restart mode, a minute of 1080p in the native player uses about a third of the page
player's CPU and, for HEVC, half its energy for the first watch, with no converted copy on disk.
The page's `<video>` is still the fallback on a machine without `carlos-player`, and pages that
need a video inline (as an app's editor does) use a plain `<video>` with the backend's copies
for formats the browser cannot play.

## How it works

- **The service**: the backend's `NativePlayer` (`system/backend/src/native-player.ts`) starts
  one `carlos-player FILE` at a time, with stdin commands (`play`, `pause`, `seek <ms>`, `quit`)
  and stdout JSON events (`state`, `orientation`, `ended`, `error`, `closed`). It prefers a
  `carlos-player` beside the backend (a development build) over `/usr/bin/carlos-player`; a
  failed start, early exit or close becomes an event rather than a stuck player. A player that
  fails after it started is a notice from the shell with the video's name and the player's
  message, shown in Do not disturb too since it answers a tap, and Back goes on working; the
  failure is in the logs.
- **The route**: a same-origin `POST` to `/.carlos/media/<hash>` with the header
  `x-carlos-player: open`, from the Gallery origin, answers JSON `{ mode: "starting" }` after
  starting the player on the original file, or `{ mode: "missing" }` when the player binary is
  not there. The hash must be a video the library holds and the app is granted.
- **The player**: `carlos-player` (`system/native/carlos-player/`) is a fullscreen Wayland
  window playing `FILE` through GStreamer's `playbin`, so GStreamer picks the machine's hardware
  decoder. A hardware decoder's frames go to `waylandsink` as they are; a software decoder's (a
  phone or PC without one for the codec, as the Galaxy S21 in mainline Linux) go to `glimagesink`,
  which converts them on the GPU, unless OpenGL itself runs on the CPU (its README, Drawing). Its
  cairo controls sit on a transparent subsurface: the file name
  and Back at the top, play/pause or a buffering spinner in the middle, Replay at the end, and
  the seek bar with elapsed and remaining time at the bottom. Controls show at start and hide
  three seconds after the last touch while playing; a tap shows them, a double-tap on the left
  or right third skips ten seconds, and dragging the seek bar scrubs and seeks. Back emits
  `closed` with reason `back` and quits. The rotate control turns a landscape video and its
  controls a quarter turn for the upright phone and back.
- **The screen's sleep**: the shell keeps the screen on while the player is open. The player also
  holds back the compositor's idle timers while it plays, for a session that runs one of its own
  (its README, The screen's sleep).
- **Restart mode**: on the phone's stateful V4L2 hardware decoder (`v4l2h264dec`,
  `v4l2h265dec`; Qualcomm venus) pausing or a flushing seek mid-playback deadlocks the pipeline.
  When the player finds such a decoder in `playbin`, pausing paints a still of the last frame and
  restarts the pipeline to NULL; playing or seeking starts a fresh pipeline at the remembered
  position, seeking there while hidden and muted until the seek's segment arrives, then clears
  the still.

## Gallery

- **The grid**: tapping a video `POST`s to the native player straight away, with no viewer in
  between. `starting` leaves the person on the grid. Anything else (missing, an error, no
  carlOS) opens the viewer at that video.
- **The viewer**: a video shows its cover filling the stage like a photo (its poster when the
  library has one, black otherwise), with an 88 px round play button over it and its duration in
  the caption. The date line and the Info and Delete commands are there as for a photo. Play
  `POST`s to the native player again: `starting` leaves the cover; anything else replaces the
  cover with a plain `<video controls playsinline autoplay>` on the item's URL, the browser's
  own player when `carlos-player` is missing.
- **Swiping** to a video from a photo follows the same viewer.

## Pages with an inline video

A page that needs its own video element (an app's editor, a preview in a feed) draws a plain
`<video>` and gets the URL from the media route. For HEVC or other formats Chromium cannot show,
the backend makes an H.264 copy on demand (`transcode` / `Playable`): opening the media route
converts when the `convertOnOpen` setting is on, and `?convert` asks at once; a copy streams as
it is written and lives under `library/playable` with a 2 GiB cap, dropping the least recently
served copies first. Background conversion while charging is not offered.
