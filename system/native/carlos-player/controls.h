#pragma once
#include <cairo.h>
#include <stdbool.h>

typedef enum { CONTROLS_PLAYING, CONTROLS_PAUSED, CONTROLS_BUFFERING, CONTROLS_ENDED, CONTROLS_FAILED } ControlsState;

typedef struct {
  double width, height;      /* logical px */
  const char *title;         /* the file name */
  ControlsState state;
  double position_s, duration_s;
  bool scrubbing;            /* dragging the seek bar */
  double scrub_s;            /* the time under the finger while scrubbing */
  int jump;                  /* -10, +10 or 0: the brief double-tap mark to show */
  double spinner_phase;      /* 0..1, the buffering ring's rotation */
} ControlsView;

typedef enum { HIT_NONE, HIT_BACK, HIT_ROTATE, HIT_PLAY, HIT_REPLAY, HIT_SEEK } ControlsHit;

/* Draw the controls over a transparent surface the size of the view (the caller has scaled the
   cairo context for the output's scale and cleared it to transparent). */
void controls_draw(cairo_t *cr, const ControlsView *view);
/* Which control is at (x, y) in logical px, for this view. */
ControlsHit controls_hit(const ControlsView *view, double x, double y);
/* The time in seconds a touch at x on the seek bar means. */
double controls_seek_time(const ControlsView *view, double x);
/* "1:23", "12:05", "1:02:03" (with a leading "-" when negative). */
void controls_format_time(double seconds, char *out, int size);
