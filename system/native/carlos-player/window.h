#ifndef CARLOS_PLAYER_WINDOW_H
#define CARLOS_PLAYER_WINDOW_H

#include <stdint.h>

#include <cairo.h>
#include <glib.h>
#include <wayland-client.h>

#include "xdg-shell-client-protocol.h"

struct ShmBuffer;
struct ControlsBuffer;

typedef struct Window {
  struct wl_display *display;
  struct wl_registry *registry;
  struct wl_compositor *compositor;
  struct wl_subcompositor *subcompositor;
  struct wl_shm *shm;
  struct zwp_idle_inhibit_manager_v1 *idle_manager;
  struct zwp_idle_inhibitor_v1 *idle_inhibitor;
  struct xdg_wm_base *wm_base;
  struct wl_seat *seat;
  struct wl_touch *touch;
  struct wl_pointer *pointer;
  struct wl_output *output;

  int32_t scale;

  struct wl_surface *surface;
  struct xdg_surface *xdg_surface;
  struct xdg_toplevel *toplevel;

  /* The surface waylandsink renders into, a subsurface of the toplevel. */
  struct wl_surface *video_surface;
  struct wl_subsurface *video_subsurface;

  /* Controls layer, made on first show as a subsurface above the video. */
  struct wl_surface *controls_surface;
  struct wl_subsurface *controls_subsurface;
  struct ControlsBuffer *controls_buffers;

  int width;
  int height;
  int configured;
  int close_requested;

  struct wl_buffer *buffer;
  struct ShmBuffer *current_buffer;

  /* Last pointer position in logical surface pixels. */
  double pointer_x;
  double pointer_y;
  int pointer_down;

  /* Last touch position in logical surface pixels. */
  double touch_x;
  double touch_y;
  int touch_down;
  int32_t touch_id;

  /* The last down position, kept for dragging. */
  double down_x;
  double down_y;
  uint32_t down_time;

  GSource *source;
  gpointer source_tag;

  void (*on_resize)(void *data, int width, int height);
  void *on_resize_data;
  void (*on_down)(void *data, double x, double y, uint32_t time_ms);
  void (*on_move)(void *data, double x, double y, uint32_t time_ms);
  void (*on_up)(void *data, double x, double y, uint32_t time_ms);
  void *on_input_data;
} Window;

Window *window_create(const char *title);
void window_inhibit_idle(Window *window, int playing);
void window_destroy(Window *window);

/* Draw the controls into a transparent ARGB8888 shm buffer and show it on the controls
   subsurface, creating the subsurface on first show. */
void window_controls_show(Window *window, void (*draw)(cairo_t *cr, void *data), void *data);
/* Detach the controls buffer and commit, hiding the controls subsurface. */
void window_controls_hide(Window *window);

/* Paint a BGRx still frame (from the video's last sample) onto the video subsurface, scaled to
   fit the window with its aspect kept, rotated 90 degrees clockwise when landscape (matching
   waylandsink's rotate-90). The still is only for display while the pipeline restarts. */
void window_show_still(Window *window, const uint8_t *bgrx, int width, int height, int stride,
                       gboolean landscape);
/* Paint the video subsurface black again, clearing any still. */
void window_clear_still(Window *window);

#endif
