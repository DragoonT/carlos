import { part } from "@lightstart/blueprint";

const place = (layer: string, ids: string[], side?: "driving" | "driven") =>
  Object.fromEntries(ids.map((id) => [id, side ? { layer, side } : { layer }]));

export default part({
  layers: {
    domain: { title: "Domain", order: 0, summary: "What carlOS keeps and the rules on it: the rows of @carlos/models, shared by the page and the backend." },
    services: { title: "Services", order: 1, summary: "Behaviour: the backend's services and the page's controllers, permission broker and windows." },
    adapters: { title: "Adapters", order: 2, summary: "Where calls come in (the page's views, the host API, the rpc host, the loopback server) and go out (CDP)." },
    platform: { title: "Platform", order: 4, summary: "What carlOS runs on and writes to: the session, Chromium, Linux and its daemons, carlos-root and the state on disk." },
    outside: { title: "Outside", order: 5, summary: "The person, the apps in frames, the hardware and the services carlOS reaches over the network." },
    observability: {
      title: "Trust and observability",
      order: 3,
      crossCutting: true,
      summary: "What carlOS runs for every part, between the application and the OS: who may unlock the device and what stays locked, and what tells someone what carlOS did (the journal, the crash record, safe mode and the report a person saves; nothing is sent off the device).",
    },
  },
  annotate: {
    ...place("domain", ["shell-models"]),
    ...place("services", ["group-media", "group-people", "group-device", "group-health", "group-apps", "group-ai", "group-accounts", "shell-controllers", "shell-permissions", "shell-windows"]),
    ...place("adapters", ["shell-views", "shell-host-api", "shell-frames", "shell-slots", "shell-settings", "shell-store", "shell-browser", "shell-components", "backend-host", "backend-loopback"], "driving"),
    ...place("adapters", ["backend-cdp"], "driven"),
    ...place("services", ["native-services"]),
    ...place("adapters", ["native-interfaces"], "driving"),
    ...place("platform", ["native-container"], "driven"),
    ...place("platform", ["session", "chromium"]),
    ...place("platform", ["linux-system", "carlos-root", "native-helpers", "state-dir", "root-run"], "driven"),
    ...place("observability", ["journal", "safe-mode", "svc-report", "svc-auth", "svc-security", "root-unlock", "sway-lock", "identity-service"]),
    ...place("outside", ["person", "frames", "apps", "web-sites"], "driving"),
    ...place("outside", ["device-hardware", "catalogue-host", "package-repo", "paired-computer", "ai-providers", "devices-repo"], "driven"),
  },
});
