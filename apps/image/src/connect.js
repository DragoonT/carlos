/**
 * Image's worker connection. light starts a worker app's stores through
 * `connect(spawn)`; Image keeps the worker it spawns so its two local jobs
 * ride the same worker instead of starting another.
 */

/** @type {(() => Worker) | null} */
let spawnWorker = null;
/** @type {Worker | null} */
let worker = null;

/** The worker the page started, spawning it on first use. @returns {Worker} */
export const imageWorker = () => {
  if (worker === null) {
    if (spawnWorker === null) throw new Error("The Image worker has not started.");
    worker = spawnWorker();
  }
  return worker;
};

/**
 * @param {() => Worker} spawn
 * @returns {Worker}
 */
export default (spawn) => {
  spawnWorker = spawn;
  return imageWorker();
};
