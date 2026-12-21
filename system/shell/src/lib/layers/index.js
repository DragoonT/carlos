/**
 * @file The registry of every layer carlOS puts into a frame: each names what it replaces, wraps
 * and listens to, which frame kinds get it, and how its source is built. The backend's main-world
 * entries have no source here yet and say `deliveredBy: "backend"`.
 */
import { shortcuts } from "./shortcuts.js";
import { links } from "./links.js";
import { fields } from "./fields.js";
import { access, accessRelay } from "./access.js";
import { pull } from "./pull.js";
import { noMenu } from "./no-menu.js";
import { cosmetics } from "./cosmetics.js";
import { adapter } from "./adapter.js";
import { hostRelay } from "./host-relay.js";
import { hostClient } from "./host-client.js";
import { webBluetooth } from "./web-bluetooth.js";
import { notifications } from "./notifications.js";
import { scriptlets } from "./scriptlets.js";

/**
 * @typedef {{
 *   token?: string,
 *   fieldToken?: string,
 *   origin?: string,
 *   urlPatterns?: string[],
 *   uses?: string[],
 *   filters?: import("../filters.js").Filters,
 *   entry?: string,
 *   adapter?: import("../../../../backend/contract.ts").AdapterCode | null,
 *   main?: string,
 *   noMenu?: boolean,
 * }} LayerContext
 */

/**
 * @typedef {{
 *   name?: string,
 *   world?: "main" | "isolated" | "css",
 *   code?: string,
 *   urlPatterns?: string[],
 *   runAt?: string,
 *   allFrames?: boolean,
 *   matchAboutBlank?: boolean,
 * }} LayerPart
 */

/**
 * @typedef {{
 *   name: string,
 *   world: "main" | "isolated" | "css",
 *   runAt: string,
 *   allFrames?: boolean,
 *   matchAboutBlank?: boolean,
 *   kinds: string[],
 *   replaces: string[],
 *   wraps: string[],
 *   listens: string[],
 *   answers: string,
 *   deliveredBy?: "backend",
 *   bundle?: string,
 *   uses?: string,
 *   descriptorName?: string,
 *   urlPatterns?: (context: LayerContext) => string[],
 *   source?: (context: LayerContext) => string,
 *   parts?: (context: LayerContext) => LayerPart[],
 * }} Layer
 */

/** @type {Readonly<Record<string, Layer>>} */
export const LAYERS = Object.freeze({
  shortcuts,
  links,
  fields,
  "access-relay": accessRelay,
  pull,
  "no-menu": noMenu,
  cosmetics,
  adapter,
  "host-relay": hostRelay,
  "host-client": hostClient,
  "web-bluetooth": webBluetooth,
  notifications,
  access,
  scriptlets,
});

/** Every layer in registry order. @type {readonly Layer[]} */
export const LAYER_LIST = Object.freeze(Object.values(LAYERS));

export { shortcuts, links, fields, access, accessRelay, pull, noMenu, cosmetics, adapter, hostRelay, hostClient, webBluetooth, notifications, scriptlets };
