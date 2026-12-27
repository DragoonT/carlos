import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import manifest from "../.light/app.js";
import lock from "../src/controllers/lock.js";

/** @param {string} name */
const emit = (name) => {
  const dev = /** @type {{ emit?: (name: string, value: unknown) => void } | undefined} */ (Reflect.get(globalThis, "__dev"));
  dev?.emit?.(name, null);
};

/** @param {() => boolean} done */
const until = async (done) => {
  const end = Date.now() + 3000;
  while (!done()) {
    if (Date.now() >= end) throw new Error("the face did not get there in time");
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
};

const seen = () => {
  const face = document.querySelector(".mu-face");
  const clock = document.querySelector(".mu-clock");
  const handle = document.querySelector(".mu-handle");
  const boot = document.querySelector(".mu-boot");
  if (face === null || clock === null || handle === null || boot === null) throw new Error("no face");
  return {
    face: getComputedStyle(face).opacity === "1" && getComputedStyle(clock).opacity === "1" && getComputedStyle(handle).visibility === "visible",
    splash: getComputedStyle(boot).display !== "none",
    moving: document.getAnimations().length > 0,
  };
};

const whole = { face: true, splash: false, moving: false };

describe("the lock as the screen comes on", () => {
  /** @type {Awaited<ReturnType<typeof openPage>>} */
  let page;

  before(async () => {
    const styles = document.createElement("link");
    styles.rel = "stylesheet";
    styles.href = "/src/styles.css";
    await new Promise((resolve, reject) => {
      styles.addEventListener("load", () => resolve(null));
      styles.addEventListener("error", () => reject(new Error("no stylesheet")));
      document.head.append(styles);
    });
    page = await openPage(manifest, { path: "/" });
    await page.find(".mu-clock");
    await until(() => lock._carlos !== null);
  });

  after(async () => {
    await page.stop();
  });

  it("is there whole, with nothing moving, unless its animation is on", async () => {
    assert.deepEqual(seen(), whole, "from the first frame");
    emit("lock.sleep");
    await until(() => lock.asleep.value);
    await page.settle();
    assert.deepEqual(seen(), whole, "the screen off");
    emit("lock.wake");
    await until(() => !lock.asleep.value);
    await page.settle();
    assert.deepEqual(seen(), whole, "the screen on again");
  });

  it("enters from the splash's picture with its animation on, waiting for the screen", async () => {
    lock.animates.value = true;
    emit("lock.sleep");
    await until(() => lock.phase.value === "entering");
    await page.settle();
    assert.equal(seen().splash, true, "ready before anyone sees it");
    await new Promise((resolve) => setTimeout(resolve, 300));
    assert.equal(lock.phase.value, "entering", "and it stays so while the screen is off");
    emit("lock.wake");
    await until(() => lock.phase.value === "face");
    await until(() => seen().moving);
    await until(() => !seen().moving && !seen().splash);
    assert.deepEqual(seen(), whole, "and ends as the same face");
  });
});
