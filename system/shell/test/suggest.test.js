import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createSuggest, plain } from "../src/lib/suggest.js";

/** @param {string} text @returns {(url: string) => Promise<string>} */
const listOf = (text) => (url) => Promise.resolve(url.includes("pt") ? text : "");

const memoryStore = () => {
  /** @type {Map<string, string>} */
  const values = new Map();
  return {
    getItem: (/** @type {string} */ key) => values.get(key) ?? null,
    setItem: (/** @type {string} */ key, /** @type {string} */ value) => {
      values.set(key, value);
    },
  };
};

/** @param {string} text */
const suggestWith = async (text) => {
  const suggest = createSuggest({ storage: memoryStore(), fetchText: listOf(text) });
  await suggest.load();
  return suggest;
};

describe("plain", () => {
  it("lowercases and removes accents", () => {
    assert.equal(plain("Não"), "nao");
    assert.equal(plain("AÇÃO"), "acao");
  });
});

describe("createSuggest", () => {
  it("offers the typed prefix and the whole word", async () => {
    const suggest = await suggestWith("casa\nboi\n");
    assert.deepEqual(suggest.suggest("cas"), ["cas", "casa", ""]);
    assert.deepEqual(suggest.suggest("casa"), ["", "casa", ""]);
  });

  it("finds a word without its accents and puts them back", async () => {
    const suggest = await suggestWith("não\nnada\n");
    assert.deepEqual(suggest.suggest("nao"), ["nao", "não", ""]);
  });

  it("shapes the suggestion like the typed word", async () => {
    const suggest = await suggestWith("não\nnada\n");
    assert.deepEqual(suggest.suggest("NAO"), ["NAO", "NÃO", ""]);
    assert.deepEqual(suggest.suggest("Nao"), ["Nao", "Não", ""]);
  });

  it("keeps an unknown word in the middle so a tap types it", async () => {
    const suggest = await suggestWith("casa\n");
    assert.deepEqual(suggest.suggest("zzy"), ["", "zzy", ""]);
  });

  it("says nothing for an empty prefix", async () => {
    const suggest = await suggestWith("casa\n");
    assert.deepEqual(suggest.suggest(""), ["", "", ""]);
  });

  it("remembers the person's own words across a store", async () => {
    const storage = memoryStore();
    const first = createSuggest({ storage, fetchText: listOf("") });
    await first.load();
    first.learn("olá");
    first.learn("olá");
    const second = createSuggest({ storage, fetchText: listOf("") });
    await second.load();
    assert.deepEqual(second.suggest("ol"), ["ol", "olá", ""]);
  });

  it("learns only words of two letters or more", async () => {
    const suggest = createSuggest({ storage: memoryStore(), fetchText: listOf("") });
    await suggest.load();
    suggest.learn("a");
    suggest.learn("123");
    assert.deepEqual(suggest.suggest("a"), ["", "a", ""]);
  });
});

describe("accented", () => {
  const LIST = ["de", "não", "que", "você", "um", "está", "para"].join("\n") + "\n" + Array.from({ length: 100 }, (_, i) => "filler" + String(i)).join("\n") + "\nesta\n" + Array.from({ length: 1500 }, (_, i) => "more" + String(i)).join("\n") + "\nnao\nvoce\n";

  it("puts the accents back where the accented word is far the commoner", async () => {
    const suggest = await suggestWith(LIST);
    assert.equal(suggest.accented("nao"), "não");
    assert.equal(suggest.accented("voce"), "você");
    assert.equal(suggest.accented("Nao"), "Não", "in the case it was typed");
  });

  it("leaves a word that is common without them, one with accents, an unknown one and the person's own", async () => {
    const suggest = await suggestWith(LIST);
    assert.equal(suggest.accented("esta"), null, "esta and está are both words");
    assert.equal(suggest.accented("não"), null);
    assert.equal(suggest.accented("xyz"), null);
    suggest.learn("nao");
    assert.equal(suggest.accented("nao"), null, "once the person keeps it");
  });
});

describe("correct", () => {
  /** @param {number} count @returns {string} */
  const filler = (count) => Array.from({ length: count }, (_, i) => "w" + String(i).replace(/\d/g, (digit) => "abcdefghij"[Number(digit)])).join("\n");

  it("fixes a substitution", async () => {
    const suggest = await suggestWith("atrasado\n");
    assert.equal(suggest.correct("atrazado"), "atrasado");
  });

  it("puts the accents of the fix back", async () => {
    const suggest = await suggestWith("também\n");
    assert.equal(suggest.correct("tanbém"), "também");
    assert.equal(suggest.correct("tanbem"), "também");
  });

  it("fixes a deletion, an insertion and a transposition", async () => {
    const suggest = await suggestWith("obrigado\n");
    assert.equal(suggest.correct("obrigadoo"), "obrigado");
    assert.equal(suggest.correct("obrgado"), "obrigado");
    assert.equal(suggest.correct("obirgado"), "obrigado");
  });

  it("follows the case of what was typed", async () => {
    const suggest = await suggestWith("atrasado\n");
    assert.equal(suggest.correct("Atrazado"), "Atrasado");
    assert.equal(suggest.correct("ATRAZADO"), "ATRASADO");
  });

  it("answers null for a word in the list, a short word and one with a digit", async () => {
    const suggest = await suggestWith("atrasado\ncasa\n");
    assert.equal(suggest.correct("atrasado"), null);
    assert.equal(suggest.correct("caz"), null);
    assert.equal(suggest.correct("atraz4do"), null);
  });

  it("answers null for one of the person's own", async () => {
    const suggest = await suggestWith("atrasado\n");
    suggest.learn("atrazado");
    assert.equal(suggest.correct("atrazado"), null);
  });

  it("answers null for a word two edits from anything", async () => {
    const suggest = await suggestWith("casa\n");
    assert.equal(suggest.correct("czza"), null);
  });

  it("answers null when the only neighbour is rare", async () => {
    const suggest = await suggestWith(filler(5200) + "\natrasado\n");
    assert.equal(suggest.correct("atrazado"), null);
  });

  it("keeps the first letter, but allows the first two swapped", async () => {
    const casa = await suggestWith("casa\n");
    assert.equal(casa.correct("zasa"), null);
    const obrigado = await suggestWith("obrigado\n");
    assert.equal(obrigado.correct("borigado"), "obrigado");
  });

  it("puts right the accents of a word typed with the wrong ones, and leaves its bare letters to accented", async () => {
    const suggest = await suggestWith("você\nvoce\n");
    assert.equal(suggest.correct("voçe"), "você");
    assert.equal(suggest.correct("Voçe"), "Você");
    assert.equal(suggest.correct("você"), null);
    assert.equal(suggest.correct("voce"), null);
  });

  it("offers the commoner of two neighbours", async () => {
    const suggest = await suggestWith("casa\ncapa\n");
    assert.equal(suggest.correct("caza"), "casa");
  });
});
