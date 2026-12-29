# carlos-player

carlOS's native video player, in C11: `carlos-player FILE` opens a fullscreen Wayland window and
plays `FILE` through GStreamer's `playbin`, so GStreamer picks the machine's hardware decoder by
rank, and draws it with `waylandsink` or, for a software decoder, `glimagesink` (Drawing, below).
The controls are drawn with cairo onto a transparent subsurface
over the video. For a landscape video (including one whose orientation tag swaps its sides) on an
upright screen, the player rotates its picture and controls a quarter turn for the phone, and a
control lets the person turn it back; on a PC's wide screen every video starts upright.

## Usage

```
carlos-player /absolute/path/to/file
```

`FILE` must be one absolute path to an existing regular file, otherwise a message goes to stderr
and it exits 2.

## Protocol

One command per line on stdin, one JSON object per line on stdout (flushed after each).

| Command | Effect |
|---|---|
| `pause` | pause playback |
| `play` | resume playback |
| `seek <ms>` | flush and key-unit seek to `<ms>` milliseconds, clamped at 0 |
| `quit` | set the pipeline to NULL and exit 0 |

Unknown commands are ignored. EOF on stdin means quit.

Events:

```
{"event":"state","state":"playing"|"paused"|"buffering","position":<ms>,"duration":<ms or 0>}
{"event":"orientation","landscape":true|false}
{"event":"ended"}
{"event":"error","message":"<JSON-escaped>"}
```

`state` is written when the state changes and every 500 ms while playing. At end of stream it
writes `ended` and stays, keeping the last frame on screen. On error it writes `error`, sets the
pipeline to NULL and exits 1. `SIGTERM` and `SIGINT` set the pipeline to NULL and exit 0. Exit is 0
on quit, end of stream and those signals; 1 on error. The pipeline is always set to NULL before
exiting.

## Drawing

Before it plays, the player finds which decoder `playbin` will use: a `uridecodebin` on the same
file offers each candidate in rank order and refuses them all, so the first video decoder offered
is `playbin`'s and none is opened. GStreamer marks a hardware decoder's class `Hardware`.

- **A hardware decoder** (V4L2 on a phone, VA-API on a PC): `waylandsink`, which hands the
  decoder's buffers, already in the graphics' memory, to the compositor as they are.
- **A software decoder**: `glimagesink`, which uploads each frame and converts it to RGB on the
  GPU. `waylandsink` can only pass a frame in ordinary memory as shared memory, converted and
  copied by the CPU and uploaded by the compositor every frame: 4K HEVC drew 342 of 360 frames at
  62% CPU on the Redmi Note 9 Pro with its hardware decoder off, against 360 of 360 at 32% with
  `glimagesink` (149 against 450 of 450 on a Galaxy S21, which has no hardware decoder in
  mainline Linux). It draws with the player's own Wayland connection (its GL display answers
  `need-context`) into a subsurface of the video surface, under the controls, and turns the
  picture with its own `rotate-method`.
- **OpenGL on the CPU** (Mesa's llvmpipe, softpipe or swrast, as in a virtual machine without 3D):
  `waylandsink`, since drawing there is slower than the copy (2 frames of 360 against 213). The
  player reads the renderer from a GL context made on its connection before it chooses.
- **`glimagesink` failing** to start or erroring: the same position through `waylandsink`.

`CARLOS_PLAYER_VIDEO_SINK=gl` or `wayland` forces one (`auto`, the default, chooses as above). The
choice goes to stderr (`video decoder avdec_h265 (software), OpenGL FD618, drawn by glimagesink`),
and on exit the frames the sinks drew and dropped (`360 frames drawn, 0 dropped`).

## The Wayland connection

The player's main loop shares its Wayland connection with GStreamer's threads (`waylandsink`'s,
the GL display's), which read it too. The main loop reads only after preparing a read and finding
data really there (`poll` with no timeout); otherwise it cancels the read. Reading on GLib's
readiness alone, which another thread may have consumed meanwhile, waited for that thread's next
read, which a paused player never gets: one run in about twenty froze on the Redmi Note 9 Pro
(software or hardware decoder, either sink), none in 48 after.

## The screen's sleep

While a video plays, the player asks the compositor to hold back its idle timers
(`idle-inhibit-unstable-v1`, on its window); paused, buffering, ended or closed, it lets go. A
compositor without the protocol keeps its own behaviour. carlOS has no such timer: its shell turns
the screen off and holds it on for as long as the player is open
(`system/shell/src/controllers/native-player.js`), so this is for a session that runs one, as
`swayidle`.

## Controls

The controls sit over the video on a transparent subsurface: the file name at the top, Back at the
top left, play/pause or the buffering spinner in the middle, Replay at the end, and the seek bar
with elapsed and remaining time at the bottom.

- Controls show at start and hide 3 s after the last touch while playing. They stay shown while
  paused, buffering, ended or failed.
- A tap shows hidden controls. While shown, Back emits
  `{"event":"closed","reason":"back"}` and quits 0, the centre toggles play/pause, Replay seeks to
  0 and plays, and a tap on empty space hides the controls after 300 ms.
- Pressing the seek bar starts scrubbing; moving updates the time, and releasing seeks there.
- Two taps within 300 ms in the same outer third of the screen (left or right) skip back or
  forward 10 seconds, clamped to the video, and show a jump mark for 600 ms.
- The rotate control turns the picture and controls a quarter turn; `orientation` is emitted when
  it changes, with `landscape` true while they are turned. Touches are mapped into the rotated view.
- Pointer events behave like touch.

## Restart mode (stateful V4L2 decoders)

On the phone the stateful V4L2 hardware decoders (`v4l2h264dec`, `v4l2h265dec`; Qualcomm venus)
are about 3× cheaper than software decoding, but they deadlock if the pipeline goes to PAUSED
mid-playback or if a flushing seek happens mid-playback. Starting a pipeline up to PLAYING
works, a flush seek right after it reaches PAUSED at the start works, and going to NULL from
PLAYING works.

So after a pipeline's first `ASYNC_DONE`, the player walks playbin's elements and checks each
element's factory name: if one starts with `v4l2` and ends with `dec`, this playback runs in
restart mode. Otherwise pause, play and seek stay ordinary (`PAUSED`/`PLAYING`, and flush +
key-unit seeks).

In restart mode the pipeline is never paused or sought while playing; it is restarted instead:

- **Pause**: the position is queried and the pipeline set to NULL; a separate software decode of
  the frame at that position (a `uridecodebin` that skips the V4L2 decoders, into an `appsink` as
  `BGRx`, longer side capped at 1920) is painted on the video subsurface as a still, and the
  player reports `paused` with the remembered position.
- **Play while paused**: the pipeline is set to PAUSED; on the next `ASYNC_DONE` it seeks to the
  remembered position (flush + key-unit + snap-before), and on the `ASYNC_DONE` after that seek
  it goes to PLAYING, re-applies waylandsink's rotation and clears the still.
- **Seek while playing**: the same restart, with the still (so the screen keeps the old frame
  instead of going black) at the new position.
- **Seek while paused**: only the remembered position changes; the still stays until play.

A small state machine (IDLE, PREROLL, SEEKING) follows the async-done messages so ordinary
async-dones are not mistaken for restart steps, and a seek arriving during a restart updates the
target (and is issued again if the restart had already sought).

## Build

Needs the development files for `wayland-client`, `cairo`, `wayland-protocols` and GStreamer's
`gstreamer-1.0`, `gstreamer-app-1.0`, `gstreamer-video-1.0`, `gstreamer-wayland-1.0`,
`gstreamer-gl-1.0` and `gstreamer-gl-wayland-1.0` packages (Alpine's `gstreamer-dev`,
`gst-plugins-base-dev` and `gst-plugins-bad-dev`):

```
make -C system/native/carlos-player
```

The Makefile generates `xdg-shell-client-protocol.h` and `xdg-shell-protocol.c` with
`wayland-scanner`.

## Milestones

1. **Window and video**: a fullscreen toplevel with a black surface, a video subsurface for
   `waylandsink`, input regions so touches reach the toplevel, and the stdin/stdout protocol and
   resize handling.
2. **Controls (done)**: a cairo-drawn controls subsurface with play/pause, seek bar, times, title
   and Back; touch/pointer handling for tap-to-show/hide, dragging the seek bar and double-tap
   skip.
3. **Fullscreen and lifecycle**: sideways fullscreen, keeping the screen on, pausing when locked,
   Back to the app, replay at the end.
