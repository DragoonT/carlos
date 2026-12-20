# Backend

`system/backend/` is TypeScript compiled by scriptc into one static binary that runs as the person. It serves the shell page as an Isolated Web App on a loopback server, starts Chromium through `chromium-launch` and drives it over the DevTools protocol, and answers the page over one rpc channel carried by Light's desktop bridge.

Every module in `system/backend/src/` exports a service with `defineService`: the methods the page may call, each with the kinds of its arguments, and the events it may push. `ServiceHost` registers them on the app, checks arguments before a module runs, refuses a duplicate method name and drops undeclared events. A parity test holds the services, the contract and the demo backend to the same methods and events.

The backend runs on the Alpine or postmarketOS system with OpenRC. It reaches system tools such as NetworkManager, ModemManager, BlueZ, logind, sway, GStreamer and PipeWire, and it writes the person's state under `~/.local/share/carlos` and the journal under `~/.local/state/carlos`. What needs root goes through fixed-verb request files that `carlos-root` watches under `/run/carlos-root/requests`.
