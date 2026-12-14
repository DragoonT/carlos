/**
 * Social as a unit of Studio: its commands, the settings section it adds, and
 * the header scope picker. Studio's extension owner wires these in after the
 * package starts.
 */

import { dialogs } from "../host/index.js";
import { open } from "../uri.js";
import { registerCommand } from "../commands.js";
import social from "./controllers/social.js";

/** @param {string} what */
const unavailable = (what) => dialogs.message(`${what} is unavailable in Studio.`, { kind: "warning" });

/**
 * Register social's commands in Studio's registry; answers the removers.
 * @returns {Array<() => boolean>}
 */
export const registerSocialCommands = () => {
  /** @param {unknown} args */
  const idOf = (args) => String(/** @type {{ id?: unknown }} */ (args)?.id || "");
  return [
    registerCommand("social.newAccount", () => open("social://account/new"), { title: "Add account", icon: "plus", palette: true }),
    registerCommand("social.newExperiment", async () => {
      const experiment = await social.saveExperiment(social.newExperiment({}));
      open(`social://experiment/${experiment.id}`);
      return experiment;
    }, { title: "New experiment", icon: "flask-conical", palette: true }),
    registerCommand("social.openPosts", () => open("social://posts"), { title: "Show posts", icon: "send", palette: true }),
    registerCommand("social.openPost", (args) => open(`social://post/${idOf(args)}`), { title: "Open post", icon: "send" }),
    registerCommand("social.openAccount", (args) => open(`social://account/${idOf(args)}`), { title: "Open account", icon: "at-sign" }),
    registerCommand("social.connectInstagram", () => unavailable("Instagram"), { title: "Connect Instagram", icon: "instagram" }),
    registerCommand("social.publishPost", () => unavailable("Publishing"), { title: "Publish post to Instagram", icon: "send" }),
    registerCommand("social.schedulePost", async (args) => {
      const post = await social.schedulePost(idOf(args));
      dialogs.message("The post is scheduled.", { kind: "info" });
      return post;
    }, { title: "Schedule post", icon: "calendar-clock" }),
    registerCommand("social.openComments", () => open("social://comments"), { title: "Show comments", icon: "message-circle", palette: true }),
    registerCommand("social.refreshComments", () => unavailable("Instagram comments"), { title: "Refresh comments", icon: "refresh-cw" }),
    registerCommand("social.syncInstagram", () => unavailable("Instagram sync"), { title: "Sync Instagram posts", icon: "instagram" }),
    registerCommand("social.pullInsights", () => unavailable("Instagram insights"), { title: "Pull insights", icon: "chart-bar" }),
  ];
};

/** The settings section social adds to Studio's settings page. */
export const socialSettingsSections = [
  { id: "social", title: "Social", icon: "send", order: 50, component: "social-settings-view" },
];

/** The header item Studio's shell draws social's account scope picker in. */
export const socialHeaderItems = [{ id: "social-scope", tag: "social-scope-picker" }];
