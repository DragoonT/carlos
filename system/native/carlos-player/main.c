/* carlos-player: carlOS's native video player.
 *
 *   carlos-player /absolute/path/to/file
 *
 * One command per line on stdin, one JSON event per line on stdout. See README.md for the
 * protocol. Milestone 1 draws a fullscreen Wayland window and plays the file into it; controls
 * are left for a later milestone. */

#include <signal.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/stat.h>
#include <unistd.h>

#include <glib-unix.h>
#include <glib.h>
#include <gst/gst.h>

#include "playback.h"
#include "window.h"

typedef struct {
  GMainLoop *loop;
  struct Window *window;
  Playback *playback;
  guint tick_id;
  int exit_code;

  /* Milestone 1 only records taps; controls in a later milestone act on them. */
  double last_tap_x;
  double last_tap_y;
  uint32_t last_tap_time;
  int have_tap;
} Player;

static void on_tap(void *data, double x, double y, uint32_t time_ms) {
  Player *p = data;
  p->last_tap_x = x;
  p->last_tap_y = y;
  p->last_tap_time = time_ms;
  p->have_tap = 1;
}

static gboolean tick_cb(gpointer data) {
  Player *p = data;
  playback_tick(p->playback);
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

  window->on_tap_data = &p;
  window->on_tap = on_tap;
  playback_set_loop(playback, p.loop, &p.exit_code);

  GIOChannel *channel = g_io_channel_unix_new(STDIN_FILENO);
  g_io_channel_set_encoding(channel, NULL, NULL);
  g_io_add_watch(channel, G_IO_IN | G_IO_HUP | G_IO_ERR, stdin_cb, &p);

  g_unix_signal_add(SIGTERM, on_signal, &p);
  g_unix_signal_add(SIGINT, on_signal, &p);
  p.tick_id = g_timeout_add(500, tick_cb, &p);

  if (!playback_play(playback)) {
    p.exit_code = 1;
  } else {
    g_main_loop_run(p.loop);
  }

  if (p.tick_id) g_source_remove(p.tick_id);
  playback_destroy(playback);
  window_destroy(window);
  g_main_loop_unref(p.loop);
  g_io_channel_unref(channel);
  return p.exit_code;
}
