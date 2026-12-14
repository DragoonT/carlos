import { defineApp } from "@lightstart/app";
import { whenCarlos } from "@carlos/host";
import { installDevCarlos } from "@carlos/host/dev";
import { followSystemTheme } from "@carlos/ui/theme/follow.js";
import { lightThemeOf, themeOf } from "@carlos/ui/theme/theme.js";
import { connectVideo } from "./lib/seams.js";

const dev = typeof window === "undefined"
  ? null
  : installDevCarlos({ id: "video", name: "Video" });

if (dev !== null) Reflect.set(window, "__dev", dev);

if (typeof window !== "undefined") connectVideo();

if (typeof window !== "undefined") {
  const carlos = await whenCarlos();
  if (carlos !== null) followSystemTheme(carlos);
}

export default defineApp({
  name: "video",
  host: "web",
  base: "/",
  scheme: "dark",
  root: "app-root",
  utilities: true,
  theme: lightThemeOf(themeOf("night", { accent: "#4f8cff" })),
});
