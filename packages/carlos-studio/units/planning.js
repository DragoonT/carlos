/**
 * Planning as a unit of Studio: its pages under `/planning`, the addresses the
 * rest of Studio opens, its controller and its commands.
 */
import { dialogs } from "../host/index.js";
import { open } from "../uri.js";
import { registerCommand } from "../commands.js";
import planning from "./planning/controllers/planning.js";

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
const registerPlanningCommands = () => [
  registerCommand("planning.openIdeas", () => open("planning://ideas"), { title: "Show ideas", icon: "lightbulb", palette: true }),
  registerCommand("planning.newIdea", () => reporting(async () => {
    const saved = await planning.saveIdea(planning.newIdea());
    await open(`planning://idea/${saved.id}`);
    return saved;
  }), { title: "New idea", icon: "plus", palette: true }),
  registerCommand("planning.openHooks", () => open("planning://hooks"), { title: "Open the hook library", icon: "zap" }),
  registerCommand("planning.openStrategy", () => open("planning://strategy"), { title: "Open strategy docs", icon: "compass", palette: true }),
];

export default {
  name: "planning",
  routes: {
    "/planning": { view: "planning-ideas-view" },
    "/planning/idea/:id": { view: "planning-idea-editor" },
    "/planning/hooks": { view: "planning-ideas-view" },
    "/planning/strategy": { view: "planning-strategy-view" },
    "/planning/strategy/:id": { view: "planning-strategy-view" },
  },
  sections: [{ id: "planning", title: "Planning", icon: "lightbulb", path: "/planning", order: 33 }],
  addresses: {
    fixed: [
      { uri: "planning://ideas", path: "/planning" },
      { uri: "planning://hooks", path: "/planning/hooks" },
      { uri: "planning://strategy", path: "/planning/strategy" },
    ],
    parameterized: [
      { scheme: "planning://idea/", route: "/planning/idea/", param: "id" },
      { scheme: "planning://strategy/", route: "/planning/strategy/", param: "id" },
    ],
  },
  controllers: [planning],
  register() {
    return registerPlanningCommands();
  },
};
