import { part } from "@lightstart/blueprint";

export default part({
  decisions: {
    "dec-site-app": {
      title: "An installed site is an app, not a tab",
      context: "A site added to carlOS could open as another Browser tab or as its own app.",
      choice: "Give an installed site its own window and partition, with an adapter when it needs a phone layout.",
      consequences: "Uninstalling removes exactly its data, at the cost of signing in once more.",
      affects: ["app-site-kind", "frames", "frame-sites", "shell-windows"],
    },
    "dec-runtime-frame": {
      title: "A runtime app runs in a frame, not as code inside the page",
      context: "An installed app could be drawn by the shell page itself or run in a controlled frame.",
      choice: "Run a runtime app in a controlled frame of its own.",
      consequences: "It gets isolation, its own storage and a clean uninstall, while the page's strict CSP and Light's static generation stay as they are.",
      affects: ["app-light-kind", "frames", "frame-apps", "shell-host-api"],
    },
    "dec-flat-methods": {
      title: "Backend method names are flat and checked",
      context: "Services could space their method names by service or share one flat namespace.",
      choice: "Give services flat method names such as call.musicLibrary(), with the host refusing a name twice and the parity test holding services, contract and demo backend equal.",
      consequences: "A duplicate or missing method is refused before the page can connect.",
      affects: ["backend-host", "backend", "shell-host-api", "svc-music"],
    },
    "dec-catalogue-folder": {
      title: "The catalogue is a folder of app.json files in the repository",
      context: "Apps could live behind a store service or be listed by hand in one file.",
      choice: "Keep one app.json per app in apps/ and publish them as one catalogue.json.",
      consequences: "The backend fetches the catalogue from GitHub's main branch and keeps it for an hour.",
      affects: ["app-catalogue", "catalogue-host", "svc-store"],
    },
    "dec-alpine-only": {
      title: "Alpine only",
      date: "2026-12-02",
      context: "carlOS had both sealed NixOS images and packages on Alpine and postmarketOS.",
      choice: "Build, package and test on Alpine only; the sealed NixOS images were dropped and kept under the tag nixos-final.",
      consequences: "One system to build, package and test, with the sealed system's ideas waiting in the roadmap.",
      affects: ["linux-system", "carlos-root", "package-repo", "session"],
    },
  },
});
