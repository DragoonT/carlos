import { part } from "@lightstart/blueprint";

export default part({
  tours: {
    "five-minutes": {
      title: "carlOS in five minutes",
      summary: "From the whole picture down through the session, the page and the backend to one service and one flow.",
      steps: [
        {
          title: "The whole picture",
          text: "carlOS is a Linux distribution for phones and computers whose interface is a web page. The person uses that page; it talks to a backend that drives the device and reaches the catalogue, the package repository and an optional paired computer.",
          focus: "carlos",
          highlight: ["person", "catalogue-host", "package-repo", "paired-computer", "web-sites", "device-hardware"],
        },
        {
          title: "One session",
          text: "greetd starts the session, which runs sway on the seat and then the backend with the person's paths. The backend starts Chromium through chromium-launch and the session keeps the start count for safe mode.",
          focus: "session",
          highlight: ["backend", "chromium", "linux-system", "native-helpers"],
        },
        {
          title: "The page",
          text: "The shell page is one Light app served as an Isolated Web App at the loopback origin. It holds the lock, Start, windows, Settings, Store and Browser, built from controllers, models and views.",
          focus: "shell",
          highlight: ["shell-controllers", "shell-models", "shell-views", "shell-host-api", "shell-permissions"],
        },
        {
          title: "Where web content runs",
          text: "Installed Light apps, sites, PWAs, Browser tabs and the chosen components each run in a controlled frame with their own origin and partition. A capability request goes through the page's host API and the permission broker, never straight to the backend.",
          focus: "frames",
          highlight: ["frame-apps", "frame-sites", "components", "shell-host-api"],
          flow: "frame-api-call",
        },
        {
          title: "The backend",
          text: "The backend is one static binary running as the person. ServiceHost registers its services and checks arguments, the loopback server serves the page and bundles, and the CDP bridge drives Chromium.",
          focus: "backend",
          highlight: ["backend-host", "backend-cdp", "backend-loopback", "group-media", "group-device"],
        },
        {
          title: "Inside the backend",
          text: "Services are grouped by area such as media, people, device, apps, AI and accounts. The media library is an example: it hashes every image, video and sound in place and keeps its metadata and transcripts in the state folder.",
          focus: "group-media",
          highlight: ["svc-library", "svc-photos", "svc-music", "svc-transcode"],
        },
        {
          title: "The system and root",
          text: "Linux underneath provides NetworkManager, ModemManager, BlueZ, PipeWire and the rest, mostly through their command-line tools. Root work goes through carlos-root and a few fixed request verbs under /run/carlos-root.",
          focus: "linux-system",
          highlight: ["linux-sway", "linux-networkmanager", "linux-modemmanager", "carlos-root", "root-run"],
        },
        {
          title: "State and updates",
          text: "carlOS keeps its state under the person's home in ~/.local/share/carlos, with a capped journal and crash record in ~/.local/state/carlos. Packages come from packages.trycarlos.dev through carlos-root, and apps come from the signed catalogue.",
          focus: "state-dir",
          highlight: ["journal", "svc-store", "svc-export"],
        },
        {
          title: "A flow, start to finish",
          text: "Installing an app starts in the Store's page and goes through the store service to the catalogue host. The service verifies the catalogue and every file of the bundle, then writes the installed row and keeps the version in the state folder.",
          focus: "shell-store",
          highlight: ["svc-store", "catalogue-host", "state-dir"],
          flow: "install-app",
        },
        {
          title: "Where it is heading",
          text: "Apps never leave Chromium's sandbox. Light draws them, WebAssembly does their heavy work, and what only the OS can do comes from native services behind system interfaces, with the identity service owning who may do what. The DNS filter is the first native service to use it.",
          focus: "native-services",
          highlight: ["native-interfaces", "identity-service", "svc-dns-filter", "app-wasm"],
        },
      ],
    },
  },
});
