/**
 * CRM as a unit of Studio: the deals and the media kit under `/deals`, their
 * addresses, the controller and the commands. Its contacts are People: the
 * picker chooses a deal's contact and saving writes the card into Deals' own
 * source, so the contacts page and its CSV import are not ported here.
 */
import { dialogs } from "../host/index.js";
import { open } from "../uri.js";
import { registerCommand } from "../commands.js";
import crm from "./crm/controllers/crm.js";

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
const registerCrmCommands = () => [
  registerCommand("crm.openDeals", () => open("crm://deals"), { title: "Show deals", icon: "briefcase", palette: true }),
  registerCommand("crm.newDeal", () => reporting(async () => {
    const saved = await crm.saveDeal(crm.newDeal());
    await open(`crm://deal/${saved.id}`);
    return saved;
  }), { title: "New deal", icon: "plus", palette: true }),
  registerCommand("crm.openMediaKit", () => open("crm://mediakit"), { title: "Open the media kit", icon: "file-text", palette: true }),
  registerCommand("crm.printMediaKit", () => {
    open("crm://mediakit");
    // The route draws on the next frame; print the one after it.
    requestAnimationFrame(() => requestAnimationFrame(() => window.print()));
  }, { title: "Export the media kit as PDF", icon: "printer" }),
];

export default {
  name: "crm",
  routes: {
    "/deals": { view: "crm-deals-view" },
    "/deal/:id": { view: "crm-deal-editor" },
    "/media-kit": { view: "crm-mediakit-view" },
  },
  sections: [{ id: "crm", title: "Deals", icon: "briefcase", path: "/deals", order: 32 }],
  addresses: {
    fixed: [
      { uri: "crm://deals", path: "/deals" },
      { uri: "crm://mediakit", path: "/media-kit" },
    ],
    parameterized: [{ scheme: "crm://deal/", route: "/deal/", param: "id" }],
  },
  controllers: [crm],
  register() {
    return registerCrmCommands();
  },
};
