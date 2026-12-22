import { defineApp } from "@lightstart/app";
import { installDevCarlos } from "@carlos/host/dev";
import { lightThemeOf, themeOf } from "@carlos/ui/theme/theme.js";

const dev = typeof window === "undefined" ? null : installDevCarlos({
  id: "chats",
  name: "Chats",
  answers: {
    "app.info": () => ({ id: "chats", name: "Chats", version: "dev", capabilities: ["notifications"] }),
    notify: () => null,
  },
});

if (dev !== null) Reflect.set(window, "__dev", dev);

export default defineApp({
  name: "chats",
  host: "web",
  base: "/",
  scheme: "dark",
  focusOnNavigate: false,
  root: "chats-root",
  theme: lightThemeOf(themeOf("night", { accent: "#25a35a" })),
});
