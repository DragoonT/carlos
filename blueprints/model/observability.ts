import { part } from "@lightstart/blueprint";

export default part({
  nodes: {
    "safe-mode": {
      kind: "component",
      parent: "session",
      name: "Safe mode",
      summary: "The third start within two minutes starts the backend with CARLOS_SAFE=1, and the page uses carlOS's own lock, home and keyboard and says why.",
      source: ["platforms/phone/session.sh", "system/shell/src/controllers/safe-mode.js"],
    },
    "shell-blocking": {
      kind: "component",
      parent: "shell-frames",
      name: "Content blocking",
      summary: "The hosts list and the filter list: network rules in the request interceptor, cosmetic CSS as content scripts and scriptlets installed before a frame's first document.",
      source: ["system/shell/src/attach/frame-blocking.js", "system/shell/src/lib/filters.js", "distribution/apk/carlos/filters.txt"],
    },
  },
  links: [
    { from: "session", to: "safe-mode", label: "counts starts", kind: "writes" },
    { from: "backend-host", to: "journal", label: "log lines", kind: "writes" },
    { from: "shell-models", to: "journal", label: "page log lines", kind: "writes", via: "rpc" },
    { from: "shell-blocking", to: "web-sites", label: "cancels requests and hides elements", kind: "uses" },
  ],
});
