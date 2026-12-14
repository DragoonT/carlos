/**
 * Insights as a unit of Studio: results and weekly reviews over the social
 * content, the goals and the growth dashboard, their pages and addresses, the
 * controller and the commands.
 */
import { dialogs } from "../host/index.js";
import { open } from "../uri.js";
import { registerCommand } from "../commands.js";
import insights from "./insights/controllers/insights.js";

/** @param {unknown} error */
const report = (error) => dialogs.message(error instanceof Error ? error.message : String(error), { kind: "error" });

/** @returns {Array<() => boolean>} */
const registerInsightsCommands = () => [
  registerCommand("insights.openResults", () => open("insights://results"), { title: "Open results", icon: "chart-bar", palette: true }),
  registerCommand("insights.openReviews", () => open("insights://reviews"), { title: "Open reviews", icon: "refresh-cw", palette: true }),
  registerCommand("insights.openGoals", () => open("insights://goals"), { title: "Open goals", icon: "target" }),
  registerCommand("insights.openLog", () => open("insights://log"), { title: "Log metrics", icon: "clipboard-list" }),
  registerCommand("insights.startWeeklyReview", () => insights.startWeeklyReview().catch(report), {
    title: "Start weekly review",
    icon: "plus",
    palette: true,
  }),
];

export default {
  name: "insights",
  routes: {
    "/insights": { view: "insights-results-view" },
    "/insights/results": { view: "insights-results-view" },
    "/insights/reviews": { view: "insights-reviews-view" },
    "/insights/goals": { view: "insights-goals-view" },
    "/insights/log": { view: "insights-journal-view" },
  },
  sections: [{ id: "insights", title: "Insights", icon: "chart-line", path: "/insights", order: 34 }],
  addresses: {
    fixed: [
      { uri: "insights://results", path: "/insights/results" },
      { uri: "insights://dashboard", path: "/insights/results" },
      { uri: "insights://reviews", path: "/insights/reviews" },
      { uri: "insights://goals", path: "/insights/goals" },
      { uri: "insights://log", path: "/insights/log" },
    ],
  },
  controllers: [insights],
  register() {
    return registerInsightsCommands();
  },
};
