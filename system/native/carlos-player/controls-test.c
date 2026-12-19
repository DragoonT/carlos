#include "controls.h"

#include <assert.h>
#include <stdio.h>
#include <string.h>

static void render(const char *name, const ControlsView *view) {
  int W = (int)view->width;
  int H = (int)view->height;
  cairo_surface_t *surface =
      cairo_image_surface_create(CAIRO_FORMAT_ARGB32, W * 2, H * 2);
  cairo_t *cr = cairo_create(surface);
  cairo_scale(cr, 2, 2);
  cairo_set_source_rgb(cr, 0.5, 0.5, 0.5);
  cairo_paint(cr);
  controls_draw(cr, view);
  char path[128];
  snprintf(path, sizeof path, "controls-%s.png", name);
  cairo_surface_write_to_png(surface, path);
  cairo_destroy(cr);
  cairo_surface_destroy(surface);
}

int main(void) {
  const double W = 540, H = 1200;
  const char *title = "a-rather-long-movie-file-name-that-will-be-truncated.mkv";

  ControlsView v = {
      .width = W,
      .height = H,
      .title = title,
      .state = CONTROLS_PLAYING,
      .position_s = 42.5,
      .duration_s = 100,
      .scrubbing = false,
      .scrub_s = 0,
      .jump = 0,
      .spinner_phase = 0,
  };
  render("playing", &v);

  v.state = CONTROLS_PAUSED;
  render("paused", &v);

  v.state = CONTROLS_BUFFERING;
  v.spinner_phase = 0.25;
  render("buffering", &v);

  v.state = CONTROLS_ENDED;
  v.position_s = 100;
  render("ended", &v);

  v.state = CONTROLS_FAILED;
  render("failed", &v);

  v.state = CONTROLS_PAUSED;
  v.position_s = 42.5;
  v.scrubbing = true;
  v.scrub_s = 73.4;
  render("scrubbing", &v);

  v.scrubbing = false;
  v.state = CONTROLS_PLAYING;
  v.jump = 10;
  render("jump", &v);

  /* Landscape: 1200 x 540. */
  v.width = 1200;
  v.height = 540;
  v.jump = 0;
  v.state = CONTROLS_PLAYING;
  render("landscape-playing", &v);

  v.state = CONTROLS_PAUSED;
  v.scrubbing = true;
  v.scrub_s = 73.4;
  render("landscape-scrubbing", &v);

  ControlsView hit = {
      .width = W,
      .height = H,
      .title = title,
      .state = CONTROLS_PLAYING,
      .position_s = 10,
      .duration_s = 100,
      .scrubbing = false,
      .scrub_s = 0,
      .jump = 0,
      .spinner_phase = 0,
  };
  assert(controls_hit(&hit, 24, 30) == HIT_BACK);
  assert(controls_hit(&hit, W - 30, 30) == HIT_ROTATE);
  assert(controls_hit(&hit, W / 2, H / 2) == HIT_PLAY);
  assert(controls_hit(&hit, W / 2, H - 56) == HIT_SEEK);
  assert(controls_hit(&hit, W / 2, 300) == HIT_NONE);

  hit.width = 1200;
  hit.height = 540;
  assert(controls_hit(&hit, 24, 30) == HIT_BACK);
  assert(controls_hit(&hit, hit.width - 30, 30) == HIT_ROTATE);
  assert(controls_hit(&hit, hit.width / 2, hit.height / 2) == HIT_PLAY);
  assert(controls_hit(&hit, hit.width / 2, hit.height - 56) == HIT_SEEK);

  hit.width = W;
  hit.height = H;
  hit.state = CONTROLS_ENDED;
  assert(controls_hit(&hit, W / 2, H / 2) == HIT_REPLAY);

  char buf[32];
  controls_format_time(83.9, buf, sizeof buf);
  assert(strcmp(buf, "1:23") == 0);
  controls_format_time(3723, buf, sizeof buf);
  assert(strcmp(buf, "1:02:03") == 0);
  controls_format_time(-5, buf, sizeof buf);
  assert(strcmp(buf, "0:00") == 0);

  printf("ok\n");
  return 0;
}
