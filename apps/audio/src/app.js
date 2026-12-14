import { defineApp } from "@lightstart/app";
import { whenCarlos } from "@carlos/host";
import { installDevCarlos } from "@carlos/host/dev";
import { followSystemTheme } from "@carlos/ui/theme/follow.js";
import { lightThemeOf, themeOf } from "@carlos/ui/theme/theme.js";
import { demoSeed } from "./demo.js";

/** @type {{ emit: (name: string, value: unknown) => void, close: () => void } | null} */
let dev = null;
if (typeof window !== "undefined") {
  const demo = await demoSeed();
  dev = installDevCarlos({
    id: "audio",
    name: "Audio",
    answers: {
      "media.pick": () => ({ items: [demo.item] }),
    },
  });
}

if (dev !== null) Reflect.set(window, "__dev", dev);

if (typeof window !== "undefined") {
  const carlos = await whenCarlos();
  if (carlos !== null) followSystemTheme(carlos);
}

export default defineApp({
  name: "audio",
  host: "web",
  base: "/",
  scheme: "dark",
  root: "audio-root",
  locale: "en",
  theme: lightThemeOf(themeOf("night", { accent: "#a0522d" })),
});
