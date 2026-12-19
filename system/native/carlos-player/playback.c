#include <signal.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#include <gst/gst.h>
#include <gst/app/gstappsink.h>
#include <gst/base/gstbasesink.h>
#include <gst/gl/gl.h>
#include <gst/gl/gstglfuncs.h>
#include <gst/gl/wayland/wayland.h>
#include <gst/video/video.h>
#include <gst/video/videooverlay.h>
#include <gst/wayland/wayland.h>

#include "playback.h"
#include "window.h"

typedef enum {
  RESTART_IDLE,
  RESTART_PREROLL,
  RESTART_SEEKING
} RestartPhase;

struct Playback {
  GstElement *play;
  GstElement *sink;
  /* How the picture is drawn: waylandsink hands a hardware decoder's buffers, already in the
   * graphics' memory, to the compositor as they are; a software decoder's frames are in ordinary
   * memory, which waylandsink can only pass as shared memory, converted to RGB and copied by the
   * CPU and uploaded by the compositor every frame (4K HEVC: 149 of 450 frames on the Galaxy S21,
   * 342 of 360 at 62% CPU on the Redmi Note 9 Pro), so those go to glimagesink, which uploads
   * them and converts on the GPU (450 of 450; 360 of 360 at 32%). */
  gboolean use_gl;
  GstGLDisplay *gl_display;
  gint64 pending_seek_ms;
  /* Frames the sinks drew and dropped, over every pipeline, printed when the player ends. */
  guint64 frames_rendered;
  guint64 frames_dropped;
  /* While a restarted pipeline catches up with the remembered position, its picture goes to a
   * 1-pixel rectangle and its sound is muted, so the half second it plays from the file's start
   * before the seek's new segment does not show; the still stays on screen meanwhile. */
  gboolean hidden;
  int segments;
  gulong segment_probe;
  gchar *uri;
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
  gboolean restart_mode;
  gboolean restart_checked;
  RestartPhase restart_phase;
  gint64 restart_pos_ms;
  gint64 restart_seeked_ms;
  gint64 last_duration_ms;
  gboolean landscape;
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

static gboolean fall_back_idle(gpointer data);
static gboolean fall_back_to_wayland(Playback *p);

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
  if (!play) {
    *pos_ms = 0;
    *dur_ms = 0;
    return;
  }
  *pos_ms = gst_element_query_position(play, GST_FORMAT_TIME, &pos) && pos > 0
                ? pos / GST_MSECOND
                : 0;
  *dur_ms = gst_element_query_duration(play, GST_FORMAT_TIME, &dur) && dur > 0
                ? dur / GST_MSECOND
                : 0;
}

/* The position the person sees: while a restarted pipeline is still catching up (hidden), the
 * remembered target, not the half second it plays from the file's start. */
static void playback_query(Playback *p, gint64 *pos_ms, gint64 *dur_ms) {
  query_position(p->play, pos_ms, dur_ms);
  if (p->hidden) *pos_ms = p->restart_pos_ms;
}

static void emit_state_values(Playback *p, const char *state, gint64 pos_ms, gint64 dur_ms) {
  p->state = state;
  p->have_state = TRUE;
  if (dur_ms > 0) p->last_duration_ms = dur_ms;
  printf("{\"event\":\"state\",\"state\":\"%s\",\"position\":%" G_GINT64_FORMAT
         ",\"duration\":%" G_GINT64_FORMAT "}\n",
         state, pos_ms, dur_ms);
  fflush(stdout);
}

static void emit_state(Playback *p, const char *state) {
  gint64 pos_ms, dur_ms;
  playback_query(p, &pos_ms, &dur_ms);
  if (dur_ms <= 0) dur_ms = p->last_duration_ms;
  emit_state_values(p, state, pos_ms, dur_ms);
}

typedef struct {
  GstElement *pipeline;
  GstElement *convert;
  GstElement *sink;
  GstElement *audio_sink;
  gboolean video_linked;
  gboolean audio_linked;
} StillDecode;

/* uridecodebin's autoplug-select answers a GstAutoplugSelectResult (0 try, 1 expose, 2 skip): the
 * still is decoded in software, so the V4L2 hardware decoders are skipped. */
static gint still_autoplug_select(GstElement *bin, GstPad *pad, GstCaps *caps,
                                  GstElementFactory *factory, gpointer data) {
  (void)bin;
  (void)pad;
  (void)caps;
  (void)data;
  const gchar *name = factory ? gst_plugin_feature_get_name(GST_PLUGIN_FEATURE(factory)) : NULL;
  return (name && g_str_has_prefix(name, "v4l2")) ? 2 : 0;
}

static void still_pad_added(GstElement *bin, GstPad *pad, gpointer data) {
  (void)bin;
  StillDecode *sd = data;
  if (!sd || !sd->pipeline) return;
  GstCaps *caps = gst_pad_get_current_caps(pad);
  if (!caps) caps = gst_pad_query_caps(pad, NULL);
  gboolean video = FALSE, audio = FALSE;
  if (caps) {
    for (guint i = 0; i < gst_caps_get_size(caps) && !video && !audio; i++) {
      const GstStructure *st = gst_caps_get_structure(caps, i);
      const gchar *name = st ? gst_structure_get_name(st) : NULL;
      if (!name) continue;
      if (g_str_has_prefix(name, "video/"))
        video = TRUE;
      else if (g_str_has_prefix(name, "audio/"))
        audio = TRUE;
    }
    gst_caps_unref(caps);
  }
  if (video && !sd->video_linked) {
    GstPad *target = gst_element_get_static_pad(sd->convert, "sink");
    if (target) {
      if (gst_pad_link(pad, target) == GST_PAD_LINK_OK) sd->video_linked = TRUE;
      gst_object_unref(target);
    }
  } else if (audio && !sd->audio_linked) {
    GstPad *target = gst_element_get_static_pad(sd->audio_sink, "sink");
    if (target) {
      if (gst_pad_link(pad, target) == GST_PAD_LINK_OK) sd->audio_linked = TRUE;
      gst_object_unref(target);
    }
  }
}

/* Decode one BGRx frame at pos_ms with a short-lived software-decoding pipeline and paint it
 * on the video subsurface as a still. */
static void show_still_from_decode(Playback *p, gint64 pos_ms) {
  if (!p || !p->window || !p->uri) return;
  if (pos_ms < 0) pos_ms = 0;

  StillDecode sd;
  memset(&sd, 0, sizeof sd);
  const char *why = NULL;
  GstSample *sample = NULL;

  GstElement *pipe = gst_pipeline_new("still");
  GstElement *decode = gst_element_factory_make("uridecodebin", NULL);
  GstElement *convert = gst_element_factory_make("videoconvert", NULL);
  GstElement *scale = gst_element_factory_make("videoscale", NULL);
  GstElement *filter = gst_element_factory_make("capsfilter", NULL);
  GstElement *sink = gst_element_factory_make("appsink", NULL);
  GstElement *audio = gst_element_factory_make("fakesink", NULL);
  if (!pipe || !decode || !convert || !scale || !filter || !sink || !audio) {
    if (pipe) gst_object_unref(pipe);
    if (decode) gst_object_unref(decode);
    if (convert) gst_object_unref(convert);
    if (scale) gst_object_unref(scale);
    if (filter) gst_object_unref(filter);
    if (sink) gst_object_unref(sink);
    if (audio) gst_object_unref(audio);
    fprintf(stderr, "carlos-player: still decode: missing GStreamer element\n");
    return;
  }

  sd.pipeline = pipe;
  sd.convert = convert;
  sd.sink = sink;
  sd.audio_sink = audio;

  int cw = 0, ch = 0;
  if (p->have_video_caps && p->raw_video_width > 0 && p->raw_video_height > 0) {
    cw = p->raw_video_width;
    ch = p->raw_video_height;
    int longer = cw > ch ? cw : ch;
    if (longer > 1920) {
      double factor = 1920.0 / (double)longer;
      cw = (int)(cw * factor + 0.5);
      ch = (int)(ch * factor + 0.5);
      if (cw < 1) cw = 1;
      if (ch < 1) ch = 1;
    }
  }
  GstCaps *fcaps = cw > 0 && ch > 0
                       ? gst_caps_new_simple("video/x-raw", "format", G_TYPE_STRING, "BGRx",
                                             "width", G_TYPE_INT, cw, "height", G_TYPE_INT, ch,
                                             NULL)
                       : gst_caps_new_simple("video/x-raw", "format", G_TYPE_STRING, "BGRx", NULL);
  g_object_set(filter, "caps", fcaps, NULL);
  gst_caps_unref(fcaps);
  g_object_set(sink, "sync", FALSE, "max-buffers", (guint)1, "drop", TRUE, NULL);
  g_object_set(audio, "sync", FALSE, NULL);

  gst_bin_add_many(GST_BIN(pipe), decode, convert, scale, filter, sink, audio, NULL);
  if (!gst_element_link_many(convert, scale, filter, sink, NULL)) {
    why = "could not link elements";
    goto done;
  }

  g_signal_connect(decode, "autoplug-select", G_CALLBACK(still_autoplug_select), NULL);
  g_signal_connect(decode, "pad-added", G_CALLBACK(still_pad_added), &sd);
  g_object_set(decode, "uri", p->uri, NULL);

  if (gst_element_set_state(pipe, GST_STATE_PAUSED) == GST_STATE_CHANGE_FAILURE) {
    why = "could not start decoder";
    goto done;
  }
  GstStateChangeReturn state = gst_element_get_state(pipe, NULL, NULL, 3 * GST_SECOND);
  if (state == GST_STATE_CHANGE_FAILURE || state == GST_STATE_CHANGE_ASYNC) {
    why = "timed out waiting for preroll";
    goto done;
  }

  if (!gst_element_seek_simple(pipe, GST_FORMAT_TIME,
                               GST_SEEK_FLAG_FLUSH | GST_SEEK_FLAG_ACCURATE,
                               pos_ms * GST_MSECOND)) {
    why = "seek failed";
    goto done;
  }
  state = gst_element_get_state(pipe, NULL, NULL, 3 * GST_SECOND);
  if (state == GST_STATE_CHANGE_FAILURE || state == GST_STATE_CHANGE_ASYNC) {
    why = "timed out after seek";
    goto done;
  }

  sample = gst_app_sink_try_pull_preroll(GST_APP_SINK(sink), 2 * GST_SECOND);
  if (!sample) {
    why = "no preroll frame";
    goto done;
  }

  {
    GstBuffer *buf = gst_sample_get_buffer(sample);
    GstCaps *scaps = gst_sample_get_caps(sample);
    GstVideoInfo info;
    GstMapInfo map;
    if (!buf) {
      why = "sample has no buffer";
    } else if (!scaps || !gst_video_info_from_caps(&info, scaps)) {
      why = "bad frame caps";
    } else if (!gst_buffer_map(buf, &map, GST_MAP_READ)) {
      why = "could not map frame";
    } else {
      int width = GST_VIDEO_INFO_WIDTH(&info);
      int height = GST_VIDEO_INFO_HEIGHT(&info);
      int stride = GST_VIDEO_INFO_PLANE_STRIDE(&info, 0);
      if (GST_VIDEO_INFO_FORMAT(&info) != GST_VIDEO_FORMAT_BGRx) {
        why = "unexpected frame format";
      } else if (width <= 0 || height <= 0 || stride < width * 4 ||
                 (gsize)stride * (gsize)height > map.size) {
        why = "bad frame size";
      } else {
        window_show_still(p->window, (const uint8_t *)map.data, width, height, stride,
                          p->landscape);
      }
      gst_buffer_unmap(buf, &map);
    }
  }

done:
  if (sample) gst_sample_unref(sample);
  if (pipe) {
    gst_element_set_state(pipe, GST_STATE_NULL);
    gst_object_unref(pipe);
  }
  if (why) fprintf(stderr, "carlos-player: still decode: %s\n", why);
}

void playback_tick(Playback *p) {
  if (p->ended) return;
  if (p->have_state && p->state && strcmp(p->state, "playing") == 0)
    emit_state(p, "playing");
}

/* Both sinks turn the picture themselves (rotate-method), waylandsink by the compositor's buffer
 * transform and glimagesink as it draws. */
static void set_sink_rotation(GstElement *sink, gboolean landscape) {
  if (!sink || !g_object_class_find_property(G_OBJECT_GET_CLASS(sink), "rotate-method")) return;
  GstVideoOrientationMethod method = landscape ? GST_VIDEO_ORIENTATION_90R
                                               : GST_VIDEO_ORIENTATION_IDENTITY;
  g_object_set(sink, "rotate-method", method, NULL);
}

/* Which decoder playbin will use for the video, found before it plays: uridecodebin, with the same
 * registry, offers each candidate in rank order and the first video decoder offered is playbin's.
 * It is not opened: every decoder is refused (the stream is exposed undecoded) and the probe stops. */
typedef struct {
  GMutex lock;
  gboolean done;
  gboolean found;
  gboolean hardware;
  gchar *decoder;
} DecoderProbe;

static void probe_finish(DecoderProbe *probe, GstElementFactory *factory) {
  g_mutex_lock(&probe->lock);
  if (!probe->done) {
    probe->done = TRUE;
    if (factory) {
      const gchar *klass = gst_element_factory_get_metadata(factory, GST_ELEMENT_METADATA_KLASS);
      probe->found = TRUE;
      probe->hardware = klass && strstr(klass, "Hardware") != NULL;
      probe->decoder = g_strdup(gst_plugin_feature_get_name(GST_PLUGIN_FEATURE(factory)));
    }
  }
  g_mutex_unlock(&probe->lock);
}

static gint probe_autoplug_select(GstElement *bin, GstPad *pad, GstCaps *caps,
                                  GstElementFactory *factory, gpointer data) {
  (void)bin;
  (void)pad;
  (void)caps;
  const gchar *klass = gst_element_factory_get_metadata(factory, GST_ELEMENT_METADATA_KLASS);
  if (!klass || !strstr(klass, "Decoder")) return 0; /* GST_AUTOPLUG_SELECT_TRY: demuxers, parsers */
  if (strstr(klass, "Video")) probe_finish(data, factory);
  return 1; /* GST_AUTOPLUG_SELECT_EXPOSE */
}

static void probe_no_more_pads(GstElement *element, gpointer data) {
  (void)element;
  probe_finish(data, NULL);
}

static void probe_decoder(const gchar *uri, DecoderProbe *probe) {
  GstElement *pipe = gst_pipeline_new(NULL);
  GstElement *src = gst_element_factory_make("uridecodebin", NULL);
  if (!pipe || !src) {
    if (pipe) gst_object_unref(pipe);
    if (src) gst_object_unref(src);
    return;
  }
  g_object_set(src, "uri", uri, NULL);
  g_signal_connect(src, "autoplug-select", G_CALLBACK(probe_autoplug_select), probe);
  g_signal_connect(src, "no-more-pads", G_CALLBACK(probe_no_more_pads), probe);
  gst_bin_add(GST_BIN(pipe), src);
  GstBus *bus = gst_element_get_bus(pipe);
  gst_element_set_state(pipe, GST_STATE_PAUSED);
  gint64 end = g_get_monotonic_time() + 3 * G_TIME_SPAN_SECOND;
  for (;;) {
    g_mutex_lock(&probe->lock);
    gboolean done = probe->done;
    g_mutex_unlock(&probe->lock);
    if (done || g_get_monotonic_time() > end) break;
    GstMessage *message = gst_bus_timed_pop_filtered(bus, 20 * GST_MSECOND, GST_MESSAGE_ERROR);
    if (message) {
      gst_message_unref(message);
      probe_finish(probe, NULL);
    }
  }
  gst_element_set_state(pipe, GST_STATE_NULL);
  gst_object_unref(bus);
  gst_object_unref(pipe);
}

#ifndef GL_RENDERER
#define GL_RENDERER 0x1F01
#endif

static void read_renderer(GstGLContext *context, gpointer data) {
  const GLubyte *name = context->gl_vtable->GetString(GL_RENDERER);
  *(gchar **)data = g_strdup(name ? (const gchar *)name : "");
}

/* The OpenGL renderer glimagesink would draw with, on the display it is given; NULL without one. */
static gchar *gl_renderer(GstGLDisplay *display) {
  if (!display) return NULL;
  GstGLContext *context = gst_gl_context_new(display);
  gchar *name = NULL;
  GError *err = NULL;
  if (context && gst_gl_context_create(context, NULL, &err))
    gst_gl_context_thread_add(context, read_renderer, &name);
  g_clear_error(&err);
  if (context) gst_object_unref(context);
  return name;
}

/* Mesa's renderers on the CPU: drawing there is slower than waylandsink's copy (2 frames of 360
 * against 213, 4K HEVC in a virtual machine). */
static gboolean renderer_is_software(const gchar *name) {
  return strstr(name, "llvmpipe") || strstr(name, "softpipe") || strstr(name, "swrast") ||
         strstr(name, "Software Rasterizer");
}

/* CARLOS_PLAYER_VIDEO_SINK chooses for a device: gl, wayland, or auto (the default), which takes
 * waylandsink for a hardware decoder and glimagesink for a software one when OpenGL runs on the
 * graphics. */
static gboolean choose_gl(Playback *p, const gchar *uri) {
  const char *want = g_getenv("CARLOS_PLAYER_VIDEO_SINK");
  GstElementFactory *gl = gst_element_factory_find("glimagesink");
  gboolean have_gl = gl != NULL;
  if (gl) gst_object_unref(gl);
  if (want && strcmp(want, "wayland") == 0) return FALSE;
  if (want && strcmp(want, "gl") == 0) return have_gl;
  DecoderProbe probe;
  memset(&probe, 0, sizeof probe);
  g_mutex_init(&probe.lock);
  probe_decoder(uri, &probe);
  gboolean use_gl = have_gl && probe.found && !probe.hardware;
  if (use_gl && !p->gl_display)
    p->gl_display = GST_GL_DISPLAY(gst_gl_display_wayland_new_with_display(p->window->display));
  gchar *renderer = use_gl ? gl_renderer(p->gl_display) : NULL;
  if (use_gl && (!renderer || renderer_is_software(renderer))) use_gl = FALSE;
  fprintf(stderr, "carlos-player: video decoder %s (%s), OpenGL %s, drawn by %s\n",
          probe.found ? probe.decoder : "none", probe.hardware ? "hardware" : "software",
          renderer ? renderer : "not checked", use_gl ? "glimagesink" : "waylandsink");
  g_free(renderer);
  g_free(probe.decoder);
  g_mutex_clear(&probe.lock);
  return use_gl;
}

static void apply_render_rectangle(Playback *p) {
  if (!p->overlay || !GST_IS_VIDEO_OVERLAY(p->overlay)) return;
  if (p->render_width <= 0 || p->render_height <= 0) return;
  if (p->hidden)
    gst_video_overlay_set_render_rectangle(GST_VIDEO_OVERLAY(p->overlay), 0, 0, 1, 1);
  else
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

  /* glimagesink draws with our own Wayland connection, into a subsurface of the video surface. */
  const gchar *context_type = NULL;
  if (GST_MESSAGE_TYPE(message) == GST_MESSAGE_NEED_CONTEXT &&
      gst_message_parse_context_type(message, &context_type) && context_type &&
      strcmp(context_type, GST_GL_DISPLAY_CONTEXT_TYPE) == 0) {
    if (!p->gl_display)
      p->gl_display = GST_GL_DISPLAY(gst_gl_display_wayland_new_with_display(window->display));
    GstContext *context = gst_context_new(GST_GL_DISPLAY_CONTEXT_TYPE, TRUE);
    gst_context_set_gl_display(context, p->gl_display);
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
    /* Touches are the controls' (main.c), never the sink's. */
    gst_video_overlay_handle_events(GST_VIDEO_OVERLAY(overlay), FALSE);
    apply_render_rectangle(p);
    gst_message_unref(message);
    return GST_BUS_DROP;
  }

  return GST_BUS_PASS;
}

static gboolean element_is_v4l2_dec(GstElement *element) {
  if (!element) return FALSE;
  GstElementFactory *factory = gst_element_get_factory(element);
  if (!factory) return FALSE;
  const gchar *name =
      gst_plugin_feature_get_name(GST_PLUGIN_FEATURE(factory));
  if (!name) return FALSE;
  size_t len = strlen(name);
  return len >= 7 && strncmp(name, "v4l2", 4) == 0 && strcmp(name + len - 3, "dec") == 0;
}

static void detect_restart_mode(Playback *p) {
  GstIterator *it = gst_bin_iterate_recurse(GST_BIN(p->play));
  if (!it) return;
  GValue item = G_VALUE_INIT;
  gboolean done = FALSE;
  while (!done) {
    switch (gst_iterator_next(it, &item)) {
    case GST_ITERATOR_OK: {
      GstElement *element = g_value_get_object(&item);
      if (element_is_v4l2_dec(element)) {
        p->restart_mode = TRUE;
        done = TRUE;
      }
      g_value_reset(&item);
      break;
    }
    case GST_ITERATOR_RESYNC:
      gst_iterator_resync(it);
      break;
    case GST_ITERATOR_ERROR:
    case GST_ITERATOR_DONE:
      done = TRUE;
      break;
    }
  }
  g_value_unset(&item);
  gst_iterator_free(it);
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
      /* A restart's own trip through PAUSED is internal; the app's state stays as it was. */
      if (p->restart_mode && p->restart_phase != RESTART_IDLE) break;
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
    if (!p->restart_checked) {
      p->restart_checked = TRUE;
      detect_restart_mode(p);
    }
    maybe_emit_video_size(p);
    if (p->pending_seek_ms > 0) {
      gint64 ms = p->pending_seek_ms;
      p->pending_seek_ms = 0;
      gst_element_seek_simple(p->play, GST_FORMAT_TIME,
                              GST_SEEK_FLAG_FLUSH | GST_SEEK_FLAG_KEY_UNIT | GST_SEEK_FLAG_SNAP_BEFORE,
                              ms * GST_MSECOND);
    }
    if (p->restart_mode) {
      if (p->restart_phase == RESTART_PREROLL) {
        /* noflush: the frame at the sink stays; the seek starts a new segment after it. */
        p->restart_phase = RESTART_IDLE;
        p->restart_seeked_ms = p->restart_pos_ms;
        gst_element_seek_simple(p->play, GST_FORMAT_TIME,
                                GST_SEEK_FLAG_KEY_UNIT | GST_SEEK_FLAG_SNAP_BEFORE,
                                p->restart_pos_ms * GST_MSECOND);
        gst_element_set_state(p->play, GST_STATE_PLAYING);
        playback_set_rotation(p, p->landscape);
      } else if (p->restart_phase == RESTART_SEEKING) {
        if (p->restart_pos_ms != p->restart_seeked_ms) {
          p->restart_seeked_ms = p->restart_pos_ms;
          gst_element_seek_simple(p->play, GST_FORMAT_TIME,
                                  GST_SEEK_FLAG_FLUSH | GST_SEEK_FLAG_KEY_UNIT |
                                      GST_SEEK_FLAG_SNAP_BEFORE,
                                  p->restart_pos_ms * GST_MSECOND);
        } else {
          p->restart_phase = RESTART_IDLE;
          gst_element_set_state(p->play, GST_STATE_PLAYING);
          playback_set_rotation(p, p->landscape);
          if (p->window) window_clear_still(p->window);
        }
      }
    }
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
    if (p->use_gl && p->sink && gst_object_has_as_ancestor(GST_MESSAGE_SRC(msg), GST_OBJECT(p->sink))) {
      fprintf(stderr, "carlos-player: glimagesink failed (%s); waylandsink instead\n",
              err && err->message ? err->message : "unknown error");
      g_clear_error(&err);
      g_idle_add(fall_back_idle, p);
      break;
    }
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

static gboolean reveal_idle(gpointer data) {
  Playback *p = data;
  if (!p->hidden) return G_SOURCE_REMOVE;
  p->hidden = FALSE;
  if (p->play) g_object_set(p->play, "mute", FALSE, NULL);
  apply_render_rectangle(p);
  if (p->window) window_clear_still(p->window);
  return G_SOURCE_REMOVE;
}

/* The sink's second segment is the restart seek's: from there the picture is the remembered
 * position's, so it is shown again (on the main loop, where the Wayland calls belong). */
static GstPadProbeReturn segment_probe(GstPad *pad, GstPadProbeInfo *info, gpointer data) {
  (void)pad;
  Playback *p = data;
  GstEvent *event = GST_PAD_PROBE_INFO_EVENT(info);
  if (event && GST_EVENT_TYPE(event) == GST_EVENT_SEGMENT) {
    p->segments++;
    if (p->segments >= 2) {
      g_idle_add(reveal_idle, p);
      return GST_PAD_PROBE_REMOVE;
    }
  }
  return GST_PAD_PROBE_OK;
}

static void hide_until_target(Playback *p) {
  if (!p->sink) return;
  p->hidden = TRUE;
  p->segments = 0;
  if (p->play) g_object_set(p->play, "mute", TRUE, NULL);
  GstPad *pad = gst_element_get_static_pad(p->sink, "sink");
  if (pad) {
    p->segment_probe = gst_pad_add_probe(pad, GST_PAD_PROBE_TYPE_EVENT_DOWNSTREAM, segment_probe, p, NULL);
    gst_object_unref(pad);
  }
}

static gboolean create_pipeline(Playback *p) {
  GstElement *play = gst_element_factory_make("playbin", "player");
  if (!play) {
    playback_emit_error("playbin is not available");
    return FALSE;
  }

  const char *name = p->use_gl ? "glimagesink" : "waylandsink";
  GstElement *sink = gst_element_factory_make(name, NULL);
  if (!sink) {
    gchar *message = g_strdup_printf("%s is not available", name);
    playback_emit_error(message);
    g_free(message);
    gst_object_unref(play);
    return FALSE;
  }

  g_object_set(play, "uri", p->uri, NULL);
  g_object_set(play, "video-sink", sink, NULL);
  set_sink_rotation(sink, p->landscape);

  p->play = play;
  p->sink = gst_object_ref(sink);
  p->bus = gst_element_get_bus(play);
  gst_bus_set_sync_handler(p->bus, bus_sync_handler, p, NULL);
  p->bus_watch_id = gst_bus_add_watch(p->bus, bus_call, p);
  return TRUE;
}

/* The sink's own count (GstBaseSink's stats); glimagesink is a bin around its sink. */
static void count_frames(Playback *p) {
  if (!p->sink) return;
  GstElement *base = NULL;
  if (GST_IS_BASE_SINK(p->sink)) {
    base = gst_object_ref(p->sink);
  } else if (GST_IS_BIN(p->sink)) {
    GstIterator *it = gst_bin_iterate_sinks(GST_BIN(p->sink));
    GValue item = G_VALUE_INIT;
    if (gst_iterator_next(it, &item) == GST_ITERATOR_OK) base = gst_object_ref(g_value_get_object(&item));
    g_value_unset(&item);
    gst_iterator_free(it);
  }
  if (!base) return;
  GstStructure *stats = NULL;
  g_object_get(base, "stats", &stats, NULL);
  if (stats) {
    guint64 rendered = 0, dropped = 0;
    if (gst_structure_get_uint64(stats, "rendered", &rendered)) p->frames_rendered += rendered;
    if (gst_structure_get_uint64(stats, "dropped", &dropped)) p->frames_dropped += dropped;
    gst_structure_free(stats);
  }
  gst_object_unref(base);
}

static void destroy_pipeline(Playback *p) {
  if (!p) return;
  count_frames(p);
  if (p->bus_watch_id) {
    g_source_remove(p->bus_watch_id);
    p->bus_watch_id = 0;
  }
  if (p->bus) gst_bus_set_sync_handler(p->bus, NULL, NULL, NULL);
  if (p->play) gst_element_set_state(p->play, GST_STATE_NULL);
  if (p->bus) {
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
}

/* glimagesink could not start (no EGL, no GLES driver): the same position through waylandsink. */
static gboolean fall_back_to_wayland(Playback *p) {
  gint64 pos_ms = 0, dur_ms = 0;
  if (p->play) playback_query(p, &pos_ms, &dur_ms);
  gboolean paused = p->have_state && p->state && strcmp(p->state, "paused") == 0;
  destroy_pipeline(p);
  p->use_gl = FALSE;
  p->restart_mode = FALSE;
  if (!create_pipeline(p)) {
    p->failed = TRUE;
    return FALSE;
  }
  p->pending_seek_ms = pos_ms;
  if (gst_element_set_state(p->play, paused ? GST_STATE_PAUSED : GST_STATE_PLAYING) ==
      GST_STATE_CHANGE_FAILURE) {
    p->failed = TRUE;
    playback_emit_error("failed to start playback");
    return FALSE;
  }
  return TRUE;
}

static gboolean fall_back_idle(gpointer data) {
  Playback *p = data;
  if (p->use_gl && !fall_back_to_wayland(p)) {
    if (p->exit_code) *p->exit_code = 1;
    if (p->loop) g_main_loop_quit(p->loop);
  }
  return G_SOURCE_REMOVE;
}

Playback *playback_create(struct Window *window, const char *path) {
  GError *err = NULL;
  gchar *uri = gst_filename_to_uri(path, &err);
  if (!uri) {
    playback_emit_error(err && err->message ? err->message : "cannot make a URI for the file");
    g_clear_error(&err);
    return NULL;
  }

  Playback *p = g_new0(Playback, 1);
  p->uri = uri;
  p->window = window;
  p->render_width = window->width;
  p->render_height = window->height;
  p->use_gl = choose_gl(p, uri);

  if (create_pipeline(p)) {
    window->on_resize_data = p;
    window->on_resize = on_window_resize;
  } else {
    g_free(p->uri);
    g_free(p);
    return NULL;
  }

  return p;
}

void playback_set_loop(Playback *p, GMainLoop *loop, int *exit_code) {
  p->loop = loop;
  p->exit_code = exit_code;
}

/* How a restarted pipeline reaches the remembered position (an experiment, chosen on the phone):
 * "early" sends the flushing seek at once, before the first frame reaches the sink; "noflush" waits
 * for the preroll and seeks without a flush. A flush with a frame at the sink deadlocks the V4L2
 * decoder. */
static gboolean restart_early(void) {
  const char *mode = g_getenv("CARLOS_PLAYER_RESTART");
  return mode && strcmp(mode, "early") == 0;
}

static void restart_begin(Playback *p) {
  if (restart_early()) {
    p->restart_phase = RESTART_SEEKING;
    p->restart_seeked_ms = p->restart_pos_ms;
    gst_element_seek_simple(p->play, GST_FORMAT_TIME,
                            GST_SEEK_FLAG_FLUSH | GST_SEEK_FLAG_KEY_UNIT | GST_SEEK_FLAG_SNAP_BEFORE,
                            p->restart_pos_ms * GST_MSECOND);
  } else {
    hide_until_target(p);
    p->restart_phase = RESTART_PREROLL;
  }
}

gboolean playback_play(Playback *p) {
  if (!p) return FALSE;
  p->ended = FALSE;
  p->failed = FALSE;
  if (p->restart_mode && p->restart_phase != RESTART_IDLE) return TRUE;
  if (p->restart_mode && p->have_state && p->state && strcmp(p->state, "paused") == 0) {
    if (!p->play && !create_pipeline(p)) {
      p->failed = TRUE;
      return FALSE;
    }
    if (gst_element_set_state(p->play, GST_STATE_PAUSED) == GST_STATE_CHANGE_FAILURE) {
      p->failed = TRUE;
      playback_emit_error("failed to start playback");
      return FALSE;
    }
    restart_begin(p);
    return TRUE;
  }
  if (gst_element_set_state(p->play, GST_STATE_PLAYING) == GST_STATE_CHANGE_FAILURE) {
    if (p->use_gl) return fall_back_to_wayland(p);
    p->failed = TRUE;
    playback_emit_error("failed to start playback");
    return FALSE;
  }
  return TRUE;
}

gboolean playback_pause(Playback *p) {
  if (!p) return FALSE;
  if (!p->restart_mode)
    return gst_element_set_state(p->play, GST_STATE_PAUSED) != GST_STATE_CHANGE_FAILURE;
  if (p->have_state && p->state && strcmp(p->state, "paused") == 0) return TRUE;
  gint64 pos_ms = 0, dur_ms = 0;
  if (p->restart_phase != RESTART_IDLE) {
    pos_ms = p->restart_pos_ms;
    dur_ms = p->last_duration_ms;
  } else {
    read_video_caps(p);
    playback_query(p, &pos_ms, &dur_ms);
    if (dur_ms <= 0) dur_ms = p->last_duration_ms;
  }
  p->restart_pos_ms = pos_ms;
  p->restart_phase = RESTART_IDLE;
  destroy_pipeline(p);
  show_still_from_decode(p, pos_ms);
  emit_state_values(p, "paused", pos_ms, dur_ms);
  return TRUE;
}

gboolean playback_seek_ms(Playback *p, gint64 ms) {
  if (!p) return FALSE;
  if (ms < 0) ms = 0;
  p->ended = FALSE;
  if (!p->restart_mode) {
    return gst_element_seek_simple(
        p->play, GST_FORMAT_TIME,
        GST_SEEK_FLAG_FLUSH | GST_SEEK_FLAG_KEY_UNIT | GST_SEEK_FLAG_SNAP_NEAREST,
        ms * GST_MSECOND);
  }
  if (p->have_state && p->state && strcmp(p->state, "paused") == 0) {
    p->restart_phase = RESTART_IDLE;
    p->restart_pos_ms = ms;
    return TRUE;
  }
  if (p->restart_phase != RESTART_IDLE) {
    p->restart_pos_ms = ms;
    return TRUE;
  }
  p->restart_pos_ms = ms;
  read_video_caps(p);
  destroy_pipeline(p);
  show_still_from_decode(p, ms);
  if (!create_pipeline(p)) {
    p->failed = TRUE;
    return FALSE;
  }
  if (gst_element_set_state(p->play, GST_STATE_PAUSED) == GST_STATE_CHANGE_FAILURE) {
    p->failed = TRUE;
    playback_emit_error("failed to seek");
    return FALSE;
  }
  restart_begin(p);
  return TRUE;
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
  if (!p) return 0;
  if (p->restart_mode &&
      ((p->have_state && p->state && strcmp(p->state, "paused") == 0) ||
       p->restart_phase != RESTART_IDLE))
    return (double)p->restart_pos_ms / 1000.0;
  if (!p->play) return 0;
  gint64 pos_ms = 0, dur_ms = 0;
  playback_query(p, &pos_ms, &dur_ms);
  return (double)pos_ms / 1000.0;
}

double playback_duration_s(Playback *p) {
  if (!p) return 0;
  gint64 pos_ms = 0, dur_ms = 0;
  playback_query(p, &pos_ms, &dur_ms);
  if (dur_ms > 0) {
    p->last_duration_ms = dur_ms;
    return (double)dur_ms / 1000.0;
  }
  return (double)p->last_duration_ms / 1000.0;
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
  if (!p) return;
  p->landscape = landscape;
  set_sink_rotation(p->sink, landscape);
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

  destroy_pipeline(p);
  fprintf(stderr, "carlos-player: %" G_GUINT64_FORMAT " frames drawn, %" G_GUINT64_FORMAT " dropped\n",
          p->frames_rendered, p->frames_dropped);
  if (p->window) {
    if (p->window->on_resize_data == p) {
      p->window->on_resize_data = NULL;
      p->window->on_resize = NULL;
    }
    p->window = NULL;
  }
  if (p->gl_display) gst_object_unref(p->gl_display);
  g_free(p->uri);
  p->uri = NULL;
  g_free(p);
}
