import { defineApp } from "@lightstart/app";
import { whenCarlos } from "@carlos/host";
import { installDevCarlos } from "@carlos/host/dev";
import { followSystemTheme } from "@carlos/ui/theme/follow.js";
import { lightThemeOf, themeOf } from "@carlos/ui/theme/theme.js";
import { demoPhotos } from "./demo.js";

const dev = typeof window === "undefined"
  ? null
  : installDevCarlos({
    id: "carousel",
    name: "Carousel",
    answers: {
      "media.pick": () => ({
        items: demoPhotos.map((photo) => ({
          hash: photo.library,
          kind: "image",
          mime: "image/jpeg",
          name: photo.name,
          title: photo.name.replace(/\.[a-z0-9]+$/i, ""),
          url: photo.url,
        })),
      }),
    },
  });

if (dev !== null) Reflect.set(window, "__dev", dev);

if (typeof window !== "undefined") {
  const carlos = await whenCarlos();
  if (carlos !== null) followSystemTheme(carlos);
}

export default defineApp({
  name: "carousel",
  host: "web",
  base: "/",
  scheme: "dark",
  root: "carousel-root",
  locale: "en",
  theme: lightThemeOf(themeOf("night", { accent: "#5b4ee8" })),
});
