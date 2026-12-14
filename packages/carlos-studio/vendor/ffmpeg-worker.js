/**
 * Vendor aggregator for ffmpeg.wasm's class worker (see the render README).
 *
 * Dev: served raw at `/vendor/ffmpeg-worker.js`; the worker entry imports the
 * multi-file dist from /node_modules directly.
 * Prod: esbuild bundles the whole graph into a single same-origin file;
 * required because `worker.js` has relative imports (./const.js, ./errors.js)
 * and wrangler never uploads node_modules paths.
 *
 * Used as `classWorkerURL` when constructing FFmpeg (render/aac-transcode.js).
 */

// @ts-ignore: absolute-path import served by dev/build pipeline, no TS resolution
import "/node_modules/@ffmpeg/ffmpeg/dist/esm/worker.js";
