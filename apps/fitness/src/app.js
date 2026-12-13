import { defineApp } from "@lightstart/app";
import { installDevCarlos } from "@carlos/host/dev";
import { followSystem } from "./lib/system.js";
import { lightThemeOf, themeOf } from "@carlos/ui/theme/theme.js";

let runStart = 0;
let runPaused = false;
let runIndex = 0;
let runLastAt = 0;

const runSamples = () => {
  if (runStart === 0 || runPaused) return [];
  const now = Date.now();
  if (now - runLastAt < 900) return [];
  runLastAt = now;
  runIndex += 1;
  return [{ at: now, lat: -22.9279 - runIndex * 0.000026, lon: -43.1735 + runIndex * 0.000008, alt: 4, accuracy: 4, speed: 3, heading: 165 }];
};

const dev = typeof window === "undefined"
  ? null
  : installDevCarlos({
    id: "fitness",
    name: "Fitness",
    answers: {
      "app.info": () => ({ id: "fitness", name: "Fitness", version: "dev", api: 5, served: 5, capabilities: ["live", "tile", "vibrate", "notifications", "workout", "activity:read", "fitness:read", "fitness:write", "location"] }),
      "activity.today": () => ({ available: true, steps: 6240, activeMinutes: 32, byHour: [0, 0, 0, 0, 0, 0, 0, 1240, 820, 260, 120, 180, 340, 260, 3020, 0, 0, 0, 0, 0, 0, 0, 0, 0] }),
      "live.set": () => true,
      "workout.start": () => {
        runStart = Date.now();
        runPaused = false;
        runIndex = 0;
        runLastAt = 0;
        return { id: "dev-workout-1" };
      },
      "workout.pause": () => {
        runPaused = true;
        return true;
      },
      "workout.resume": () => {
        runPaused = false;
        return true;
      },
      "workout.end": () => {
        runStart = 0;
        runPaused = false;
        return true;
      },
      "workout.samples": () => runSamples(),
      "workout.state": () => null,
      "workout.update": () => true,
      "workout.lap": () => true,
      "workout.announce": () => true,
    },
  });

if (dev !== null) Reflect.set(window, "__dev", dev);

if (typeof window !== "undefined") await followSystem();

export default defineApp({
  name: "fitness",
  host: "web",
  base: "/",
  scheme: "dark",
  root: "fitness-root",
  locale: "en",
  focusOnNavigate: false,
  theme: lightThemeOf(themeOf("night")),
});
