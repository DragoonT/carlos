import { defineApp } from "@lightstart/app";
import { whenCarlos } from "@carlos/host";
import { installDevCarlos } from "@carlos/host/dev";
import { followSystemTheme } from "@carlos/ui/theme/follow.js";
import { lightThemeOf, themeOf } from "@carlos/ui/theme/theme.js";

const dev = typeof window === "undefined" ? null : installDevCarlos({ id: "streaming", name: "Streaming" });

if (dev !== null) Reflect.set(window, "__dev", dev);

if (typeof window !== "undefined") {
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
  theme: lightThemeOf(themeOf("night", { accent: "#b23a48" })),
});
