/**
 * Delivery as a unit of Studio: on-camera practice, its drills, takes,
 * transcript metrics and feedback, with their pages and addresses. Coach hosts
 * it at its own routes; the addresses name those routes.
 */
import { dialogs } from "../host/index.js";
import { open } from "../uri.js";
import { registerCommand } from "../commands.js";
import { DRILLS } from "./delivery/drills/index.js";
import delivery from "./delivery/controllers/delivery.js";

/** @param {unknown} error */
const report = (error) => dialogs.message(error instanceof Error ? error.message : String(error), { kind: "error" });

/** @param {unknown} args */
const idOf = (args) => String(/** @type {{ id?: unknown }} */ (args)?.id || "");

/** @returns {Array<() => boolean>} */
const registerDeliveryCommands = () => [
  registerCommand("delivery.open", () => open("delivery://home"), { title: "Practice", icon: "mic", palette: true }),
  registerCommand("delivery.random", () => {
    const drill = DRILLS[Math.floor(Math.random() * DRILLS.length)];
    open(`delivery://drill/${drill.id}`);
  }, { title: "Random drill", icon: "shuffle" }),
  registerCommand("delivery.newScript", () => open("delivery://script/new"), { title: "New script", icon: "plus" }),
  registerCommand("delivery.record", () => delivery.currentDrillUri().then((uri) => open(uri)).catch(report), {
    title: "Record a take",
    icon: "audio-lines",
    palette: true,
  }),
  registerCommand("delivery.openDrill", (args) => open(`delivery://drill/${idOf(args)}`), { title: "Open drill", icon: "mic" }),
  registerCommand("delivery.openTake", (args) => open(`delivery://take/${idOf(args)}`), { title: "Open take", icon: "audio-lines" }),
];

export default {
  name: "delivery",
  routes: {
    "/": { view: "delivery-home" },
    "/drill/:id": { view: "delivery-drill" },
    "/take/:id": { view: "delivery-take-review" },
    "/scripts": { view: "delivery-scripts" },
    "/script/new": { view: "delivery-script-editor" },
    "/script/:id": { view: "delivery-script-editor" },
    "/progress": { view: "delivery-progress" },
    "/lab": { view: "delivery-lab" },
  },
  addresses: {
    fixed: [
      { uri: "delivery://home", path: "/" },
      { uri: "delivery://scripts", path: "/scripts" },
      { uri: "delivery://script/new", path: "/script/new" },
      { uri: "delivery://progress", path: "/progress" },
      { uri: "delivery://lab", path: "/lab" },
    ],
    parameterized: [
      { scheme: "delivery://drill/", route: "/drill/", param: "id" },
      { scheme: "delivery://take/", route: "/take/", param: "id" },
      { scheme: "delivery://script/", route: "/script/", param: "id" },
    ],
  },
  controllers: [delivery],
  register() {
    return registerDeliveryCommands();
  },
};
