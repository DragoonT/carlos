import { defineBlueprint, lightModels } from "@lightstart/blueprint";

export default defineBlueprint({
  sources: [lightModels("packages/carlos-models", { under: "shell-models" })],
  title: "carlOS",
  summary: "A web-first phone OS on Linux: a session, a backend, Chromium, the shell page and its apps.",
});
