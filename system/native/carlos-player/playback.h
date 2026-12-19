#ifndef CARLOS_PLAYER_PLAYBACK_H
#define CARLOS_PLAYER_PLAYBACK_H

#include <glib.h>

struct Window;

typedef struct Playback Playback;

typedef enum {
  PLAYBACK_PLAYING,
  PLAYBACK_PAUSED,
  PLAYBACK_BUFFERING,
  PLAYBACK_ENDED,
  PLAYBACK_FAILED
} PlaybackState;

typedef void (*PlaybackVideoSizeFunc)(void *data);

Playback *playback_create(struct Window *window, const char *path);
gboolean playback_play(Playback *playback);
gboolean playback_pause(Playback *playback);
gboolean playback_seek_ms(Playback *playback, gint64 ms);
PlaybackState playback_state(Playback *playback);
double playback_position_s(Playback *playback);
double playback_duration_s(Playback *playback);
int playback_video_size(Playback *playback, int *width, int *height);
void playback_set_on_video_size(Playback *playback, PlaybackVideoSizeFunc callback, void *data);
void playback_set_rotation(Playback *playback, gboolean landscape);
void playback_resize(Playback *playback, int width, int height);
void playback_tick(Playback *playback);
void playback_set_loop(Playback *playback, GMainLoop *loop, int *exit_code);
void playback_destroy(Playback *playback);
void playback_emit_error(const char *message);

#endif
