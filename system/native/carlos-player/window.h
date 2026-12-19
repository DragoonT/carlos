#ifndef CARLOS_PLAYER_WINDOW_H
#define CARLOS_PLAYER_WINDOW_H

#include <stdint.h>

#include <glib.h>
#include <wayland-client.h>

#include "xdg-shell-client-protocol.h"

struct ShmBuffer;

typedef struct Window {
  struct wl_display *display;
  struct wl_registry *registry;
  struct wl_compositor *compositor;
  struct wl_subcompositor *subcompositor;
  struct wl_shm *shm;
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

  /* Controls layer for a later milestone; stays NULL for now. */
  struct wl_surface *controls_surface;
  struct wl_subsurface *controls_subsurface;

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

  /* The last down position, kept for dragging in a later milestone. */
  double down_x;
  double down_y;
  uint32_t down_time;

  GSource *source;
  gpointer source_tag;

  void (*on_resize)(void *data, int width, int height);
  void *on_resize_data;
  void (*on_tap)(void *data, double x, double y, uint32_t time_ms);
  void *on_tap_data;
} Window;

Window *window_create(const char *title);
void window_destroy(Window *window);

#endif
