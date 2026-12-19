#include <signal.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#include <gst/gst.h>
#include <gst/video/video.h>
#include <gst/video/videooverlay.h>
#include <gst/wayland/wayland.h>

#include "playback.h"
#include "window.h"

struct Playback {
  GstElement *play;
  GstElement *sink;
  GstElement *overlay;
  GstBus *bus;
  guint bus_watch_id;
  struct Window *window;
  GMainLoop *loop;
  int *exit_code;
  const char *state;
  gboolean have_state;
  gboolean ended;
  gboolean failed;
  int render_width;
  int render_height;
  int raw_video_width;
  int raw_video_height;
  gboolean have_video_caps;
  int video_width;
  int video_height;
  gboolean have_video_size;
  int orientation; /* 0 none, 1 rotate-90, 2 rotate-270 */
  void (*on_video_size)(void *data);
  void *on_video_size_data;
};

static void read_video_caps(Playback *p) {
  if (!p->sink) return;
  GstPad *pad = gst_element_get_static_pad(p->sink, "sink");
  if (!pad) return;
  GstCaps *caps = gst_pad_get_current_caps(pad);
  gst_object_unref(pad);
  if (!caps) return;
  const GstStructure *s = gst_caps_get_structure(caps, 0);
  int w = 0, h = 0;
  if (s && gst_structure_get_int(s, "width", &w) &&
      gst_structure_get_int(s, "height", &h) && w > 0 && h > 0) {
    p->raw_video_width = w;
    p->raw_video_height = h;
    p->have_video_caps = TRUE;
  }
  gst_caps_unref(caps);
}

static void maybe_emit_video_size(Playback *p) {
  read_video_caps(p);
  if (p->have_video_size || !p->have_video_caps) return;
  int w = p->raw_video_width;
  int h = p->raw_video_height;
  if (p->orientation == 1 || p->orientation == 2) {
    int t = w;
    w = h;
    h = t;
  }
  p->video_width = w;
  p->video_height = h;
  p->have_video_size = TRUE;
  if (p->on_video_size) p->on_video_size(p->on_video_size_data);
}

static void json_string(FILE *out, const char *s) {
  fputc('"', out);
  for (const unsigned char *p = (const unsigned char *)s; *p; p++) {
    switch (*p) {
    case '"': fputs("\\\"", out); break;
    case '\\': fputs("\\\\", out); break;
    case '\b': fputs("\\b", out); break;
    case '\f': fputs("\\f", out); break;
    case '\n': fputs("\\n", out); break;
    case '\r': fputs("\\r", out); break;
    case '\t': fputs("\\t", out); break;
    default:
      if (*p < 0x20)
        fprintf(out, "\\u%04x", *p);
      else
        fputc(*p, out);
    }
  }
  fputc('"', out);
}

void playback_emit_error(const char *message) {
  fputs("{\"event\":\"error\",\"message\":", stdout);
  json_string(stdout, message);
  fputs("}\n", stdout);
  fflush(stdout);
}

static void query_position(GstElement *play, gint64 *pos_ms, gint64 *dur_ms) {
  gint64 pos = 0, dur = 0;
  *pos_ms = gst_element_query_position(play, GST_FORMAT_TIME, &pos) && pos > 0
                ? pos / GST_MSECOND
                : 0;
  *dur_ms = gst_element_query_duration(play, GST_FORMAT_TIME, &dur) && dur > 0
                ? dur / GST_MSECOND
                : 0;
}

static void emit_state(Playback *p, const char *state) {
  gint64 pos_ms, dur_ms;
  p->state = state;
  p->have_state = TRUE;
  query_position(p->play, &pos_ms, &dur_ms);
  printf("{\"event\":\"state\",\"state\":\"%s\",\"position\":%" G_GINT64_FORMAT
         ",\"duration\":%" G_GINT64_FORMAT "}\n",
         state, pos_ms, dur_ms);
  fflush(stdout);
}

void playback_tick(Playback *p) {
  if (p->ended) return;
  if (p->have_state && p->state && strcmp(p->state, "playing") == 0)
    emit_state(p, "playing");
}

static void apply_render_rectangle(Playback *p) {
  if (!p->overlay || !GST_IS_VIDEO_OVERLAY(p->overlay)) return;
  if (p->render_width <= 0 || p->render_height <= 0) return;
  gst_video_overlay_set_render_rectangle(GST_VIDEO_OVERLAY(p->overlay), 0, 0,
                                         p->render_width, p->render_height);
  /* waylandsink puts its own synchronized subsurfaces under the surface it is given; they appear
   * and move only when that surface, and the toplevel above it, are committed again. */
  wl_surface_commit(p->window->video_surface);
  wl_surface_commit(p->window->surface);
  wl_display_flush(p->window->display);
}

static GstBusSyncReply bus_sync_handler(GstBus *bus, GstMessage *message, gpointer data) {
  (void)bus;
  Playback *p = data;
  struct Window *window = p->window;

  if (gst_is_wl_display_handle_need_context_message(message)) {
    GstContext *context = gst_wl_display_handle_context_new(window->display);
    gst_element_set_context(GST_ELEMENT(GST_MESSAGE_SRC(message)), context);
    gst_context_unref(context);
    gst_message_unref(message);
    return GST_BUS_DROP;
  }

  if (gst_is_video_overlay_prepare_window_handle_message(message)) {
    GstElement *overlay = GST_ELEMENT(GST_MESSAGE_SRC(message));
    if (p->overlay) gst_object_unref(p->overlay);
    p->overlay = gst_object_ref(overlay);
    /* The video subsurface, which has a black buffer of its own (a subsurface shows only once it
     * has content); the controls are placed above it. */
    gst_video_overlay_set_window_handle(GST_VIDEO_OVERLAY(overlay), (guintptr)window->video_surface);
    apply_render_rectangle(p);
    gst_message_unref(message);
    return GST_BUS_DROP;
  }

  return GST_BUS_PASS;
}

static gboolean bus_call(GstBus *bus, GstMessage *msg, gpointer data) {
  (void)bus;
  Playback *p = data;
  switch (GST_MESSAGE_TYPE(msg)) {
  case GST_MESSAGE_STATE_CHANGED: {
    if (GST_MESSAGE_SRC(msg) != GST_OBJECT(p->play)) break;
    GstState old_state, new_state, pending;
    gst_message_parse_state_changed(msg, &old_state, &new_state, &pending);
    (void)old_state;
    (void)pending;
    if (new_state == GST_STATE_PLAYING) {
      if (!p->have_state || strcmp(p->state, "playing") != 0) emit_state(p, "playing");
    } else if (new_state == GST_STATE_PAUSED) {
      if (!p->have_state || strcmp(p->state, "paused") != 0) emit_state(p, "paused");
    }
    break;
  }
  case GST_MESSAGE_BUFFERING: {
    gint percent = 0;
    gst_message_parse_buffering(msg, &percent);
    if (percent < 100) {
      if (!p->have_state || strcmp(p->state, "buffering") != 0)
        emit_state(p, "buffering");
    } else if (p->have_state && strcmp(p->state, "buffering") == 0) {
      GstState current = GST_STATE_NULL;
      gst_element_get_state(p->play, &current, NULL, 0);
      emit_state(p, current == GST_STATE_PAUSED ? "paused" : "playing");
    }
    break;
  }
  case GST_MESSAGE_TAG: {
    GstTagList *tags = NULL;
    gst_message_parse_tag(msg, &tags);
    if (tags) {
      gchar *orientation = NULL;
      /* GST_TAG_IMAGE_ORIENTATION, without linking gstreamer-tag. */
      if (gst_tag_list_get_string(tags, "image-orientation", &orientation) && orientation) {
        if (strstr(orientation, "rotate-90"))
          p->orientation = 1;
        else if (strstr(orientation, "rotate-270"))
          p->orientation = 2;
        g_free(orientation);
      }
      gst_tag_list_unref(tags);
      maybe_emit_video_size(p);
    }
    break;
  }
  case GST_MESSAGE_ASYNC_DONE:
    maybe_emit_video_size(p);
    break;
  case GST_MESSAGE_EOS:
    /* Milestone 1: emit ended and stay; the window keeps the last frame. */
    p->ended = TRUE;
    fputs("{\"event\":\"ended\"}\n", stdout);
    fflush(stdout);
    break;
  case GST_MESSAGE_ERROR: {
    GError *err = NULL;
    gst_message_parse_error(msg, &err, NULL);
    p->failed = TRUE;
    playback_emit_error(err && err->message ? err->message : "unknown error");
    g_clear_error(&err);
    if (p->exit_code) *p->exit_code = 1;
    if (p->loop) g_main_loop_quit(p->loop);
    break;
  }
  default:
    break;
  }
  return G_SOURCE_CONTINUE;
}

static void on_window_resize(void *data, int width, int height) {
  playback_resize((Playback *)data, width, height);
}

Playback *playback_create(struct Window *window, const char *path) {
  GError *err = NULL;
  gchar *uri = gst_filename_to_uri(path, &err);
  if (!uri) {
    playback_emit_error(err && err->message ? err->message : "cannot make a URI for the file");
    g_clear_error(&err);
    return NULL;
  }

  GstElement *play = gst_element_factory_make("playbin", "player");
  if (!play) {
    playback_emit_error("playbin is not available");
    g_free(uri);
    return NULL;
  }

  GstElement *sink = gst_element_factory_make("waylandsink", NULL);
  if (!sink) {
    playback_emit_error("waylandsink is not available");
    g_free(uri);
    gst_object_unref(play);
    return NULL;
  }

  g_object_set(play, "uri", uri, NULL);
  g_object_set(play, "video-sink", sink, NULL);
  g_free(uri);

  Playback *p = g_new0(Playback, 1);
  p->play = play;
  p->sink = gst_object_ref(sink);
  p->window = window;
  p->render_width = window->width;
  p->render_height = window->height;

  p->bus = gst_element_get_bus(play);
  gst_bus_set_sync_handler(p->bus, bus_sync_handler, p, NULL);
  p->bus_watch_id = gst_bus_add_watch(p->bus, bus_call, p);

  window->on_resize_data = p;
  window->on_resize = on_window_resize;

  return p;
}

void playback_set_loop(Playback *p, GMainLoop *loop, int *exit_code) {
  p->loop = loop;
  p->exit_code = exit_code;
}

gboolean playback_play(Playback *p) {
  if (!p) return FALSE;
  p->ended = FALSE;
  p->failed = FALSE;
  if (gst_element_set_state(p->play, GST_STATE_PLAYING) == GST_STATE_CHANGE_FAILURE) {
    p->failed = TRUE;
    playback_emit_error("failed to start playback");
    return FALSE;
  }
  return TRUE;
}

gboolean playback_pause(Playback *p) {
  if (!p) return FALSE;
  return gst_element_set_state(p->play, GST_STATE_PAUSED) != GST_STATE_CHANGE_FAILURE;
}

gboolean playback_seek_ms(Playback *p, gint64 ms) {
  if (!p) return FALSE;
  if (ms < 0) ms = 0;
  p->ended = FALSE;
  return gst_element_seek_simple(
      p->play, GST_FORMAT_TIME,
      GST_SEEK_FLAG_FLUSH | GST_SEEK_FLAG_KEY_UNIT | GST_SEEK_FLAG_SNAP_NEAREST,
      ms * GST_MSECOND);
}

PlaybackState playback_state(Playback *p) {
  if (!p) return PLAYBACK_FAILED;
  if (p->failed) return PLAYBACK_FAILED;
  if (p->ended) return PLAYBACK_ENDED;
  if (!p->have_state || !p->state) return PLAYBACK_PLAYING;
  if (strcmp(p->state, "playing") == 0) return PLAYBACK_PLAYING;
  if (strcmp(p->state, "paused") == 0) return PLAYBACK_PAUSED;
  if (strcmp(p->state, "buffering") == 0) return PLAYBACK_BUFFERING;
  return PLAYBACK_PLAYING;
}

double playback_position_s(Playback *p) {
  if (!p || !p->play) return 0;
  gint64 pos_ms = 0, dur_ms = 0;
  query_position(p->play, &pos_ms, &dur_ms);
  return (double)pos_ms / 1000.0;
}

double playback_duration_s(Playback *p) {
  if (!p || !p->play) return 0;
  gint64 pos_ms = 0, dur_ms = 0;
  query_position(p->play, &pos_ms, &dur_ms);
  return (double)dur_ms / 1000.0;
}

int playback_video_size(Playback *p, int *width, int *height) {
  if (!p || !p->have_video_size) return 0;
  if (width) *width = p->video_width;
  if (height) *height = p->video_height;
  return 1;
}

void playback_set_on_video_size(Playback *p, PlaybackVideoSizeFunc callback, void *data) {
  if (!p) return;
  p->on_video_size = callback;
  p->on_video_size_data = data;
}

void playback_set_rotation(Playback *p, gboolean landscape) {
  if (!p || !p->sink) return;
  GstVideoOrientationMethod method = landscape ? GST_VIDEO_ORIENTATION_90R
                                               : GST_VIDEO_ORIENTATION_IDENTITY;
  g_object_set(p->sink, "rotate-method", method, NULL);
}

void playback_resize(Playback *p, int width, int height) {
  if (!p) return;
  if (width <= 0 || height <= 0) return;
  p->render_width = width;
  p->render_height = height;
  apply_render_rectangle(p);
}

void playback_destroy(Playback *p) {
  if (!p) return;

  if (p->play) gst_element_set_state(p->play, GST_STATE_NULL);

  if (p->bus_watch_id) {
    g_source_remove(p->bus_watch_id);
    p->bus_watch_id = 0;
  }
  if (p->bus) {
    gst_bus_set_sync_handler(p->bus, NULL, NULL, NULL);
    gst_object_unref(p->bus);
    p->bus = NULL;
  }
  if (p->overlay) {
    gst_object_unref(p->overlay);
    p->overlay = NULL;
  }
  if (p->sink) {
    gst_object_unref(p->sink);
    p->sink = NULL;
  }
  if (p->play) {
    gst_object_unref(p->play);
    p->play = NULL;
  }
  if (p->window) {
    if (p->window->on_resize_data == p) {
      p->window->on_resize_data = NULL;
      p->window->on_resize = NULL;
    }
    p->window = NULL;
  }
  g_free(p);
}
