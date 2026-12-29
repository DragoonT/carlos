#define _GNU_SOURCE

#include <errno.h>
#include <fcntl.h>
#include <math.h>
#include <poll.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/mman.h>
#include <sys/types.h>
#include <unistd.h>

#include <glib.h>
#include <wayland-client.h>
#include <wayland-util.h>

#include "window.h"
#include "idle-inhibit-client-protocol.h"

#ifndef MFD_CLOEXEC
#define MFD_CLOEXEC 0x0001U
#endif

#define DEFAULT_WIDTH 540
#define DEFAULT_HEIGHT 1200

struct ShmBuffer {
  Window *window;
  struct wl_buffer *buffer;
};

struct ControlsBuffer {
  Window *window;
  struct wl_buffer *buffer;
  void *data;
  size_t size;
  int32_t width;
  int32_t height;
  int32_t stride;
  int busy;
  struct ControlsBuffer *next;
};

static void paint_toplevel(Window *window);

static int create_shm_fd(size_t size) {
  int fd = memfd_create("carlos-player", MFD_CLOEXEC);
  if (fd < 0) {
    fprintf(stderr, "carlos-player: memfd_create failed: %s\n", strerror(errno));
    return -1;
  }
  if (ftruncate(fd, (off_t)size) < 0) {
    fprintf(stderr, "carlos-player: ftruncate failed: %s\n", strerror(errno));
    close(fd);
    return -1;
  }
  return fd;
}

static void wl_buffer_release(void *data, struct wl_buffer *buffer) {
  struct ShmBuffer *shm_buffer = data;
  Window *window = shm_buffer->window;
  if (window->current_buffer == shm_buffer) {
    window->current_buffer = NULL;
    window->buffer = NULL;
  }
  wl_buffer_destroy(buffer);
  g_free(shm_buffer);
}

static const struct wl_buffer_listener buffer_listener = {
    .release = wl_buffer_release,
};

static void output_geometry(void *data, struct wl_output *output, int32_t x, int32_t y,
                            int32_t physical_width, int32_t physical_height, int32_t subpixel,
                            const char *make, const char *model, int32_t transform) {
  (void)data;
  (void)output;
  (void)x;
  (void)y;
  (void)physical_width;
  (void)physical_height;
  (void)subpixel;
  (void)make;
  (void)model;
  (void)transform;
}

static void output_mode(void *data, struct wl_output *output, uint32_t flags, int32_t width,
                        int32_t height, int32_t refresh) {
  (void)data;
  (void)output;
  (void)flags;
  (void)width;
  (void)height;
  (void)refresh;
}

static void output_done(void *data, struct wl_output *output) {
  (void)data;
  (void)output;
}

static void output_scale(void *data, struct wl_output *output, int32_t factor) {
  (void)output;
  Window *window = data;
  window->scale = factor > 0 ? factor : 1;
}

static void output_name(void *data, struct wl_output *output, const char *name) {
  (void)data;
  (void)output;
  (void)name;
}

static void output_description(void *data, struct wl_output *output, const char *description) {
  (void)data;
  (void)output;
  (void)description;
}

static const struct wl_output_listener output_listener = {
    .geometry = output_geometry,
    .mode = output_mode,
    .done = output_done,
    .scale = output_scale,
    .name = output_name,
    .description = output_description,
};

static void pointer_enter(void *data, struct wl_pointer *pointer, uint32_t serial,
                          struct wl_surface *surface, wl_fixed_t sx, wl_fixed_t sy) {
  (void)pointer;
  (void)serial;
  (void)surface;
  Window *window = data;
  window->pointer_x = wl_fixed_to_double(sx);
  window->pointer_y = wl_fixed_to_double(sy);
}

static void pointer_leave(void *data, struct wl_pointer *pointer, uint32_t serial,
                          struct wl_surface *surface) {
  (void)data;
  (void)pointer;
  (void)serial;
  (void)surface;
}

static void pointer_motion(void *data, struct wl_pointer *pointer, uint32_t time, wl_fixed_t sx,
                           wl_fixed_t sy) {
  (void)pointer;
  Window *window = data;
  window->pointer_x = wl_fixed_to_double(sx);
  window->pointer_y = wl_fixed_to_double(sy);
  if (window->pointer_down && window->on_move)
    window->on_move(window->on_input_data, window->pointer_x, window->pointer_y, time);
}

static void pointer_button(void *data, struct wl_pointer *pointer, uint32_t serial, uint32_t time,
                           uint32_t button, uint32_t state) {
  (void)pointer;
  (void)serial;
  (void)button;
  Window *window = data;
  if (state == WL_POINTER_BUTTON_STATE_PRESSED) {
    window->pointer_down = 1;
    window->down_x = window->pointer_x;
    window->down_y = window->pointer_y;
    window->down_time = time;
    if (window->on_down)
      window->on_down(window->on_input_data, window->pointer_x, window->pointer_y, time);
  } else if (state == WL_POINTER_BUTTON_STATE_RELEASED) {
    if (window->pointer_down) {
      window->pointer_down = 0;
      if (window->on_up)
        window->on_up(window->on_input_data, window->pointer_x, window->pointer_y, time);
    }
  }
}

static void pointer_axis(void *data, struct wl_pointer *pointer, uint32_t time, uint32_t axis,
                         wl_fixed_t value) {
  (void)data;
  (void)pointer;
  (void)time;
  (void)axis;
  (void)value;
}

static void pointer_frame(void *data, struct wl_pointer *pointer) {
  (void)data;
  (void)pointer;
}

static void pointer_axis_source(void *data, struct wl_pointer *pointer, uint32_t source) {
  (void)data;
  (void)pointer;
  (void)source;
}

static void pointer_axis_stop(void *data, struct wl_pointer *pointer, uint32_t time, uint32_t axis) {
  (void)data;
  (void)pointer;
  (void)time;
  (void)axis;
}

static void pointer_axis_discrete(void *data, struct wl_pointer *pointer, uint32_t axis,
                                  int32_t discrete) {
  (void)data;
  (void)pointer;
  (void)axis;
  (void)discrete;
}

static void pointer_axis_value120(void *data, struct wl_pointer *pointer, uint32_t axis,
                                  int32_t value120) {
  (void)data;
  (void)pointer;
  (void)axis;
  (void)value120;
}

static void pointer_axis_relative_direction(void *data, struct wl_pointer *pointer, uint32_t axis,
                                            uint32_t direction) {
  (void)data;
  (void)pointer;
  (void)axis;
  (void)direction;
}

static const struct wl_pointer_listener pointer_listener = {
    .enter = pointer_enter,
    .leave = pointer_leave,
    .motion = pointer_motion,
    .button = pointer_button,
    .axis = pointer_axis,
    .frame = pointer_frame,
    .axis_source = pointer_axis_source,
    .axis_stop = pointer_axis_stop,
    .axis_discrete = pointer_axis_discrete,
    .axis_value120 = pointer_axis_value120,
    .axis_relative_direction = pointer_axis_relative_direction,
};

static void touch_down(void *data, struct wl_touch *touch, uint32_t serial, uint32_t time,
                       struct wl_surface *surface, int32_t id, wl_fixed_t x, wl_fixed_t y) {
  (void)touch;
  (void)serial;
  (void)surface;
  Window *window = data;
  if (window->touch_down) return;
  window->touch_down = 1;
  window->touch_id = id;
  window->touch_x = wl_fixed_to_double(x);
  window->touch_y = wl_fixed_to_double(y);
  window->down_x = window->touch_x;
  window->down_y = window->touch_y;
  window->down_time = time;
  if (window->on_down)
    window->on_down(window->on_input_data, window->touch_x, window->touch_y, time);
}

static void touch_up(void *data, struct wl_touch *touch, uint32_t serial, uint32_t time,
                     int32_t id) {
  (void)touch;
  (void)serial;
  Window *window = data;
  if (!window->touch_down || id != window->touch_id) return;
  window->touch_down = 0;
  if (window->on_up)
    window->on_up(window->on_input_data, window->touch_x, window->touch_y, time);
}

static void touch_motion(void *data, struct wl_touch *touch, uint32_t time, int32_t id,
                         wl_fixed_t x, wl_fixed_t y) {
  (void)touch;
  Window *window = data;
  if (!window->touch_down || id != window->touch_id) return;
  window->touch_x = wl_fixed_to_double(x);
  window->touch_y = wl_fixed_to_double(y);
  if (window->on_move)
    window->on_move(window->on_input_data, window->touch_x, window->touch_y, time);
}

static void touch_frame(void *data, struct wl_touch *touch) {
  (void)data;
  (void)touch;
}

static void touch_cancel(void *data, struct wl_touch *touch) {
  (void)touch;
  Window *window = data;
  window->touch_down = 0;
}

static void touch_shape(void *data, struct wl_touch *touch, int32_t id, wl_fixed_t major,
                        wl_fixed_t minor) {
  (void)data;
  (void)touch;
  (void)id;
  (void)major;
  (void)minor;
}

static void touch_orientation(void *data, struct wl_touch *touch, int32_t id, wl_fixed_t orientation) {
  (void)data;
  (void)touch;
  (void)id;
  (void)orientation;
}

static const struct wl_touch_listener touch_listener = {
    .down = touch_down,
    .up = touch_up,
    .motion = touch_motion,
    .frame = touch_frame,
    .cancel = touch_cancel,
    .shape = touch_shape,
    .orientation = touch_orientation,
};

static void seat_capabilities(void *data, struct wl_seat *seat, uint32_t capabilities) {
  Window *window = data;
  if ((capabilities & WL_SEAT_CAPABILITY_TOUCH) && !window->touch) {
    window->touch = wl_seat_get_touch(seat);
    wl_touch_add_listener(window->touch, &touch_listener, window);
  } else if (!(capabilities & WL_SEAT_CAPABILITY_TOUCH) && window->touch) {
    wl_proxy_destroy((struct wl_proxy *)window->touch);
    window->touch = NULL;
  }
  if ((capabilities & WL_SEAT_CAPABILITY_POINTER) && !window->pointer) {
    window->pointer = wl_seat_get_pointer(seat);
    wl_pointer_add_listener(window->pointer, &pointer_listener, window);
  } else if (!(capabilities & WL_SEAT_CAPABILITY_POINTER) && window->pointer) {
    wl_proxy_destroy((struct wl_proxy *)window->pointer);
    window->pointer = NULL;
  }
}

static void seat_name(void *data, struct wl_seat *seat, const char *name) {
  (void)data;
  (void)seat;
  (void)name;
}

static const struct wl_seat_listener seat_listener = {
    .capabilities = seat_capabilities,
    .name = seat_name,
};

static void wm_base_ping(void *data, struct xdg_wm_base *wm_base, uint32_t serial) {
  (void)data;
  xdg_wm_base_pong(wm_base, serial);
}

static const struct xdg_wm_base_listener wm_base_listener = {
    .ping = wm_base_ping,
};

static void registry_global(void *data, struct wl_registry *registry, uint32_t name,
                            const char *interface, uint32_t version) {
  Window *window = data;

  if (strcmp(interface, wl_compositor_interface.name) == 0) {
    uint32_t bind_version = version < 4 ? version : 4;
    window->compositor =
        wl_registry_bind(registry, name, &wl_compositor_interface, bind_version);
  } else if (strcmp(interface, wl_subcompositor_interface.name) == 0) {
    window->subcompositor =
        wl_registry_bind(registry, name, &wl_subcompositor_interface, 1);
  } else if (strcmp(interface, wl_shm_interface.name) == 0) {
    window->shm = wl_registry_bind(registry, name, &wl_shm_interface, 1);
  } else if (strcmp(interface, zwp_idle_inhibit_manager_v1_interface.name) == 0 &&
             !window->idle_manager) {
    window->idle_manager =
        wl_registry_bind(registry, name, &zwp_idle_inhibit_manager_v1_interface, 1);
  } else if (strcmp(interface, xdg_wm_base_interface.name) == 0 && !window->wm_base) {
    window->wm_base = wl_registry_bind(registry, name, &xdg_wm_base_interface, 1);
    xdg_wm_base_add_listener(window->wm_base, &wm_base_listener, window);
  } else if (strcmp(interface, wl_seat_interface.name) == 0 && !window->seat) {
    uint32_t bind_version = version < 5 ? version : 5;
    window->seat = wl_registry_bind(registry, name, &wl_seat_interface, bind_version);
    wl_seat_add_listener(window->seat, &seat_listener, window);
  } else if (strcmp(interface, wl_output_interface.name) == 0 && !window->output) {
    uint32_t bind_version = version < 3 ? version : 3;
    window->output = wl_registry_bind(registry, name, &wl_output_interface, bind_version);
    wl_output_add_listener(window->output, &output_listener, window);
  }
}

static void registry_global_remove(void *data, struct wl_registry *registry, uint32_t name) {
  (void)data;
  (void)registry;
  (void)name;
}

static const struct wl_registry_listener registry_listener = {
    .global = registry_global,
    .global_remove = registry_global_remove,
};

static void toplevel_configure(void *data, struct xdg_toplevel *toplevel, int32_t width,
                               int32_t height, struct wl_array *states) {
  (void)toplevel;
  (void)states;
  Window *window = data;
  window->width = width > 0 ? width : DEFAULT_WIDTH;
  window->height = height > 0 ? height : DEFAULT_HEIGHT;
}

static void toplevel_close(void *data, struct xdg_toplevel *toplevel) {
  (void)toplevel;
  Window *window = data;
  window->close_requested = 1;
}

static void toplevel_configure_bounds(void *data, struct xdg_toplevel *toplevel, int32_t width,
                                      int32_t height) {
  (void)data;
  (void)toplevel;
  (void)width;
  (void)height;
}

static void toplevel_wm_capabilities(void *data, struct xdg_toplevel *toplevel,
                                     struct wl_array *capabilities) {
  (void)data;
  (void)toplevel;
  (void)capabilities;
}

static const struct xdg_toplevel_listener toplevel_listener = {
    .configure = toplevel_configure,
    .close = toplevel_close,
    .configure_bounds = toplevel_configure_bounds,
    .wm_capabilities = toplevel_wm_capabilities,
};

static void black_release(void *data, struct wl_buffer *buffer) {
  (void)data;
  wl_buffer_destroy(buffer);
}

static const struct wl_buffer_listener black_listener = {
    .release = black_release,
};

/* The video subsurface gets a black buffer of its own: a subsurface shows only once it has content,
 * and waylandsink's subsurfaces go under it. Controls are placed above it, so above the video. */
static void paint_video_surface(Window *window, int32_t scale, int32_t buffer_width, int32_t buffer_height) {
  if (!window->video_surface) return;
  int32_t stride = buffer_width * 4;
  size_t size = (size_t)stride * (size_t)buffer_height;
  int fd = create_shm_fd(size);
  if (fd < 0) return;
  void *data = mmap(NULL, size, PROT_READ | PROT_WRITE, MAP_SHARED, fd, 0);
  if (data == MAP_FAILED) {
    close(fd);
    return;
  }
  memset(data, 0, size);
  struct wl_shm_pool *pool = wl_shm_create_pool(window->shm, fd, (int32_t)size);
  struct wl_buffer *buffer = wl_shm_pool_create_buffer(pool, 0, buffer_width, buffer_height, stride,
                                                       WL_SHM_FORMAT_XRGB8888);
  wl_shm_pool_destroy(pool);
  munmap(data, size);
  close(fd);
  if (!buffer) return;
  wl_buffer_add_listener(buffer, &black_listener, NULL);
  wl_surface_set_buffer_scale(window->video_surface, scale);
  wl_surface_attach(window->video_surface, buffer, 0, 0);
  wl_surface_damage_buffer(window->video_surface, 0, 0, buffer_width, buffer_height);
  wl_surface_commit(window->video_surface);
}

void window_clear_still(Window *window) {
  if (!window || !window->video_surface) return;
  if (window->width <= 0 || window->height <= 0) return;
  int32_t scale = window->scale > 0 ? window->scale : 1;
  paint_video_surface(window, scale, window->width * scale, window->height * scale);
  if (window->display) wl_display_flush(window->display);
}

void window_show_still(Window *window, const uint8_t *bgrx, int width, int height, int stride,
                       gboolean landscape) {
  if (!window || !window->video_surface || !window->shm) return;
  if (!bgrx || width <= 0 || height <= 0 || stride < width * 4) return;
  if (window->width <= 0 || window->height <= 0) return;

  int32_t scale = window->scale > 0 ? window->scale : 1;
  int32_t buffer_width = window->width * scale;
  int32_t buffer_height = window->height * scale;
  int32_t out_stride = buffer_width * 4;
  size_t size = (size_t)out_stride * (size_t)buffer_height;
  if (size == 0) return;

  int fd = create_shm_fd(size);
  if (fd < 0) return;
  void *data = mmap(NULL, size, PROT_READ | PROT_WRITE, MAP_SHARED, fd, 0);
  if (data == MAP_FAILED) {
    fprintf(stderr, "carlos-player: mmap failed: %s\n", strerror(errno));
    close(fd);
    return;
  }

  struct wl_shm_pool *pool = wl_shm_create_pool(window->shm, fd, (int32_t)size);
  struct wl_buffer *buffer = wl_shm_pool_create_buffer(pool, 0, buffer_width, buffer_height,
                                                       out_stride, WL_SHM_FORMAT_XRGB8888);
  wl_shm_pool_destroy(pool);

  cairo_surface_t *dst = cairo_image_surface_create_for_data(
      (unsigned char *)data, CAIRO_FORMAT_RGB24, buffer_width, buffer_height, out_stride);
  cairo_surface_t *src = cairo_image_surface_create_for_data(
      (unsigned char *)bgrx, CAIRO_FORMAT_RGB24, width, height, stride);
  if (cairo_surface_status(dst) == CAIRO_STATUS_SUCCESS &&
      cairo_surface_status(src) == CAIRO_STATUS_SUCCESS) {
    cairo_t *cr = cairo_create(dst);
    if (cairo_status(cr) == CAIRO_STATUS_SUCCESS) {
      cairo_set_source_rgb(cr, 0, 0, 0);
      cairo_paint(cr);

      double sw = width, sh = height;
      double dw = landscape ? sh : sw;
      double dh = landscape ? sw : sh;
      double fit = (double)buffer_width / dw;
      double fit_h = (double)buffer_height / dh;
      if (fit_h < fit) fit = fit_h;
      if (fit <= 0) fit = 1;

      cairo_translate(cr, buffer_width / 2.0, buffer_height / 2.0);
      cairo_scale(cr, fit, fit);
      if (landscape) {
        /* 90 degrees clockwise in screen space, matching waylandsink's rotate-90. */
        cairo_rotate(cr, M_PI / 2);
        cairo_translate(cr, -sw / 2.0, -sh / 2.0);
      } else {
        cairo_translate(cr, -sw / 2.0, -sh / 2.0);
      }

      cairo_pattern_t *pat = cairo_pattern_create_for_surface(src);
      cairo_pattern_set_filter(pat, CAIRO_FILTER_GOOD);
      cairo_set_source(cr, pat);
      cairo_rectangle(cr, 0, 0, sw, sh);
      cairo_fill(cr);
      cairo_pattern_destroy(pat);
    }
    cairo_destroy(cr);
    cairo_surface_flush(dst);
  }
  cairo_surface_destroy(src);
  cairo_surface_destroy(dst);
  munmap(data, size);
  close(fd);

  if (!buffer) return;
  wl_buffer_add_listener(buffer, &black_listener, NULL);
  wl_surface_set_buffer_scale(window->video_surface, scale);
  wl_surface_attach(window->video_surface, buffer, 0, 0);
  wl_surface_damage_buffer(window->video_surface, 0, 0, buffer_width, buffer_height);
  wl_surface_commit(window->video_surface);
  if (window->display) wl_display_flush(window->display);
}

static void paint_toplevel(Window *window) {
  if (!window->shm || !window->surface) return;
  if (window->width <= 0 || window->height <= 0) return;

  int32_t scale = window->scale > 0 ? window->scale : 1;
  int32_t buffer_width = window->width * scale;
  int32_t buffer_height = window->height * scale;
  int32_t stride = buffer_width * 4;
  size_t size = (size_t)stride * (size_t)buffer_height;
  if (size == 0) return;

  int fd = create_shm_fd(size);
  if (fd < 0) return;
  void *data = mmap(NULL, size, PROT_READ | PROT_WRITE, MAP_SHARED, fd, 0);
  if (data == MAP_FAILED) {
    fprintf(stderr, "carlos-player: mmap failed: %s\n", strerror(errno));
    close(fd);
    return;
  }
  memset(data, 0, size);

  struct wl_shm_pool *pool = wl_shm_create_pool(window->shm, fd, (int32_t)size);
  struct wl_buffer *buffer = wl_shm_pool_create_buffer(
      pool, 0, buffer_width, buffer_height, stride, WL_SHM_FORMAT_XRGB8888);
  wl_shm_pool_destroy(pool);
  munmap(data, size);
  close(fd);
  if (!buffer) return;

  struct ShmBuffer *shm_buffer = g_new0(struct ShmBuffer, 1);
  shm_buffer->window = window;
  shm_buffer->buffer = buffer;
  wl_buffer_add_listener(buffer, &buffer_listener, shm_buffer);
  window->current_buffer = shm_buffer;
  window->buffer = buffer;

  paint_video_surface(window, scale, buffer_width, buffer_height);
  wl_surface_set_buffer_scale(window->surface, scale);
  wl_surface_attach(window->surface, buffer, 0, 0);
  wl_surface_damage_buffer(window->surface, 0, 0, buffer_width, buffer_height);
  wl_surface_commit(window->surface);
  wl_display_flush(window->display);
}

static void controls_buffer_release(void *data, struct wl_buffer *buffer) {
  (void)buffer;
  struct ControlsBuffer *cb = data;
  cb->busy = 0;
}

static const struct wl_buffer_listener controls_buffer_listener = {
    .release = controls_buffer_release,
};

static struct ControlsBuffer *controls_buffer_create(Window *window, int32_t width,
                                                     int32_t height, int32_t stride,
                                                     size_t size) {
  int fd = create_shm_fd(size);
  if (fd < 0) return NULL;
  void *data = mmap(NULL, size, PROT_READ | PROT_WRITE, MAP_SHARED, fd, 0);
  if (data == MAP_FAILED) {
    fprintf(stderr, "carlos-player: mmap failed: %s\n", strerror(errno));
    close(fd);
    return NULL;
  }

  struct wl_shm_pool *pool = wl_shm_create_pool(window->shm, fd, (int32_t)size);
  struct wl_buffer *buffer = wl_shm_pool_create_buffer(
      pool, 0, width, height, stride, WL_SHM_FORMAT_ARGB8888);
  wl_shm_pool_destroy(pool);
  close(fd);
  if (!buffer) {
    munmap(data, size);
    return NULL;
  }

  struct ControlsBuffer *cb = g_new0(struct ControlsBuffer, 1);
  cb->window = window;
  cb->buffer = buffer;
  cb->data = data;
  cb->size = size;
  cb->width = width;
  cb->height = height;
  cb->stride = stride;
  wl_buffer_add_listener(buffer, &controls_buffer_listener, cb);
  return cb;
}

static void controls_buffer_destroy(struct ControlsBuffer *cb) {
  if (cb->buffer) wl_buffer_destroy(cb->buffer);
  if (cb->data) munmap(cb->data, cb->size);
  g_free(cb);
}

static void ensure_controls_subsurface(Window *window) {
  if (window->controls_surface) return;
  window->controls_surface = wl_compositor_create_surface(window->compositor);
  window->controls_subsurface = wl_subcompositor_get_subsurface(
      window->subcompositor, window->controls_surface, window->surface);
  wl_subsurface_set_desync(window->controls_subsurface);
  wl_subsurface_set_position(window->controls_subsurface, 0, 0);
  struct wl_region *empty_region = wl_compositor_create_region(window->compositor);
  wl_surface_set_input_region(window->controls_surface, empty_region);
  wl_region_destroy(empty_region);
  wl_subsurface_place_above(window->controls_subsurface, window->video_surface);
  wl_surface_commit(window->surface);
}

void window_controls_show(Window *window, void (*draw)(cairo_t *cr, void *data), void *data) {
  if (!window || !window->shm || !window->compositor || !window->subcompositor) return;
  int32_t scale = window->scale > 0 ? window->scale : 1;
  if (window->width <= 0 || window->height <= 0) return;
  int32_t buffer_width = window->width * scale;
  int32_t buffer_height = window->height * scale;
  int32_t stride = cairo_format_stride_for_width(CAIRO_FORMAT_ARGB32, buffer_width);
  size_t size = (size_t)stride * (size_t)buffer_height;
  if (buffer_width <= 0 || buffer_height <= 0 || size == 0) return;

  ensure_controls_subsurface(window);

  struct ControlsBuffer **link = &window->controls_buffers;
  while (*link) {
    struct ControlsBuffer *b = *link;
    if ((b->width != buffer_width || b->height != buffer_height || b->stride != stride) &&
        !b->busy) {
      *link = b->next;
      controls_buffer_destroy(b);
      continue;
    }
    link = &b->next;
  }

  struct ControlsBuffer *cb = NULL;
  int matched = 0;
  for (struct ControlsBuffer *b = window->controls_buffers; b; b = b->next) {
    if (b->width != buffer_width || b->height != buffer_height || b->stride != stride) continue;
    matched++;
    if (!b->busy && !cb) cb = b;
  }
  if (!cb) {
    if (matched >= 2) return;
    cb = controls_buffer_create(window, buffer_width, buffer_height, stride, size);
    if (!cb) return;
    cb->next = window->controls_buffers;
    window->controls_buffers = cb;
  }

  cairo_surface_t *surface = cairo_image_surface_create_for_data(
      (unsigned char *)cb->data, CAIRO_FORMAT_ARGB32, buffer_width, buffer_height, stride);
  if (cairo_surface_status(surface) != CAIRO_STATUS_SUCCESS) {
    cairo_surface_destroy(surface);
    return;
  }
  cairo_t *cr = cairo_create(surface);
  cairo_set_operator(cr, CAIRO_OPERATOR_CLEAR);
  cairo_paint(cr);
  cairo_set_operator(cr, CAIRO_OPERATOR_OVER);
  cairo_scale(cr, scale, scale);
  draw(cr, data);
  cairo_destroy(cr);
  cairo_surface_flush(surface);
  cairo_surface_destroy(surface);

  cb->busy = 1;
  wl_surface_set_buffer_scale(window->controls_surface, scale);
  wl_surface_attach(window->controls_surface, cb->buffer, 0, 0);
  wl_surface_damage_buffer(window->controls_surface, 0, 0, buffer_width, buffer_height);
  wl_surface_commit(window->controls_surface);
  wl_display_flush(window->display);
}

void window_controls_hide(Window *window) {
  if (!window || !window->controls_surface) return;
  wl_surface_attach(window->controls_surface, NULL, 0, 0);
  wl_surface_commit(window->controls_surface);
  wl_display_flush(window->display);
}

static void xdg_surface_configure(void *data, struct xdg_surface *xdg_surface, uint32_t serial) {
  Window *window = data;
  xdg_surface_ack_configure(xdg_surface, serial);
  paint_toplevel(window);
  window->configured = 1;
  if (window->on_resize)
    window->on_resize(window->on_resize_data, window->width, window->height);
}

static const struct xdg_surface_listener xdg_surface_listener = {
    .configure = xdg_surface_configure,
};

typedef struct {
  GSource source;
  Window *window;
  gpointer tag;
} WaylandSource;

/* GStreamer's waylandsink shares this connection and reads it from a thread of its own, and libwayland
 * makes a reader wait until every thread that prepared a read has read or cancelled. GLib may prepare
 * a source and then skip its check (a higher-priority source was ready), so a read prepared in
 * prepare() and finished in check() could stay open, and waylandsink's thread waited on it until its
 * buffers timed out: no picture. The read is prepared and finished in one step in dispatch(), only
 * when the fd is readable. */
static gboolean wayland_source_prepare(GSource *source, gint *timeout) {
  WaylandSource *wayland_source = (WaylandSource *)source;
  struct wl_display *display = wayland_source->window->display;
  wl_display_dispatch_pending(display);
  wl_display_flush(display);
  if (timeout) *timeout = -1;
  return FALSE;
}

static gboolean wayland_source_check(GSource *source) {
  WaylandSource *wayland_source = (WaylandSource *)source;
  return (g_source_query_unix_fd(source, wayland_source->tag) & (G_IO_IN | G_IO_ERR | G_IO_HUP)) != 0;
}

static gboolean wayland_source_dispatch(GSource *source, GSourceFunc callback, gpointer data) {
  (void)callback;
  (void)data;
  WaylandSource *wayland_source = (WaylandSource *)source;
  struct wl_display *display = wayland_source->window->display;
  GIOCondition revents = g_source_query_unix_fd(source, wayland_source->tag);
  if (revents & (G_IO_ERR | G_IO_HUP)) return G_SOURCE_REMOVE;
  /* The connection is shared with GStreamer's threads (waylandsink's, the GL display's), which
   * read it too. GLib's readiness may be stale by now: another thread can have read the data since
   * our poll. Reading on it waits for that thread's next read, which a paused player never gets
   * (the main thread froze there, one run in about twenty on the Redmi Note 9 Pro). So the fd is
   * asked again once the read is prepared, and the read is cancelled when nothing is there. */
  if (wl_display_prepare_read(display) == 0) {
    struct pollfd pfd = {.fd = wl_display_get_fd(display), .events = POLLIN};
    if (poll(&pfd, 1, 0) > 0 && (pfd.revents & POLLIN)) {
      if (wl_display_read_events(display) < 0) return G_SOURCE_REMOVE;
    } else {
      wl_display_cancel_read(display);
    }
  }
  if (wl_display_dispatch_pending(display) < 0) return G_SOURCE_REMOVE;
  return G_SOURCE_CONTINUE;
}

static gboolean wayland_source_callback(gpointer data) {
  (void)data;
  return G_SOURCE_CONTINUE;
}

static const GSourceFuncs wayland_source_funcs = {
    .prepare = wayland_source_prepare,
    .check = wayland_source_check,
    .dispatch = wayland_source_dispatch,
    .finalize = NULL,
};

Window *window_create(const char *title) {
  Window *window = g_new0(Window, 1);
  window->scale = 1;
  window->width = DEFAULT_WIDTH;
  window->height = DEFAULT_HEIGHT;

  window->display = wl_display_connect(NULL);
  if (!window->display) {
    fprintf(stderr, "carlos-player: cannot connect to the Wayland display\n");
    window_destroy(window);
    return NULL;
  }

  window->registry = wl_display_get_registry(window->display);
  wl_registry_add_listener(window->registry, &registry_listener, window);
  if (wl_display_roundtrip(window->display) < 0) {
    fprintf(stderr, "carlos-player: Wayland roundtrip failed\n");
    window_destroy(window);
    return NULL;
  }

  if (!window->compositor || !window->subcompositor || !window->shm || !window->wm_base) {
    fprintf(stderr, "carlos-player: the compositor lacks wl_compositor, wl_subcompositor, "
                    "wl_shm or xdg_wm_base\n");
    window_destroy(window);
    return NULL;
  }

  window->surface = wl_compositor_create_surface(window->compositor);
  window->xdg_surface = xdg_wm_base_get_xdg_surface(window->wm_base, window->surface);
  xdg_surface_add_listener(window->xdg_surface, &xdg_surface_listener, window);
  window->toplevel = xdg_surface_get_toplevel(window->xdg_surface);
  xdg_toplevel_add_listener(window->toplevel, &toplevel_listener, window);
  xdg_toplevel_set_app_id(window->toplevel, "carlos-player");
  xdg_toplevel_set_title(window->toplevel, title ? title : "carlos-player");
  xdg_toplevel_set_fullscreen(window->toplevel, NULL);
  wl_surface_commit(window->surface);

  window->video_surface = wl_compositor_create_surface(window->compositor);
  window->video_subsurface = wl_subcompositor_get_subsurface(
      window->subcompositor, window->video_surface, window->surface);
  wl_subsurface_set_desync(window->video_subsurface);
  wl_subsurface_set_position(window->video_subsurface, 0, 0);
  struct wl_region *empty_region = wl_compositor_create_region(window->compositor);
  wl_surface_set_input_region(window->video_surface, empty_region);
  wl_region_destroy(empty_region);
  wl_surface_commit(window->video_surface);

  wl_display_flush(window->display);
  while (!window->configured) {
    if (wl_display_dispatch(window->display) < 0) {
      fprintf(stderr, "carlos-player: Wayland display failed before the first configure\n");
      window_destroy(window);
      return NULL;
    }
  }

  WaylandSource *source = (WaylandSource *)g_source_new(
      (GSourceFuncs *)&wayland_source_funcs, sizeof(WaylandSource));
  source->window = window;
  source->tag = g_source_add_unix_fd(&source->source, wl_display_get_fd(window->display),
                                     G_IO_IN | G_IO_ERR | G_IO_HUP);
  g_source_set_callback(&source->source, wayland_source_callback, NULL, NULL);
  window->source = &source->source;
  window->source_tag = source->tag;
  g_source_attach(window->source, NULL);

  return window;
}

/* Scope inhibition to the visible video surface. Compositors without this
 * optional protocol keep their normal idle behaviour. */
void window_inhibit_idle(Window *window, int playing) {
  if (playing && window->idle_manager && !window->idle_inhibitor) {
    window->idle_inhibitor =
        zwp_idle_inhibit_manager_v1_create_inhibitor(window->idle_manager, window->surface);
  } else if (!playing && window->idle_inhibitor) {
    zwp_idle_inhibitor_v1_destroy(window->idle_inhibitor);
    window->idle_inhibitor = NULL;
  }
}

void window_destroy(Window *window) {
  if (!window) return;

  window_inhibit_idle(window, 0);
  if (window->idle_manager) zwp_idle_inhibit_manager_v1_destroy(window->idle_manager);

  if (window->source) {
    g_source_destroy(window->source);
    g_source_unref(window->source);
    window->source = NULL;
  }

  if (window->current_buffer) {
    struct ShmBuffer *shm_buffer = window->current_buffer;
    window->current_buffer = NULL;
    window->buffer = NULL;
    wl_buffer_destroy(shm_buffer->buffer);
    g_free(shm_buffer);
  }

  struct ControlsBuffer *controls_buffer = window->controls_buffers;
  window->controls_buffers = NULL;
  while (controls_buffer) {
    struct ControlsBuffer *next = controls_buffer->next;
    controls_buffer_destroy(controls_buffer);
    controls_buffer = next;
  }

  if (window->controls_subsurface) wl_subsurface_destroy(window->controls_subsurface);
  if (window->controls_surface) wl_surface_destroy(window->controls_surface);
  if (window->video_subsurface) wl_subsurface_destroy(window->video_subsurface);
  if (window->video_surface) wl_surface_destroy(window->video_surface);
  if (window->toplevel) xdg_toplevel_destroy(window->toplevel);
  if (window->xdg_surface) xdg_surface_destroy(window->xdg_surface);
  if (window->surface) wl_surface_destroy(window->surface);

  if (window->touch) wl_proxy_destroy((struct wl_proxy *)window->touch);
  if (window->pointer) wl_proxy_destroy((struct wl_proxy *)window->pointer);
  if (window->seat) wl_proxy_destroy((struct wl_proxy *)window->seat);
  if (window->output) wl_proxy_destroy((struct wl_proxy *)window->output);
  if (window->wm_base) xdg_wm_base_destroy(window->wm_base);
  if (window->shm) wl_shm_destroy(window->shm);
  if (window->subcompositor) wl_subcompositor_destroy(window->subcompositor);
  if (window->compositor) wl_compositor_destroy(window->compositor);
  if (window->registry) wl_proxy_destroy((struct wl_proxy *)window->registry);

  if (window->display) {
    wl_display_flush(window->display);
    wl_display_disconnect(window->display);
  }

  g_free(window);
}
