/**
 * The social unit's root names. Every record lives under Studio's root; the
 * old `media/_social` folder keeps its place. Media addresses stay
 * `file:///media/...`, translated by `uri.js`.
 */

import { toolConfig } from "../host/index.js";

/** Studio's root folder, the one the admin config names. */
export const mediaRootName = () => {
  const value = toolConfig("studio").root;
  return typeof value === "string" ? value : "";
};

export const MEDIA_ROOT_NAME = "media";
export const SOCIAL_ROOT_NAME = "media/_social";
export const SOCIAL_ROOT = "file:///media/_social/";
