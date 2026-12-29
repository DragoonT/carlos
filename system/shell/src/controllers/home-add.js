/**
 * @file The Add sheet's controller: open state, the search text, the rows the sheet shows and
 * adding one item to the home. A view that arranges the home can put its own placement in
 * `placer`; the tile still goes at the end of the last page by default.
 */
import { Controller } from "@lightstart/light/controller/class";
import { computed, signal } from "@lightstart/light/signals";
import { t } from "@lightstart/i18n";
import { backend } from "../lib/backend/index.js";
import { addRows } from "../lib/home-add.js";
import home from "./home.js";
import navigation, { LAYER } from "./navigation.js";

/** @import { AddRows } from "../lib/home-add.js" */

class HomeAdd extends Controller {
  open = signal(false);
  query = signal("");
  error = signal("");
  /** @type {((change: { do: "add", id: string }) => Promise<unknown>) | null} */
  placer = null;
  /** The live tiles and apps the sheet shows for the current query. @type {import("@lightstart/light/signals").Computed<AddRows>} */
  rows = computed(() =>
    addRows({
      entries: home.entries.value,
      holds: (id) => home.holds(id),
      unitOf: (id) => home.unitOf(id),
      query: this.query.value,
    }),
  );

  constructor() {
    super("home-add");
  }

  connected() {
    this.$own(
      navigation.layer({
        priority: LAYER.sheet,
        back: () => {
          if (!this.open.value) return false;
          this.close();
          return true;
        },
        home: () => {
          if (this.open.value) this.close();
        },
      }),
    );
    return null;
  }

  show() {
    this.query.value = "";
    this.error.value = "";
    this.open.value = true;
  }

  close() {
    this.open.value = false;
    this.error.value = "";
  }

  /** @param {string} text */
  setQuery(text) {
    this.query.value = text;
    this.error.value = "";
  }

  /** @param {string} id */
  async add(id) {
    this.error.value = "";
    try {
      if (typeof this.placer === "function") await this.placer({ do: "add", id });
      else await home.change({ do: "add", id });
    } catch (error) {
      const message = error instanceof Error && error.message.length > 0 ? error.message : String(error);
      void backend().log("warn", "home-add: " + message);
      this.error.value = t("home.arrange.failed");
    }
  }
}

export default new HomeAdd();
