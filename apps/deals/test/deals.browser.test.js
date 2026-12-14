import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import manifest from "../.light/app.js";
import { connectDeals } from "../src/lib/seams.js";
import crm from "../src/controllers/crm.js";

/** @type {Awaited<ReturnType<typeof openPage>> | null} */
let page = null;

/** What the stand-in answered for people.pick and people.save. */
const people = { picked: 0, saved: 0 };

const opened = () => {
  if (page === null) throw new Error("the page is not open");
  return page;
};

/**
 * @param {() => boolean} check
 * @param {number} [timeout]
 * @returns {Promise<void>}
 */
const until = async (check, timeout = 4000) => {
  const end = Date.now() + timeout;
  for (;;) {
    if (check()) return;
    if (Date.now() >= end) throw new Error("timed out waiting");
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
};

before(async () => {
  await connectDeals();
  const carlos = /** @type {{ request: (method: string, args?: unknown[]) => Promise<unknown> } | undefined} */ (
    /** @type {unknown} */ (Reflect.get(/** @type {object} */ (globalThis), "carlos"))
  );
  if (carlos === undefined) throw new Error("the dev stand-in is not on the page");
  const request = carlos.request.bind(carlos);
  carlos.request = (method, args) => {
    if (method === "people.pick") {
      people.picked += 1;
      return Promise.resolve({ people: [{ name: "Ana Souza", emails: ["ana@visitrio.com"], tels: [] }] });
    }
    if (method === "people.save") {
      people.saved += 1;
      return Promise.resolve(null);
    }
    return request(method, args);
  };
});

after(async () => {
  await page?.stop();
});

describe("Deals in a tab", () => {
  it("moves a deal to the next stage on the board", async () => {
    page = await openPage(manifest, { path: "/deals" });
    const card = await opened().find("[data-column=lead] [data-deal=deal_rio] [data-advance]");
    assert.ok(card, "the lead deal offers its next stage");
    card.click();
    await until(() => document.querySelector("[data-column=contacted] [data-deal=deal_rio]") !== null);
    const deal = await crm.getDeal("deal_rio");
    assert.equal(deal?.stage, "contacted");
  });

  it("picks a contact through People's picker", async () => {
    await opened().navigate("/deal/deal_rio");
    const pick = await opened().find("[data-pick-contact]");
    pick.click();
    await until(() => people.picked > 0, 1000);
    await until(() => /** @type {HTMLInputElement | null} */ (document.querySelector("[data-contact-name] input"))?.value === "Ana Souza");
    assert.equal(people.picked, 1, "the picker was asked");
    const deal = await crm.getDeal("deal_rio");
    assert.equal(deal?.contact.name, "Ana Souza");
  });
});
