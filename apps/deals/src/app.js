import { defineApp } from "@lightstart/app";
import { whenCarlos } from "@carlos/host";
import { installDevCarlos } from "@carlos/host/dev";
import { followSystemTheme } from "@carlos/ui/theme/follow.js";
import { lightThemeOf, themeOf } from "@carlos/ui/theme/theme.js";
import { connectDeals } from "./lib/seams.js";

const dev = typeof window === "undefined"
  ? null
  : installDevCarlos({ id: "deals", name: "Deals" });

if (dev !== null) Reflect.set(window, "__dev", dev);

if (typeof window !== "undefined") await connectDeals();

if (typeof window !== "undefined") {
  const carlos = await whenCarlos();
  if (carlos !== null) followSystemTheme(carlos);
}

export default defineApp({
  name: "deals",
  host: "web",
  base: "/",
  scheme: "dark",
  root: "app-root",
  locale: "en",
  utilities: true,
  theme: lightThemeOf(themeOf("night", { accent: "#b07d2b" })),
});
