import { defineExtension } from "@lightstart/app";
import { apps } from "../slots.js";

export default defineExtension({
  name: "today",
  fills: [apps.entry({
    id: "today",
    kind: "shell",
    name: "Today",
    description: "What is ready for you to finish.",
    icon: { name: "app-tasks", url: "", file: "", text: "", ink: false },
    color: "#0050ef",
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
    order: 0,
  })],
});
