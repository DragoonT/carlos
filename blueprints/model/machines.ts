import { part } from "@lightstart/blueprint";

export default part({
  machines: {
    "app-lifecycle": {
      title: "An installed app's lifecycle",
      of: "app-light-kind",
      summary: "From the catalogue to a frame, sleep, update and uninstall; a frame is kept or removed, never frozen.",
      states: [
        { id: "available", label: "In the catalogue", note: "listed in the catalogue, not installed" },
        { id: "installed", label: "Installed", note: "installed row, grants and bundle version in the state folder" },
        { id: "running", label: "Running", note: "open in a controlled frame in its own partition" },
        { id: "sleeping", label: "Sleeping", note: "frame removed, route and synced props kept, still listed in the switcher" },
        { id: "updating", label: "Updating", note: "new bundle fetched and checked while the previous version is kept" },
        { id: "gone", label: "Uninstalled", final: true, note: "row, bundle, adapter and partition removed" },
      ],
      initial: "available",
      transitions: [
        { from: "available", to: "installed", on: "install", action: "verify the signature and files, keep the bundle and write the installed row" },
        { from: "installed", to: "running", on: "open", action: "mount the controlled frame" },
        { from: "running", to: "sleeping", on: "leave the front or memory pressure", action: "remove the frame and keep the route and synced props" },
        { from: "sleeping", to: "running", on: "open again", action: "remount the frame at the kept route" },
        { from: "running", to: "installed", on: "close", action: "remove the frame" },
        { from: "installed", to: "updating", on: "newer version in the catalogue", action: "fetch and check the new bundle" },
        { from: "sleeping", to: "updating", on: "update while sleeping", action: "fetch and check the new bundle" },
        { from: "updating", to: "installed", on: "bundle verified", action: "point current at the new version and keep the previous one" },
        { from: "installed", to: "gone", on: "uninstall", action: "remove the row, bundle, adapter and partition" },
        { from: "sleeping", to: "gone", on: "uninstall", action: "remove the row, bundle, adapter and partition" },
      ],
    },
    "session-start": {
      title: "Session start, safe mode and erase",
      of: "session",
      summary: "A normal session, safe mode after three quick restarts in one boot, or the erase a Reset asked for at the next start.",
      states: [
        { id: "starting", label: "Starting", note: "session.sh records the boot id and uptime and counts this boot's recent starts" },
        { id: "normal", label: "Normal session", note: "the backend starts with the person's paths and the page runs normally" },
        { id: "safe-mode", label: "Safe mode", note: "the backend runs with CARLOS_SAFE=1 and the page uses carlOS's own lock, home and keyboard" },
        { id: "erasing", label: "Applying erase", note: "the erase marker removes carlOS's folders and, if chosen, the person's files" },
      ],
      initial: "starting",
      transitions: [
        { from: "starting", to: "normal", on: "fewer than three starts within two minutes" },
        { from: "starting", to: "safe-mode", guard: "third start within two minutes", on: "crash loop detected", action: "set CARLOS_SAFE=1 for the backend" },
        { from: "normal", to: "starting", on: "restart the session" },
        { from: "safe-mode", to: "starting", on: "restart the session" },
        { from: "starting", to: "erasing", guard: "erase marker present", on: "next start", action: "remove the marker's parts and the state folder but its crash record" },
        { from: "erasing", to: "normal", on: "erase finished", action: "start a fresh session" },
      ],
    },
    "call-states": {
      title: "A call's states",
      of: "svc-calls",
      summary: "The broker owns the one current call; the provider reports each state and the ringtone, audio route and page follow.",
      states: [
        { id: "ringing", label: "Ringing", note: "an incoming call; the ringtone plays through feedbackd" },
        { id: "active", label: "Active", note: "answered, with answeredAt set and the voice stream opened" },
        { id: "held", label: "Held", note: "the provider holds the call" },
        { id: "ended", label: "Ended", final: true, note: "the call finishes and is written to the call log" },
      ],
      initial: "ringing",
      transitions: [
        { from: "ringing", to: "active", on: "answer", action: "route the audio and open the voice stream" },
        { from: "ringing", to: "ended", on: "decline or hang up", action: "stop the ringtone and log a missed call" },
        { from: "active", to: "held", on: "hold", action: "forward hold to the provider" },
        { from: "held", to: "active", on: "resume", action: "forward resume to the provider" },
        { from: "active", to: "ended", on: "hang up", action: "finish the call and write its log row" },
        { from: "held", to: "ended", on: "hang up", action: "finish the call and write its log row" },
      ],
    },
  },
});
