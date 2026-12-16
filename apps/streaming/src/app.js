import { defineApp } from "@lightstart/app";
import { whenCarlos } from "@carlos/host";
import { installDevCarlos } from "@carlos/host/dev";
import { SELAWIK } from "@carlos/ui/look/face.js";
import { followSystemTheme } from "@carlos/ui/theme/follow.js";
import { lightThemeOf, themeOf } from "@carlos/ui/theme/theme.js";

const dev = typeof window === "undefined" ? null : installDevCarlos({ id: "streaming", name: "Streaming" });

if (dev !== null) Reflect.set(window, "__dev", dev);

if (typeof window !== "undefined") {
  // Selawik is the system's, served on every app's origin under /.carlos/fonts/; the app carries no copy.
  const faces = document.createElement("style");
  faces.textContent = SELAWIK;
  document.head.append(faces);
  const carlos = await whenCarlos();
  if (carlos !== null) followSystemTheme(carlos);
}

export default defineApp({
  name: "streaming",
  host: "web",
  base: "/",
  scheme: "dark",
  root: "streaming-root",
  locale: "en",
  locales: ["en", "pt"],
  theme: lightThemeOf(themeOf("night", { accent: "#6a00ff" })),
});
