PKGS = wayland-client cairo gstreamer-1.0 gstreamer-app-1.0 gstreamer-video-1.0 gstreamer-wayland-1.0 gstreamer-gl-1.0 gstreamer-gl-wayland-1.0
PKG_CONFIG = pkg-config
WAYLAND_PROTOCOLS_DIR = $(shell $(PKG_CONFIG) --variable=pkgdatadir wayland-protocols)
XDG_SHELL_XML = $(WAYLAND_PROTOCOLS_DIR)/stable/xdg-shell/xdg-shell.xml
IDLE_XML = $(WAYLAND_PROTOCOLS_DIR)/unstable/idle-inhibit/idle-inhibit-unstable-v1.xml
CFLAGS = -std=c11 -O2 -Wall -Wextra -DGST_USE_UNSTABLE_API $(shell $(PKG_CONFIG) --cflags $(PKGS))
LIBS = $(shell $(PKG_CONFIG) --libs $(PKGS)) -lm
CC ?= cc

all: carlos-player

xdg-shell-client-protocol.h: $(XDG_SHELL_XML)
	wayland-scanner client-header $(XDG_SHELL_XML) $@

xdg-shell-protocol.c: $(XDG_SHELL_XML)
	wayland-scanner private-code $(XDG_SHELL_XML) $@

main.o: main.c window.h playback.h controls.h xdg-shell-client-protocol.h
	$(CC) $(CFLAGS) -c -o $@ $<

idle-inhibit-client-protocol.h: $(IDLE_XML)
	wayland-scanner client-header $< $@

idle-inhibit-protocol.c: $(IDLE_XML)
	wayland-scanner private-code $< $@

window.o: window.c window.h xdg-shell-client-protocol.h idle-inhibit-client-protocol.h
	$(CC) $(CFLAGS) -c -o $@ $<

playback.o: playback.c playback.h window.h xdg-shell-client-protocol.h
	$(CC) $(CFLAGS) -c -o $@ $<

controls.o: controls.c controls.h
	$(CC) $(CFLAGS) -c -o $@ $<

xdg-shell-protocol.o: xdg-shell-protocol.c
	$(CC) $(CFLAGS) -c -o $@ $<

carlos-player: main.o window.o playback.o controls.o xdg-shell-protocol.o idle-inhibit-protocol.o
	$(CC) $(CFLAGS) -o $@ $^ $(LIBS)

clean:
	rm -f carlos-player *.o idle-inhibit-client-protocol.h idle-inhibit-protocol.c xdg-shell-client-protocol.h xdg-shell-protocol.c

.PHONY: all clean
