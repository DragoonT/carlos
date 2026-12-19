# The video player

A design, not built yet. carlOS has one way to watch a video, the same in every app: Photos first,
then Files, Messages, the Browser's video links, and any app through the carlOS API, as apps use the
camera. It plays every format the person keeps, HEVC (iPhones' and most phones' videos) included,
and it looks and behaves like carlOS: its controls, its fullscreen, its gestures, Back.

## Why it plays in the page

PR 16 proposed a native player (a GStreamer window over carlOS's page). We built one in C and tried
it on the Redmi Note 9 Pro (branch `native-player`); it does not give a coherent player on this
system, for reasons measured or read in Chromium's source:

- **No page over a native video.** The controls would be carlOS's page drawn over the video, with
  the video in a window below it. Chromium's window cannot be see-through: it marks its content
  opaque (`BrowserDesktopWindowTreeHostLinux::UpdateFrameHints`, `wl_surface.set_opaque_region`) and
  paints a solid background behind every page (`ContentsWebView::UpdateBackgroundColor`). Tried on the
  phone: a fully transparent page showed white. Only a patched Chromium changes that (Electron's
  `transparent: true` path), and carlOS does not build Chromium.
- **A native window above the page** covers it: the page can draw controls around the video, never
  over it, and touches on the video reach the page only through an empty input region, which
  `waylandsink`'s window does not have. Tried: the video above with the page's controls in a strip
  below looked like two things, not one.
- **The cheap part does not work yet.** Natively, only the hardware decoder is cheaper than
  Chromium (55 s of 1080p: +98 mW against +253 mW), and on this phone it deadlocks on a pause or a
  seek (Qualcomm's venus driver through GStreamer's V4L2 decoder; ffmpeg's V4L2 path hangs too). With
  the software decoder, which works, a native player costs as much as Chromium (+328 mW).
- **Fullscreen inside an app frame does not exist today**: Chromium's Controlled Frame drops an
  app's `requestFullscreen` without an event, so a `<video>`'s own fullscreen button does nothing.
  carlOS has to provide fullscreen itself whichever way the video is drawn.

So the player is carlOS's own component, in the page, on Chromium's `<video>`; HEVC plays from the
backend's H.264 copy, which streams as it is made on the phone's video engine (`playable.ts`, about
2.4× real time at 1080p). The native route stays a later optimisation for battery (see the end).

## What the person sees

- **Tap a video, it plays.** Photos opens it in the viewer and it starts, with no pane in between.
  A video the browser cannot play shows its cover with a small ring for the seconds its copy needs
  to start ("Preparing" under it after two seconds), then plays from there. No talk of codecs or
  patents unless it fails.
- **Controls** over the video, carlOS's: tap shows them, tap again or three seconds of playing hides
  them. Play and pause in the middle; the seek bar with elapsed and remaining time at the foot,
  dragging shows the frame time; double-tap left or right jumps 10 s; the sound's volume through the
  system's keys and Quick Settings, not a slider of its own; the title and Back at the top.
- **Fullscreen**: the fullscreen button, or turning the phone sideways, puts the video alone on the
  whole screen: carlOS's status bar and nav bar go, the app's bars go. Back, the button again, or
  turning it upright brings them back. On a desktop it fills the window, and F or a double-click
  toggles it.
- **Ends on its last frame** with Replay, never closing by itself.
- **States**: loading (the ring), buffering (the ring over the frame), preparing a copy (the ring
  and the share done, "Preparing · 40%" after two seconds), playing, paused, ended (Replay), and
  failed ("This video can't be played", with why when known and a way back).
- **Screen and sleep**: the screen stays on while a video plays, and the phone does not sleep in
  the middle of one with the sound off. Locking pauses it.

## How it is built

- **`carlos-video-player`**, a component in `packages/carlos-ui` (the camera's and the media
  picker's neighbours): given a video's address, it draws the `<video>` with `controls` off and
  carlOS's controls on top, in carlOS's look, en and pt. It asks carlOS's media route how the video
  is (`?status`: native, converting with progress and `streamable`, ready, failed) and plays the
  original or the copy; the backend already streams a copy as it is written.
- **Fullscreen through the carlOS API**: a new `window.fullscreen(on)` (a level-8 method, no
  permission, the app in front only) makes the shell hide its own bars and give the app's frame the
  whole screen, and tells the app when it leaves (`window.fullscreen` event: Back, rotation, the
  app going to the background). The component calls it; any app can.
- **Keeping the screen on**: `window.keepAwake(on)` (same level), held while a video plays; the
  shell already counts holds by reason.
- **Sideways**: the shell already knows the phone's orientation; the component asks fullscreen when
  it turns sideways while a video plays.
- **Photos** drops its own viewer video markup and its waiting pane for the component.
- **Other apps** get it from `@carlos/ui` as they get the camera; a later level can add
  `media.play({ hash })` to open a library video in carlOS's player from an app without drawing it.
- **Settings › Videos** keeps "Convert while charging"; "Convert when opened" goes (a video the
  browser cannot play is converted when it is played, as there is no other way to show it).

## What it costs

Measured on the phone (docs/measurements.md, 2026-12-19): a minute of 1080p in Chromium's player is
about 4 mWh above idle, the same as a native software player; a minute of HEVC first costs its
conversion, about 1.5 mWh in hardware, once, and the copy then plays again for free. 4K converts at
0.87× real time in hardware, so it starts after a short wait proportional to its length (about 11 s
for a minute) and is shown at 1080p.

## Later: native playback for battery

Worth doing only when the phone's hardware decoder can pause and seek, which is kernel or GStreamer
work in trycarlos/devices (the venus driver's flush on a mid-stream pause). Then a native player
(`system/native/carlos-player`, kept on the `native-player` branch) could save about 60% of the
power while watching, if it is drawn above the page with an empty input region (a layer-shell
surface of its own, not `waylandsink`'s window) and the page draws the controls around the video
only while they are shown. Until both hold, the page's player is the one.

## Order of work

1. The fullscreen and keep-awake methods in the carlOS API and the shell (level 8).
2. `carlos-video-player` in `@carlos/ui`, with its states, its controls and its tests.
3. Photos on it: tap plays, the pane goes, "Convert when opened" goes.
4. The phone: try each state with screenshots, then Files and the Browser's video links.

## Open questions

- Whether volume deserves a slider of its own in the player (the phone has keys; a desktop does
  not).
- Picture-in-picture when the app goes to the background, or just pause.
- PR 16: thank the contributor, keep their measurements and route checks in the record, and close
  it with this document as the answer, or keep it open for the native route later.
