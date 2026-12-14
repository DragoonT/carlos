/**
 * Series as a unit of Studio: its pages under `/series`, the addresses the
 * rest of Studio opens, its controller and its commands.
 */
import { dialogs } from "../host/index.js";
import { open } from "../uri.js";
import { registerCommand } from "../commands.js";
import series from "./series/controllers/series.js";

/** @param {unknown} args */
const idOf = (args) => String(/** @type {{ id?: unknown }} */ (args)?.id || "");

/**
 * @param {() => Promise<unknown>} body
 * @returns {Promise<unknown>}
 */
const reporting = async (body) => {
  try {
    return await body();
  } catch (error) {
    dialogs.message(error instanceof Error ? error.message : String(error), { kind: "error" });
    return null;
  }
};

/** @returns {Array<() => boolean>} */
const registerSeriesCommands = () => [
  registerCommand("series.new", () => open("series://new"), { title: "New series", icon: "plus" }),
  registerCommand("series.list", () => open("series://list"), { title: "Show series", icon: "repeat" }),
  registerCommand("series.open", (/** @type {unknown} */ args) => open(`series://${idOf(args)}`), { title: "Open series", icon: "repeat" }),
  registerCommand("series.edit", (/** @type {unknown} */ args) => open(`series://edit/${idOf(args)}`), { title: "Edit series", icon: "pencil" }),
  registerCommand("series.runNow", (/** @type {unknown} */ args) => reporting(async () => {
    const input = /** @type {{ id: string, at?: string }} */ (args);
    const result = await series.runNow(input.id, { at: input.at });
    if (result.ok) dialogs.message("The edition is rendered and its post is ready.", { kind: "info" });
    else dialogs.message(result.missing || result.error || "The edition was not made.", { kind: result.missing ? "warning" : "error" });
    return result;
  }), { title: "Run series now", icon: "play" }),
  registerCommand("series.approve", (/** @type {unknown} */ args) => reporting(() => {
    const input = /** @type {{ id: string, at: string }} */ (args);
    return series.approveEdition(input.id, input.at);
  }), { title: "Approve edition", icon: "check" }),
];

export default {
  name: "series",
  routes: {
    "/series": { view: "series-list-view" },
    "/series/new": { view: "series-editor" },
    "/series/edit/:id": { view: "series-editor" },
    "/series/:id": { view: "series-list-view" },
  },
  sections: [{ id: "series", title: "Series", icon: "repeat", path: "/series", order: 30 }],
  addresses: {
    fixed: [
      { uri: "series://list", path: "/series" },
      { uri: "series://new", path: "/series/new" },
    ],
    parameterized: [
      { scheme: "series://edit/", route: "/series/edit/", param: "id" },
      { scheme: "series://", route: "/series/", param: "id" },
    ],
  },
  controllers: [series],
  register() {
    return registerSeriesCommands();
  },
};
