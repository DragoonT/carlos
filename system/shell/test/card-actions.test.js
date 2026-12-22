import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { HOME_ACTIONS, SUMMARY_MIN, cardActions, cardRequest } from "../src/lib/card-actions.js";

/** @import { Thing } from "@carlos/ai" */

/** @param {string} id @returns {string} */
const word = (id) => id.toUpperCase();

/** @param {string} type @param {string} [text] @returns {Thing} */
const thing = (type, text) => ({ type, declared: false, label: "", ...(text === undefined ? {} : { text }) });

/** @param {readonly Thing[]} chain @returns {string[]} */
const ids = (chain) => cardActions(chain, word).map((action) => action.id);

describe("the card's own actions", () => {
  it("offers a reply on a message and what its conversation takes after it", () => {
    const actions = cardActions([thing("message", "Bring the book"), thing("conversation"), thing("page")], word);
    assert.equal(actions[0].id, "reply");
    assert.equal(actions[0].title, "REPLY");
    assert.ok(actions.every((action) => action.own));
    const summarize = actions.find((action) => action.id === "summarize");
    assert.equal(summarize, undefined, "a short message is not summarized");
  });

  it("offers a summary of a conversation, and of a text only when it is long", () => {
    assert.ok(ids([thing("conversation"), thing("page")]).includes("summarize"));
    assert.ok(!ids([thing("text", "Short."), thing("page")]).includes("summarize"));
    assert.ok(ids([thing("text", "a".repeat(SUMMARY_MIN)), thing("page")]).includes("summarize"));
  });

  it("offers nothing that needs eyes on a picture", () => {
    assert.deepEqual(ids([thing("image")]), []);
  });

  it("offers ways to begin with nothing pointed at", () => {
    assert.deepEqual(ids([]), [...HOME_ACTIONS]);
  });

  it("asks at once what is whole, and begins what needs the person's words", () => {
    assert.deepEqual(cardRequest("explain", word), { how: "ask", words: "EXPLAIN" });
    assert.deepEqual(cardRequest("reply", word), { how: "begin", words: "REPLY" });
    assert.deepEqual(cardRequest("text", word), { how: "begin", words: "TEXT" });
  });
});
