/* carlos-player: carlOS's native video player.
 *
 *   carlos-player /absolute/path/to/file
 *
 * One command per line on stdin, one JSON event per line on stdout. See README.md for the
 * protocol. */

#include <math.h>
#include <signal.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/stat.h>
#include <unistd.h>

#include <glib-unix.h>
#include <glib.h>
#include <gst/gst.h>

#include "controls.h"
#include "playback.h"
#include "window.h"

#ifndef M_PI
#define M_PI 3.14159265358979323846
#endif

typedef struct {
  GMainLoop *loop;
  struct Window *window;
  Playback *playback;
  guint tick_id;
  guint ui_id;
  guint hide_id;
  guint tap_id;
  guint jump_id;
  guint spinner_id;
  int exit_code;
  const char *title;

  ControlsView view;
  int landscape;
  int orientation_known;
  int controls_shown;
  int drawn;
  ControlsState drawn_state;
  int drawn_pos;
  int drawn_dur;
  int drawn_scrubbing;
  int drawn_scrub;
  int drawn_jump;

  int touch_active;
  double down_x;
  double down_y;
  uint32_t down_time;

  int have_last_none;
  int last_none_third;
  uint32_t last_none_time;
} Player;

static void ui_update(Player *p);

static ControlsState map_state(PlaybackState state) {
  switch (state) {
  case PLAYBACK_PLAYING: return CONTROLS_PLAYING;
  case PLAYBACK_PAUSED: return CONTROLS_PAUSED;
  case PLAYBACK_BUFFERING: return CONTROLS_BUFFERING;
  case PLAYBACK_ENDED: return CONTROLS_ENDED;
  case PLAYBACK_FAILED: return CONTROLS_FAILED;
  }
  return CONTROLS_PLAYING;
}

static void sync_view(Player *p) {
  if (p->landscape) {
    p->view.width = p->window->height;
    p->view.height = p->window->width;
  } else {
    p->view.width = p->window->width;
    p->view.height = p->window->height;
  }
  p->view.title = p->title;
  p->view.state = map_state(playback_state(p->playback));
  p->view.position_s = playback_position_s(p->playback);
  p->view.duration_s = playback_duration_s(p->playback);
}

static void draw_controls_cb(cairo_t *cr, void *data) {
  Player *p = data;
  if (p->landscape) {
    /* 90 degrees clockwise in screen space: the landscape view's top runs along the screen's
       right edge, matching waylandsink's 90R rotation of the video. */
    cairo_translate(cr, p->window->width, 0);
    cairo_rotate(cr, M_PI / 2);
  }
  controls_draw(cr, &p->view);
}

static void map_touch(Player *p, double x, double y, double *vx, double *vy) {
  if (p->landscape) {
    *vx = y;
    *vy = p->window->width - x;
  } else {
    *vx = x;
    *vy = y;
  }
}

static void emit_orientation(Player *p) {
  printf("{\"event\":\"orientation\",\"landscape\":%s}\n", p->landscape ? "true" : "false");
  fflush(stdout);
}

static void stop_spinner(Player *p) {
  if (p->spinner_id) {
    g_source_remove(p->spinner_id);
    p->spinner_id = 0;
  }
}

static void cancel_hide_timeout(Player *p) {
  if (p->hide_id) {
    g_source_remove(p->hide_id);
    p->hide_id = 0;
  }
}

static void draw_controls(Player *p) {
  if (!p->controls_shown) return;
  window_controls_show(p->window, draw_controls_cb, p);
  p->drawn = 1;
  p->drawn_state = p->view.state;
  p->drawn_pos = (int)floor(p->view.position_s);
  p->drawn_dur = (int)floor(p->view.duration_s);
  p->drawn_scrubbing = p->view.scrubbing ? 1 : 0;
  p->drawn_scrub = (int)floor(p->view.scrub_s);
  p->drawn_jump = p->view.jump;
}

static void hide_controls(Player *p) {
  if (!p->controls_shown) return;
  if (playback_state(p->playback) != PLAYBACK_PLAYING) return;
  p->controls_shown = 0;
  stop_spinner(p);
  cancel_hide_timeout(p);
  window_controls_hide(p->window);
}

static gboolean hide_timeout_cb(gpointer data) {
  Player *p = data;
  p->hide_id = 0;
  hide_controls(p);
  return G_SOURCE_REMOVE;
}

static gboolean tap_hide_cb(gpointer data) {
  Player *p = data;
  p->tap_id = 0;
  p->have_last_none = 0;
  hide_controls(p);
  return G_SOURCE_REMOVE;
}

static gboolean jump_timeout_cb(gpointer data) {
  Player *p = data;
  p->jump_id = 0;
  p->view.jump = 0;
  ui_update(p);
  return G_SOURCE_REMOVE;
}

static gboolean spinner_cb(gpointer data) {
  Player *p = data;
  if (!p->controls_shown ||
      map_state(playback_state(p->playback)) != CONTROLS_BUFFERING) {
    p->spinner_id = 0;
    return G_SOURCE_REMOVE;
  }
  p->view.spinner_phase += 0.05;
  if (p->view.spinner_phase >= 1.0) p->view.spinner_phase -= 1.0;
  sync_view(p);
  draw_controls(p);
  return G_SOURCE_CONTINUE;
}

static void touch_activity(Player *p) {
  if (!p->controls_shown) return;
  if (playback_state(p->playback) != PLAYBACK_PLAYING) return;
  cancel_hide_timeout(p);
  p->hide_id = g_timeout_add(3000, hide_timeout_cb, p);
}

static void ui_update(Player *p) {
  PlaybackState ps = playback_state(p->playback);
  ControlsState cs = map_state(ps);

  if (ps != PLAYBACK_PLAYING) {
    cancel_hide_timeout(p);
    if (!p->controls_shown) {
      p->controls_shown = 1;
      p->drawn = 0;
    }
  } else if (p->controls_shown && !p->hide_id) {
    p->hide_id = g_timeout_add(3000, hide_timeout_cb, p);
  }

  sync_view(p);

  if (!p->controls_shown) {
    stop_spinner(p);
    return;
  }

  int pos = (int)floor(p->view.position_s);
  int dur = (int)floor(p->view.duration_s);
  int scrub = (int)floor(p->view.scrub_s);
  if (!p->drawn || p->drawn_state != p->view.state || p->drawn_pos != pos ||
      p->drawn_dur != dur || p->drawn_scrubbing != (p->view.scrubbing ? 1 : 0) ||
      p->drawn_scrub != scrub || p->drawn_jump != p->view.jump) {
    draw_controls(p);
  }

  if (cs == CONTROLS_BUFFERING) {
    if (!p->spinner_id) p->spinner_id = g_timeout_add(33, spinner_cb, p);
  } else {
    stop_spinner(p);
  }
}

static void on_video_size(void *data) {
  Player *p = data;
  int w = 0, h = 0;
  if (!playback_video_size(p->playback, &w, &h)) return;
  if (p->orientation_known) return;
  p->orientation_known = 1;
  p->landscape = w > h;
  playback_set_rotation(p->playback, p->landscape);
  p->drawn = 0;
  emit_orientation(p);
  ui_update(p);
}

static void toggle_orientation(Player *p) {
  p->landscape = !p->landscape;
  playback_set_rotation(p->playback, p->landscape);
  p->drawn = 0;
  emit_orientation(p);
  sync_view(p);
  ui_update(p);
}

static void handle_none_tap(Player *p, double x, uint32_t time_ms) {
  int third = 0;
  if (x < p->view.width / 3.0)
    third = -1;
  else if (x > p->view.width * 2.0 / 3.0)
    third = 1;

  if (p->have_last_none && third != 0 && third == p->last_none_third &&
      (uint32_t)(time_ms - p->last_none_time) <= 300) {
    p->have_last_none = 0;
    if (p->tap_id) {
      g_source_remove(p->tap_id);
      p->tap_id = 0;
    }
    double dur = p->view.duration_s;
    double target;
    if (third < 0) {
      target = p->view.position_s - 10.0;
      if (target < 0) target = 0;
      p->view.jump = -10;
    } else {
      target = p->view.position_s + 10.0;
      if (dur > 0 && target > dur) target = dur;
      p->view.jump = 10;
    }
    playback_seek_ms(p->playback, (gint64)(target * 1000.0 + 0.5));
    if (p->jump_id) g_source_remove(p->jump_id);
    p->jump_id = g_timeout_add(600, jump_timeout_cb, p);
    ui_update(p);
    return;
  }

  if (p->tap_id) {
    g_source_remove(p->tap_id);
    p->tap_id = 0;
  }
  p->have_last_none = 1;
  p->last_none_third = third;
  p->last_none_time = time_ms;
  p->tap_id = g_timeout_add(300, tap_hide_cb, p);
}

static void on_down(void *data, double x, double y, uint32_t time_ms) {
  Player *p = data;
  double vx, vy;
  map_touch(p, x, y, &vx, &vy);
  x = vx;
  y = vy;
  p->touch_active = 1;
  p->down_x = x;
  p->down_y = y;
  p->down_time = time_ms;
  p->view.scrubbing = false;
  sync_view(p);
  if (p->controls_shown && controls_hit(&p->view, x, y) == HIT_SEEK) {
    p->view.scrubbing = true;
    p->view.scrub_s = controls_seek_time(&p->view, x);
    draw_controls(p);
  }
  touch_activity(p);
}

static void on_move(void *data, double x, double y, uint32_t time_ms) {
  Player *p = data;
  if (!p->touch_active) return;
  (void)time_ms;
  double vx, vy;
  map_touch(p, x, y, &vx, &vy);
  x = vx;
  y = vy;
  sync_view(p);
  if (p->controls_shown && p->view.scrubbing) {
    p->view.scrub_s = controls_seek_time(&p->view, x);
    draw_controls(p);
  }
  touch_activity(p);
}

static void on_up(void *data, double x, double y, uint32_t time_ms) {
  Player *p = data;
  if (!p->touch_active) return;
  p->touch_active = 0;
  double vx, vy;
  map_touch(p, x, y, &vx, &vy);
  x = vx;
  y = vy;
  sync_view(p);

  double dx = x - p->down_x;
  double dy = y - p->down_y;

  if (p->view.scrubbing) {
    double t = p->view.scrub_s;
    p->view.scrubbing = false;
    playback_seek_ms(p->playback, (gint64)(t * 1000.0 + 0.5));
    ui_update(p);
    touch_activity(p);
    return;
  }

  if (dx * dx + dy * dy < 12.0 * 12.0) {
    if (!p->controls_shown) {
      p->controls_shown = 1;
      p->drawn = 0;
      ui_update(p);
    } else {
      ControlsHit hit = controls_hit(&p->view, x, y);
      if (hit == HIT_BACK) {
        fputs("{\"event\":\"closed\",\"reason\":\"back\"}\n", stdout);
        fflush(stdout);
        p->exit_code = 0;
        g_main_loop_quit(p->loop);
        return;
      } else if (hit == HIT_PLAY) {
        if (playback_state(p->playback) == PLAYBACK_PLAYING)
          playback_pause(p->playback);
        else
          playback_play(p->playback);
        ui_update(p);
      } else if (hit == HIT_REPLAY) {
        playback_seek_ms(p->playback, 0);
        playback_play(p->playback);
        ui_update(p);
      } else if (hit == HIT_ROTATE) {
        toggle_orientation(p);
      } else {
        handle_none_tap(p, x, time_ms);
      }
    }
  }
  touch_activity(p);
}

static gboolean tick_cb(gpointer data) {
  Player *p = data;
  playback_tick(p->playback);
  return G_SOURCE_CONTINUE;
}

static gboolean ui_tick_cb(gpointer data) {
  ui_update((Player *)data);
  return G_SOURCE_CONTINUE;
}

static gboolean stdin_cb(GIOChannel *channel, GIOCondition cond, gpointer data) {
  Player *p = data;
  (void)cond;
  GError *err = NULL;
  gchar *line = NULL;
  gsize len = 0;
  GIOStatus status = g_io_channel_read_line(channel, &line, &len, NULL, &err);
  if (status == G_IO_STATUS_AGAIN) {
    g_clear_error(&err);
    return G_SOURCE_CONTINUE;
  }
  if (status != G_IO_STATUS_NORMAL || !line) {
    g_clear_error(&err);
    g_free(line);
    p->exit_code = 0;
    g_main_loop_quit(p->loop);
    return G_SOURCE_REMOVE;
  }
  while (len > 0 && (line[len - 1] == '\n' || line[len - 1] == '\r')) line[--len] = '\0';
  if (strcmp(line, "quit") == 0) {
    g_free(line);
    p->exit_code = 0;
    g_main_loop_quit(p->loop);
    return G_SOURCE_REMOVE;
  } else if (strcmp(line, "pause") == 0) {
    playback_pause(p->playback);
  } else if (strcmp(line, "play") == 0) {
    playback_play(p->playback);
  } else if (strncmp(line, "seek ", 5) == 0) {
    const char *s = line + 5;
    while (*s == ' ' || *s == '\t') s++;
    char *end = NULL;
    long long ms = strtoll(s, &end, 10);
    if (end != s) playback_seek_ms(p->playback, ms < 0 ? 0 : (gint64)ms);
  }
  g_free(line);
  return G_SOURCE_CONTINUE;
}

static gboolean on_signal(gpointer data) {
  Player *p = data;
  p->exit_code = 0;
  g_main_loop_quit(p->loop);
  return G_SOURCE_REMOVE;
}

int main(int argc, char **argv) {
  if (argc != 2 || argv[1][0] != '/') {
    fprintf(stderr, "usage: carlos-player /absolute/path/to/file\n");
    return 2;
  }
  struct stat st;
  if (stat(argv[1], &st) != 0 || !S_ISREG(st.st_mode)) {
    fprintf(stderr, "carlos-player: not a regular file: %s\n", argv[1]);
    return 2;
  }

  gst_init(NULL, NULL);
  /* Until the restart mode for pausing and seeking exists, the stateful V4L2 hardware decoders stay
   * out: on the Redmi Note 9 Pro (Qualcomm venus) they deadlock on a pause or a mid-play seek. */
  {
    const char *hardware[] = {"v4l2h264dec", "v4l2h265dec", "v4l2vp9dec", "v4l2vp8dec"};
    for (size_t i = 0; i < sizeof hardware / sizeof hardware[0]; i++) {
      GstPluginFeature *feature = gst_registry_lookup_feature(gst_registry_get(), hardware[i]);
      if (!feature) continue;
      gst_plugin_feature_set_rank(feature, GST_RANK_NONE);
      gst_object_unref(feature);
    }
  }

  const char *basename = strrchr(argv[1], '/');
  basename = basename ? basename + 1 : argv[1];

  Window *window = window_create(basename);
  if (!window) {
    playback_emit_error("failed to open the window");
    return 1;
  }

  Playback *playback = playback_create(window, argv[1]);
  if (!playback) {
    window_destroy(window);
    return 1;
  }

  Player p;
  memset(&p, 0, sizeof p);
  p.window = window;
  p.playback = playback;
  p.loop = g_main_loop_new(NULL, FALSE);
  p.exit_code = 0;
  p.title = basename;

  window->on_input_data = &p;
  window->on_down = on_down;
  window->on_move = on_move;
  window->on_up = on_up;
  playback_set_loop(playback, p.loop, &p.exit_code);
  playback_set_on_video_size(playback, on_video_size, &p);

  GIOChannel *channel = g_io_channel_unix_new(STDIN_FILENO);
  g_io_channel_set_encoding(channel, NULL, NULL);
  g_io_add_watch(channel, G_IO_IN | G_IO_HUP | G_IO_ERR, stdin_cb, &p);

  g_unix_signal_add(SIGTERM, on_signal, &p);
  g_unix_signal_add(SIGINT, on_signal, &p);
  p.tick_id = g_timeout_add(500, tick_cb, &p);
  p.ui_id = g_timeout_add(100, ui_tick_cb, &p);

  if (!playback_play(playback)) {
    p.exit_code = 1;
  } else {
    p.controls_shown = 1;
    ui_update(&p);
    g_main_loop_run(p.loop);
  }

  if (p.tick_id) g_source_remove(p.tick_id);
  if (p.ui_id) g_source_remove(p.ui_id);
  if (p.hide_id) g_source_remove(p.hide_id);
  if (p.tap_id) g_source_remove(p.tap_id);
  if (p.jump_id) g_source_remove(p.jump_id);
  if (p.spinner_id) g_source_remove(p.spinner_id);
  playback_destroy(playback);
  window_destroy(window);
  g_main_loop_unref(p.loop);
  g_io_channel_unref(channel);
  return p.exit_code;
}
