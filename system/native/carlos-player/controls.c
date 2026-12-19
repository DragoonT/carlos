#include "controls.h"

#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define PI 3.14159265358979323846

static void set_font(cairo_t *cr, double size, cairo_font_weight_t weight) {
  cairo_select_font_face(cr, "sans-serif", CAIRO_FONT_SLANT_NORMAL, weight);
  cairo_set_font_size(cr, size);
}

static void rounded_rect(cairo_t *cr, double x, double y, double w, double h, double r) {
  if (r > w / 2) r = w / 2;
  if (r > h / 2) r = h / 2;
  cairo_new_sub_path(cr);
  cairo_arc(cr, x + w - r, y + r, r, -PI / 2, 0);
  cairo_arc(cr, x + w - r, y + h - r, r, 0, PI / 2);
  cairo_arc(cr, x + r, y + h - r, r, PI / 2, PI);
  cairo_arc(cr, x + r, y + r, r, PI, 3 * PI / 2);
  cairo_close_path(cr);
}

static void ellipsized_text(cairo_t *cr, const char *text, double x, double baseline,
                            double max_width) {
  if (!text) text = "";
  cairo_text_extents_t ext;
  cairo_text_extents(cr, text, &ext);
  if (ext.x_advance <= max_width) {
    cairo_move_to(cr, x, baseline);
    cairo_show_text(cr, text);
    return;
  }
  if (max_width <= 0) return;

  static const char ell[] = "\xE2\x80\xA6";
  size_t len = strlen(text);
  char *buf = malloc(len + sizeof ell);
  if (!buf) return;

  size_t best = 0;
  size_t pos = 0;
  while (pos < len) {
    size_t next = pos + 1;
    unsigned char c = (unsigned char)text[pos];
    if ((c & 0xE0) == 0xC0) next = pos + 2;
    else if ((c & 0xF0) == 0xE0) next = pos + 3;
    else if ((c & 0xF8) == 0xF0) next = pos + 4;
    if (next > len) next = len;
    memcpy(buf, text, next);
    memcpy(buf + next, ell, sizeof ell);
    cairo_text_extents(cr, buf, &ext);
    if (ext.x_advance <= max_width) {
      best = next;
      pos = next;
    } else {
      break;
    }
  }
  memcpy(buf, text, best);
  memcpy(buf + best, ell, sizeof ell);
  cairo_move_to(cr, x, baseline);
  cairo_show_text(cr, buf);
  free(buf);
}

static void centered_text(cairo_t *cr, const char *text, double cx, double cy) {
  cairo_text_extents_t ext;
  cairo_text_extents(cr, text, &ext);
  double x = cx - ext.x_bearing - ext.width / 2;
  double y = cy - ext.y_bearing - ext.height / 2;
  cairo_move_to(cr, x, y);
  cairo_show_text(cr, text);
}

static double knob_seconds(const ControlsView *view) {
  return view->scrubbing ? view->scrub_s : view->position_s;
}

static double seek_x(const ControlsView *view, double seconds) {
  double x0 = 76;
  double x1 = view->width - 76;
  double t = 0;
  if (view->duration_s > 0) {
    t = seconds / view->duration_s;
    if (t < 0) t = 0;
    if (t > 1) t = 1;
  }
  return x0 + (x1 - x0) * t;
}

void controls_format_time(double seconds, char *out, int size) {
  if (!out || size <= 0) return;
  if (!(seconds > 0)) {
    snprintf(out, (size_t)size, "0:00");
    return;
  }
  long total = (long)floor(seconds);
  long h = total / 3600;
  long m = (total % 3600) / 60;
  long s = total % 60;
  if (h > 0)
    snprintf(out, (size_t)size, "%ld:%02ld:%02ld", h, m, s);
  else
    snprintf(out, (size_t)size, "%ld:%02ld", m, s);
}

void controls_draw(cairo_t *cr, const ControlsView *view) {
  double W = view->width;
  double H = view->height;
  double cx = W / 2;
  double cy = H / 2;

  /* Top gradient. */
  cairo_save(cr);
  cairo_pattern_t *top = cairo_pattern_create_linear(0, 0, 0, 120);
  cairo_pattern_add_color_stop_rgba(top, 0, 0, 0, 0, 0.55);
  cairo_pattern_add_color_stop_rgba(top, 1, 0, 0, 0, 0);
  cairo_set_source(cr, top);
  cairo_rectangle(cr, 0, 0, W, 120);
  cairo_fill(cr);
  cairo_pattern_destroy(top);
  cairo_restore(cr);

  /* Back arrow: 24-unit box drawn 28 px. */
  cairo_save(cr);
  cairo_translate(cr, 12, 20);
  cairo_scale(cr, 28.0 / 24.0, 28.0 / 24.0);
  cairo_new_path(cr);
  cairo_move_to(cr, 15, 6);
  cairo_line_to(cr, 9, 12);
  cairo_line_to(cr, 15, 18);
  cairo_set_source_rgba(cr, 1, 1, 1, 1);
  cairo_set_line_width(cr, 1.8);
  cairo_set_line_cap(cr, CAIRO_LINE_CAP_ROUND);
  cairo_set_line_join(cr, CAIRO_LINE_JOIN_ROUND);
  cairo_stroke(cr);
  cairo_restore(cr);

  /* Title. */
  cairo_save(cr);
  cairo_set_source_rgba(cr, 1, 1, 1, 1);
  set_font(cr, 18, CAIRO_FONT_WEIGHT_NORMAL);
  ellipsized_text(cr, view->title, 64, 44, W - 72 - 64);
  cairo_restore(cr);

  bool failed = view->state == CONTROLS_FAILED;

  /* Rotate button: 24-unit icon drawn 28 px at (W - 48, 24). */
  if (!failed) {
    cairo_save(cr);
    cairo_translate(cr, W - 48, 24);
    cairo_scale(cr, 28.0 / 24.0, 28.0 / 24.0);
    cairo_set_source_rgba(cr, 1, 1, 1, 1);
    cairo_set_line_width(cr, 1.8);
    cairo_set_line_cap(cr, CAIRO_LINE_CAP_ROUND);
    cairo_set_line_join(cr, CAIRO_LINE_JOIN_ROUND);
    cairo_new_path(cr);
    double a0 = atan2(11.0 - 12.0, 20.0 - 12.0);
    double a1 = atan2(16.7 - 12.0, 17.7 - 12.0);
    cairo_arc_negative(cr, 12, 12, 8, a0, a1 - 2 * PI);
    cairo_move_to(cr, 20, 4);
    cairo_line_to(cr, 20, 11);
    cairo_line_to(cr, 13, 11);
    cairo_move_to(cr, 3, 14);
    cairo_line_to(cr, 10, 14);
    cairo_line_to(cr, 10, 21);
    cairo_line_to(cr, 3, 21);
    cairo_close_path(cr);
    cairo_stroke(cr);
    cairo_restore(cr);
  }

  if (!failed) {
    /* Bottom gradient. */
    cairo_save(cr);
    cairo_pattern_t *bot = cairo_pattern_create_linear(0, H - 150, 0, H);
    cairo_pattern_add_color_stop_rgba(bot, 0, 0, 0, 0, 0);
    cairo_pattern_add_color_stop_rgba(bot, 1, 0, 0, 0, 0.55);
    cairo_set_source(cr, bot);
    cairo_rectangle(cr, 0, H - 150, W, 150);
    cairo_fill(cr);
    cairo_pattern_destroy(bot);
    cairo_restore(cr);

    /* Seek bar. */
    double y = H - 56;
    double x0 = 76;
    double x1 = W - 76;
    double shown = knob_seconds(view);
    double kx = seek_x(view, shown);
    if (kx < x0) kx = x0;
    if (kx > x1) kx = x1;

    cairo_save(cr);
    cairo_set_line_width(cr, 4);
    cairo_set_line_cap(cr, CAIRO_LINE_CAP_ROUND);
    cairo_set_source_rgba(cr, 1, 1, 1, 0.36);
    cairo_move_to(cr, x0, y);
    cairo_line_to(cr, x1, y);
    cairo_stroke(cr);

    cairo_set_source_rgba(cr, 1, 1, 1, 1);
    cairo_move_to(cr, x0, y);
    cairo_line_to(cr, kx, y);
    cairo_stroke(cr);

    cairo_arc(cr, kx, y, 11, 0, 2 * PI);
    cairo_fill(cr);
    cairo_restore(cr);

    /* Times. */
    char buf[32];
    cairo_save(cr);
    set_font(cr, 16, CAIRO_FONT_WEIGHT_NORMAL);
    cairo_set_source_rgba(cr, 1, 1, 1, 1);

    controls_format_time(shown, buf, (int)sizeof buf);
    cairo_text_extents_t ext;
    cairo_text_extents(cr, buf, &ext);
    cairo_move_to(cr, 66 - ext.x_advance, H - 50);
    cairo_show_text(cr, buf);

    double remaining = view->duration_s - shown;
    char rbuf[40];
    char tbuf[32];
    controls_format_time(remaining, tbuf, (int)sizeof tbuf);
    snprintf(rbuf, sizeof rbuf, "-%s", tbuf);
    cairo_move_to(cr, W - 66, H - 50);
    cairo_show_text(cr, rbuf);
    cairo_restore(cr);

    /* Scrub time above the knob. */
    if (view->scrubbing) {
      cairo_save(cr);
      set_font(cr, 18, CAIRO_FONT_WEIGHT_NORMAL);
      controls_format_time(view->scrub_s, buf, (int)sizeof buf);
      cairo_text_extents_t sext;
      cairo_text_extents(cr, buf, &sext);
      double pw = sext.x_advance + 32;
      double ph = 34;
      double px = kx - pw / 2;
      double py = (H - 86) - 23;
      rounded_rect(cr, px, py, pw, ph, ph / 2);
      cairo_set_source_rgba(cr, 0, 0, 0, 0.55);
      cairo_fill(cr);

      cairo_set_source_rgba(cr, 1, 1, 1, 1);
      cairo_move_to(cr, kx - sext.x_advance / 2, H - 86);
      cairo_show_text(cr, buf);
      cairo_restore(cr);
    }
  }

  /* Center control. */
  if (view->state == CONTROLS_PLAYING || view->state == CONTROLS_PAUSED) {
    cairo_save(cr);
    cairo_arc(cr, cx, cy, 44, 0, 2 * PI);
    cairo_set_source_rgba(cr, 0, 0, 0, 0.45);
    cairo_fill(cr);

    cairo_translate(cr, cx - 18, cy - 18);
    cairo_scale(cr, 36.0 / 24.0, 36.0 / 24.0);
    cairo_set_source_rgba(cr, 1, 1, 1, 1);
    if (view->state == CONTROLS_PAUSED) {
      cairo_new_path(cr);
      cairo_move_to(cr, 8, 5);
      cairo_line_to(cr, 19, 12);
      cairo_line_to(cr, 8, 19);
      cairo_close_path(cr);
      cairo_fill(cr);
    } else {
      cairo_set_line_width(cr, 1.8);
      cairo_set_line_cap(cr, CAIRO_LINE_CAP_ROUND);
      cairo_new_path(cr);
      cairo_move_to(cr, 8, 5);
      cairo_line_to(cr, 8, 19);
      cairo_move_to(cr, 16, 5);
      cairo_line_to(cr, 16, 19);
      cairo_stroke(cr);
    }
    cairo_restore(cr);
  } else if (view->state == CONTROLS_BUFFERING) {
    cairo_save(cr);
    double a = view->spinner_phase * 2 * PI;
    cairo_new_path(cr);
    cairo_arc(cr, cx, cy, 20, a, a + 1.5 * PI);
    cairo_set_source_rgba(cr, 1, 1, 1, 1);
    cairo_set_line_width(cr, 3);
    cairo_set_line_cap(cr, CAIRO_LINE_CAP_ROUND);
    cairo_stroke(cr);
    cairo_restore(cr);
  } else if (view->state == CONTROLS_ENDED) {
    cairo_save(cr);
    rounded_rect(cr, cx - 75, cy - 28, 150, 56, 28);
    cairo_set_source_rgba(cr, 0, 0, 0, 0.55);
    cairo_fill(cr);

    double ix = cx - 75 + 22;
    double iy = cy - 12;
    cairo_save(cr);
    cairo_translate(cr, ix, iy);
    cairo_scale(cr, 24.0 / 24.0, 24.0 / 24.0);
    cairo_set_source_rgba(cr, 1, 1, 1, 1);
    cairo_set_line_width(cr, 1.8);
    cairo_set_line_cap(cr, CAIRO_LINE_CAP_ROUND);
    cairo_set_line_join(cr, CAIRO_LINE_JOIN_ROUND);
    cairo_new_path(cr);
    cairo_move_to(cr, 4, 9);
    cairo_arc(cr, 8, 9, 4, PI, 1.5 * PI);
    cairo_line_to(cr, 19, 5);
    cairo_move_to(cr, 16, 2);
    cairo_line_to(cr, 19, 5);
    cairo_line_to(cr, 16, 8);
    cairo_move_to(cr, 20, 15);
    cairo_arc(cr, 16, 15, 4, 0, PI / 2);
    cairo_line_to(cr, 5, 19);
    cairo_move_to(cr, 8, 22);
    cairo_line_to(cr, 5, 19);
    cairo_line_to(cr, 8, 16);
    cairo_stroke(cr);
    cairo_restore(cr);

    set_font(cr, 18, CAIRO_FONT_WEIGHT_NORMAL);
    cairo_text_extents_t ext;
    cairo_text_extents(cr, "Replay", &ext);
    double tx = ix + 24 + 10;
    double ty = cy - ext.y_bearing - ext.height / 2;
    cairo_set_source_rgba(cr, 1, 1, 1, 1);
    cairo_move_to(cr, tx, ty);
    cairo_show_text(cr, "Replay");
    cairo_restore(cr);
  } else if (view->state == CONTROLS_FAILED) {
    cairo_save(cr);
    set_font(cr, 18, CAIRO_FONT_WEIGHT_NORMAL);
    cairo_set_source_rgba(cr, 1, 1, 1, 1);
    centered_text(cr, "This video can't be played", cx, cy);
    cairo_restore(cr);
  }

  /* Jump mark. */
  if (view->jump == -10 || view->jump == 10) {
    cairo_save(cr);
    set_font(cr, 28, CAIRO_FONT_WEIGHT_BOLD);
    cairo_set_source_rgba(cr, 1, 1, 1, 1);
    if (view->jump == -10)
      centered_text(cr, "\xE2\x88\x92" "10", W / 4, cy);
    else
      centered_text(cr, "+10", 3 * W / 4, cy);
    cairo_restore(cr);
  }
}

ControlsHit controls_hit(const ControlsView *view, double x, double y) {
  double W = view->width;
  double H = view->height;
  if (x >= 0 && x < 64 && y >= 0 && y < 72) return HIT_BACK;
  if (view->state == CONTROLS_FAILED) return HIT_NONE;
  if (x >= W - 72 && x <= W && y >= 0 && y < 72) return HIT_ROTATE;

  double cx = W / 2;
  double cy = H / 2;
  if (view->state == CONTROLS_PLAYING || view->state == CONTROLS_PAUSED) {
    double dx = x - cx, dy = y - cy;
    if (dx * dx + dy * dy <= 56 * 56) return HIT_PLAY;
  } else if (view->state == CONTROLS_ENDED) {
    if (x >= cx - 75 && x <= cx + 75 && y >= cy - 28 && y <= cy + 28) return HIT_REPLAY;
  }

  double sy = H - 56;
  if (fabs(y - sy) <= 30 && x >= 56 && x <= W - 56) return HIT_SEEK;
  return HIT_NONE;
}

double controls_seek_time(const ControlsView *view, double x) {
  double x0 = 76;
  double x1 = view->width - 76;
  if (view->duration_s <= 0 || x1 <= x0) return 0;
  double t = (x - x0) / (x1 - x0);
  if (t < 0) t = 0;
  if (t > 1) t = 1;
  return t * view->duration_s;
}
