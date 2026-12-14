/**
 * Video's host: the admin's `files`, `history` and `dialogs` over an in-memory
 * backend, with `adminConfig` and `toolConfig` filled in so Studio's own
 * `connectStudio()` wires the core's seams without an admin session or dev
 * file API. A real port swaps the backend for carlOS's `files.*`.
 */

import { adminConfig, configureFiles } from "@lightstart/admin";
import { MemoryFilesBackend } from "./store.js";

export const ROOT = "video";

let backend = null;

/** Configure the backend and the page state Studio's seams read. Answers once. */
export const connectVideo = () => {
  if (backend !== null) return backend.ready;
  backend = new MemoryFilesBackend({ root: ROOT });
  configureFiles(backend);
  adminConfig.value = {
    title: "Video",
    folders: [ROOT],
    tools: { studio: { root: ROOT } },
    serverTools: [],
  };
  return backend.ready;
};
