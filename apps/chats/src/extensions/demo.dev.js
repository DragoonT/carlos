/**
 * @file The app on its own in a tab, on invented people: a dev-only extension, so `light serve` and
 * the tests have it and a release build does not. Opened in carlOS the app follows WhatsApp instead.
 */
import { defineExtension } from "@lightstart/app";
import sync from "../controllers/sync.js";
import { demoEngine } from "../lib/demo-engine.js";

export default defineExtension({
  name: "demo",
  connected() {
    if (typeof window !== "undefined" && Reflect.get(window, "__dev") !== undefined) void sync.connect(demoEngine());
  },
});
