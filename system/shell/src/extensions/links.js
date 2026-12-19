import { defineExtension } from "@lightstart/app";
import { apps } from "../slots.js";

export default defineExtension({
  name: "links",
  fills: [apps.entry({
    id: "links",
    kind: "shell",
    name: "Links",
    description: "Links saved on your paired computer.",
    icon: { name: "app-links", url: "", file: "", text: "", ink: false },
    color: "#00aba9",
    categories: ["Productivity"],
    layouts: ["phone", "desktop"],
    entry: "",
    window: { width: 1400, height: 940, bare: false },
    adapter: null,
    uses: [],
    version: "",
    lock: null,
    home: null,
    source: "shell",
    tested: [],
    order: 13,
  })],
});
