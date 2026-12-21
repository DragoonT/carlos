import { defineApp } from "@lightstart/app";
import { whenCarlos } from "@carlos/host";
import { installDevCarlos } from "@carlos/host/dev";
import { registerAdapter } from "@lightstart/light/controller";
import { clearResume, resumeStorage, setResumeKey } from "@lightstart/light/controller/storage";
import { followSystemTheme } from "@carlos/ui/theme/follow.js";
import { lightThemeOf, themeOf } from "@carlos/ui/theme/theme.js";
import { createDevHost, setDevScenario } from "./lib/dev.js";

const dev = typeof window === "undefined"
  ? null
  : (() => {
      const scenario = new URLSearchParams(window.location.search).get("state") ?? "default";
      setDevScenario(scenario);
      return installDevCarlos({ id: "lightcode", name: "Lightcode" });
    })();

if (dev !== null) {
  Reflect.set(window, "__dev", dev);
  Reflect.set(window, "__lightcodeDev", createDevHost());
}

registerAdapter("resume", resumeStorage);

if (typeof window !== "undefined") {
  const carlos = await whenCarlos();
  if (carlos !== null && dev === null) followSystemTheme(carlos);
  if (carlos !== null)
    try {
      const info = /** @type {{ window?: unknown, resumed?: unknown } | null} */ (await carlos.ready);
      const key = typeof info?.window === "string" ? info.window : "";
      setResumeKey(key);
      if (info?.resumed === false) clearResume(key);
    } catch (error) {
      console.warn("[lightcode] could not set its resume key", error);
    }
}

const startWidth = typeof window !== "undefined" ? window.innerWidth : 1024;

export default defineApp({
  name: "lightcode",
  host: "web",
  base: "/",
  scheme: "dark",
  root: "lightcode-root",
  focusOnNavigate: false,
  theme: lightThemeOf(themeOf(startWidth < 600 ? "cobalt" : "night")),
});
