# carlos-player

carlOS's native video player, in C11: `carlos-player FILE` opens a fullscreen Wayland window and
plays `FILE` through GStreamer's `playbin` straight to `waylandsink`, so GStreamer can pick the
phone's hardware decoder by rank. The controls are drawn with cairo onto a transparent subsurface
over the video. For a landscape video (including one whose orientation tag swaps its sides), the
player rotates its picture and controls a quarter turn for the upright phone, and a control lets
the person turn it back.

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
  it changes. Touches are mapped into the rotated view.
- Pointer events behave like touch.

## Build

Needs the development files for `wayland-client`, `cairo`, `wayland-protocols` and GStreamer's
`gstreamer-1.0`, `gstreamer-video-1.0` and `gstreamer-wayland-1.0` packages:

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
