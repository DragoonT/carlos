#ifndef CARLOS_PLAYER_PLAYBACK_H
#define CARLOS_PLAYER_PLAYBACK_H

#include <glib.h>

struct Window;

typedef struct Playback Playback;

Playback *playback_create(struct Window *window, const char *path);
gboolean playback_play(Playback *playback);
gboolean playback_pause(Playback *playback);
gboolean playback_seek_ms(Playback *playback, gint64 ms);
void playback_resize(Playback *playback, int width, int height);
void playback_tick(Playback *playback);
void playback_set_loop(Playback *playback, GMainLoop *loop, int *exit_code);
void playback_destroy(Playback *playback);
void playback_emit_error(const char *message);

#endif
