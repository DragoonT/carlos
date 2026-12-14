import { defineApp } from "@lightstart/app";
import { whenCarlos } from "@carlos/host";
import { installDevCarlos } from "@carlos/host/dev";
import { followSystemTheme } from "@carlos/ui/theme/follow.js";
import { lightThemeOf, themeOf } from "@carlos/ui/theme/theme.js";
import { connectCoach } from "./lib/seams.js";

const dev = typeof window === "undefined"
  ? null
  : installDevCarlos({ id: "coach", name: "Coach" });

if (dev !== null) Reflect.set(window, "__dev", dev);

if (typeof window !== "undefined") await connectCoach();

if (typeof window !== "undefined") {
  const carlos = await whenCarlos();
  if (carlos !== null) followSystemTheme(carlos);
}

export default defineApp({
  name: "coach",
  host: "web",
  base: "/",
  scheme: "dark",
  root: "app-root",
  locale: "en",
  utilities: true,
  theme: lightThemeOf(themeOf("night", { accent: "#0e7c66" })),
});
