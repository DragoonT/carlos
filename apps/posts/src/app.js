import { defineApp } from "@lightstart/app";
import { whenCarlos } from "@carlos/host";
import { installDevCarlos } from "@carlos/host/dev";
import { followSystemTheme } from "@carlos/ui/theme/follow.js";
import { lightThemeOf, themeOf } from "@carlos/ui/theme/theme.js";
import { connectPosts } from "./lib/seams.js";

const dev = typeof window === "undefined"
  ? null
  : installDevCarlos({ id: "posts", name: "Posts" });

if (dev !== null) Reflect.set(window, "__dev", dev);

if (typeof window !== "undefined") await connectPosts();

if (typeof window !== "undefined") {
  const carlos = await whenCarlos();
  if (carlos !== null) followSystemTheme(carlos);
}

export default defineApp({
  name: "posts",
  host: "web",
  base: "/",
  scheme: "dark",
  root: "app-root",
  locale: "en",
  utilities: true,
  theme: lightThemeOf(themeOf("night")),
});
