# carlos-player

carlOS's native video player, in C11: `carlos-player FILE` opens a fullscreen Wayland window and
plays `FILE` through GStreamer's `playbin` straight to `waylandsink`, so GStreamer can pick the
phone's hardware decoder by rank. It is independent of the browser and of cairo for this milestone;
cairo is linked for the controls later.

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
{"event":"ended"}
{"event":"error","message":"<JSON-escaped>"}
```

`state` is written when the state changes and every 500 ms while playing. At end of stream it
writes `ended` and stays, keeping the last frame on screen. On error it writes `error`, sets the
pipeline to NULL and exits 1. `SIGTERM` and `SIGINT` set the pipeline to NULL and exit 0. Exit is 0
on quit, end of stream and those signals; 1 on error. The pipeline is always set to NULL before
exiting.

## Build

Needs the development files for `wayland-client`, `cairo`, `wayland-protocols` and GStreamer's
`gstreamer-1.0`, `gstreamer-video-1.0` and `gstreamer-wayland-1.0` packages:

```
make -C system/native/carlos-player
```

The Makefile generates `xdg-shell-client-protocol.h` and `xdg-shell-protocol.c` with
`wayland-scanner`.

## Milestones

1. **Window and video (this one)**: a fullscreen toplevel with a black surface, a video subsurface
   for `waylandsink`, input regions so touches reach the toplevel, tap/drag positions recorded, the
   stdin/stdout protocol, resize handling. A `controls_surface` field exists and stays NULL.
2. **Controls**: a cairo-drawn controls subsurface (play/pause, seek bar, time, title, Back),
   touch/pointer handling for tap-to-show/hide, dragging the seek bar, double-tap skip.
3. **Fullscreen and lifecycle**: sideways fullscreen, keeping the screen on, pausing when locked,
   Back to the app, replay at the end.
