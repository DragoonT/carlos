import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  DOUBLE_SPACE_MS,
  LETTERS,
  PLAIN_FIELD,
  describeField,
  layerFor,
  padKeyFor,
  shiftFor,
  SYMBOLS,
  isDoubleSpace,
  isSentenceEnd,
  isWordChar,
  digitFor,
  hintFor,
  modifierMask,
  shiftAfterChar,
  shiftAfterSpace,
  shiftAfterTap,
  variantsFor,
  wordBefore,
} from "../src/lib/keyboard.js";

describe("layouts", () => {
  it("has three rows per layout and ten keys in each of the first two", () => {
    assert.equal(LETTERS.length, 3);
    assert.equal(SYMBOLS.length, 3);
    assert.equal(LETTERS[0].length, 10);
    assert.equal(SYMBOLS[0].length, 10);
  });
});

describe("variantsFor", () => {
  it("gives a letter its accents in the shift's case, with the ordinals last", () => {
    assert.deepEqual(variantsFor("letters", "a", "off"), ["á", "à", "â", "ã", "ä", "ª"]);
    assert.deepEqual(variantsFor("letters", "a", "once"), ["Á", "À", "Â", "Ã", "Ä", "ª"]);
    assert.deepEqual(variantsFor("letters", "o", "off"), ["ó", "ò", "ô", "õ", "ö", "º"]);
    assert.deepEqual(variantsFor("letters", "c", "lock"), ["Ç"]);
  });

  it("puts the top row's digit first on a long press, then the accents", () => {
    assert.deepEqual(variantsFor("letters", "e", "off", undefined, "3"), ["3", "é", "è", "ê", "ë"]);
    assert.deepEqual(variantsFor("letters", "w", "off", undefined, "2"), ["2"]);
    assert.deepEqual(variantsFor("letters", "a", "once", undefined, "1"), ["1", "Á", "À", "Â", "Ã", "Ä", "ª"]);
  });

  it("gives symbols their variants and nothing to a letter without any", () => {
    assert.deepEqual(variantsFor("symbols", ".", "off"), ["…"]);
    assert.deepEqual(variantsFor("symbols", "?", "off"), ["¿"]);
    assert.deepEqual(variantsFor("letters", "q", "off"), []);
  });
});

describe("digit hints", () => {
  it("numbers ten top-row letters 1 to 9 then 0, and fewer 1 to N", () => {
    assert.equal(digitFor("qwertyuiop", "q"), "1");
    assert.equal(digitFor("qwertyuiop", "p"), "0");
    assert.equal(digitFor("qwerty", "y"), "6");
    assert.equal(digitFor("qwerty", "a"), "");
  });
});

describe("second options", () => {
  it("gives a letter its digit on the first row and its symbols-page sign on the others", () => {
    assert.equal(hintFor(LETTERS, SYMBOLS, "q"), "1");
    assert.equal(hintFor(LETTERS, SYMBOLS, "p"), "0");
    assert.equal(hintFor(LETTERS, SYMBOLS, "a"), "@");
    assert.equal(hintFor(LETTERS, SYMBOLS, "l"), ")");
    assert.equal(hintFor(LETTERS, SYMBOLS, "z"), "*");
    assert.equal(hintFor(LETTERS, SYMBOLS, "m"), "?");
    assert.equal(hintFor(LETTERS, SYMBOLS, "x"), "\"");
    assert.equal(hintFor(LETTERS, SYMBOLS, "A"), "@");
    assert.equal(hintFor(LETTERS, SYMBOLS, ","), "");
    assert.equal(hintFor(LETTERS, SYMBOLS, "ç"), "");
  });

  it("follows the layout's own rows and answers nothing past the symbols page", () => {
    assert.equal(hintFor(["qwert", "asdfghjklç", "zx"], SYMBOLS, "t"), "5");
    assert.equal(hintFor(["qwert", "asdfghjklç", "zx"], SYMBOLS, "ç"), "/");
    assert.equal(hintFor(["qwert", "asdfghjklç", "zx"], SYMBOLS, "x"), "\"");
    assert.equal(hintFor(LETTERS, ["12", "@", ""], "s"), "");
    assert.equal(hintFor(LETTERS, ["12", "@", ""], "z"), "");
  });
});

describe("modifierMask", () => {
  it("packs Alt, Ctrl, Meta and Shift as Chrome DevTools does", () => {
    assert.equal(modifierMask({}), 0);
    assert.equal(modifierMask({ alt: true }), 1);
    assert.equal(modifierMask({ ctrl: true }), 2);
    assert.equal(modifierMask({ meta: true }), 4);
    assert.equal(modifierMask({ shift: true }), 8);
    assert.equal(modifierMask({ ctrl: true, shift: true, alt: true, meta: true }), 15);
  });
});

describe("words and sentences", () => {
  it("counts letters and apostrophes as word characters", () => {
    assert.equal(isWordChar("a"), true);
    assert.equal(isWordChar("ã"), true);
    assert.equal(isWordChar("'"), true);
    assert.equal(isWordChar("1"), false);
    assert.equal(isWordChar(" "), false);
  });

  it("knows the sentence-ending pairs", () => {
    assert.equal(isSentenceEnd(". "), true);
    assert.equal(isSentenceEnd("! "), true);
    assert.equal(isSentenceEnd("? "), true);
    assert.equal(isSentenceEnd("a "), false);
  });

  it("reads the word before a caret", () => {
    assert.equal(wordBefore("hello world", 11), "world");
    assert.equal(wordBefore("pão de ló", 3), "pão");
    assert.equal(wordBefore("hello ", 6), "");
    assert.equal(wordBefore("it's", 4), "it's");
  });
});

describe("shiftAfterChar", () => {
  it("drops a once shift after one letter", () => {
    assert.equal(shiftAfterChar("letters", "once", "q"), "off");
  });

  it("raises the next letter after a sentence ending", () => {
    assert.equal(shiftAfterChar("letters", "off", ". "), "once");
  });

  it("keeps a lock through letters and sentence endings", () => {
    assert.equal(shiftAfterChar("letters", "lock", "q"), "lock");
    assert.equal(shiftAfterChar("letters", "lock", "! "), "lock");
  });

  it("leaves symbols alone", () => {
    assert.equal(shiftAfterChar("symbols", "once", ". "), "once");
  });
});

describe("shiftAfterSpace", () => {
  it("raises the next letter after a full stop", () => {
    assert.equal(shiftAfterSpace("off", ". "), "once");
    assert.equal(shiftAfterSpace("lock", "? "), "lock");
    assert.equal(shiftAfterSpace("off", "a "), "off");
  });
});

describe("shiftAfterTap", () => {
  it("raises the next letter from off, and turns a lock off", () => {
    assert.equal(shiftAfterTap("off", false), "once");
    assert.equal(shiftAfterTap("lock", false), "off");
    assert.equal(shiftAfterTap("lock", true), "off");
  });

  it("locks the capitals on a second tap however slow, and lowers a sentence's own capital", () => {
    assert.equal(shiftAfterTap("once", true), "lock");
    assert.equal(shiftAfterTap("once", false), "off");
  });
});

describe("isDoubleSpace", () => {
  it("is a second space within the window", () => {
    assert.equal(isDoubleSpace("a ", 1000, 1000 - (DOUBLE_SPACE_MS - 1)), true);
    assert.equal(isDoubleSpace("a ", 1000, 1000 - DOUBLE_SPACE_MS), false);
    assert.equal(isDoubleSpace("ab", 1000, 999), false);
  });
});

describe("a field that takes digits", () => {
  it("opens a PIN (a numeric password) on the number pad, with no key beside 0", () => {
    const pin = describeField({ type: "password", inputmode: "numeric" });
    assert.equal(pin.kind, "password");
    assert.equal(pin.suggest, false);
    assert.equal(layerFor(pin), "pad");
    assert.equal(padKeyFor(pin), "");
  });

  it("keeps a plain password on the letters, a number's decimal point and a phone's plus", () => {
    assert.equal(layerFor(describeField({ type: "password" })), "letters");
    assert.equal(padKeyFor(describeField({ inputmode: "decimal" })), ".");
    assert.equal(padKeyFor(describeField({ type: "tel" })), "+");
    assert.equal(layerFor(describeField({ inputmode: "numeric" })), "pad");
  });
});

describe("describeField", () => {
  it("reads a field's kind from its type and inputmode", () => {
    assert.equal(describeField({ type: "password" }).kind, "password");
    assert.equal(describeField({ type: "number" }).kind, "number");
    assert.equal(describeField({ inputmode: "decimal" }).kind, "number");
    assert.equal(describeField({ type: "tel" }).kind, "tel");
    assert.equal(describeField({ type: "email" }).kind, "email");
    assert.equal(describeField({ inputmode: "url" }).kind, "url");
    assert.equal(describeField({ type: "search" }).kind, "search");
    assert.equal(describeField({}).kind, "text");
  });

  it("labels Enter as the field asks, a search field's Search", () => {
    assert.equal(describeField({ enterkeyhint: "send" }).enter, "send");
    assert.equal(describeField({ enterkeyhint: "GO" }).enter, "go");
    assert.equal(describeField({ type: "search" }).enter, "search");
    assert.equal(describeField({ enterkeyhint: "whatever" }).enter, "enter");
  });

  it("never capitalises or suggests in a password, an address or a number", () => {
    for (const type of ["password", "email", "url", "number", "tel"]) {
      const info = describeField({ type });
      assert.equal(info.capitalize, "none", type);
      assert.equal(info.suggest, false, type);
    }
  });

  it("reads data-keyboard, empty when absent", () => {
    assert.equal(describeField({}).keyboard, "");
    assert.equal(describeField({ keyboard: "terminal" }).keyboard, "terminal");
  });

  it("follows autocapitalize, autocorrect and spellcheck in prose", () => {
    assert.equal(describeField({}).capitalize, "sentences");
    assert.equal(describeField({ autocapitalize: "words" }).capitalize, "words");
    assert.equal(describeField({ autocapitalize: "off" }).capitalize, "none");
    assert.equal(describeField({ autocorrect: "off" }).suggest, false);
    assert.equal(describeField({ spellcheck: "false" }).suggest, false);
    assert.deepEqual(describeField({}), PLAIN_FIELD);
  });

  it("opens a number on the pad and starts the shift as the field capitalises", () => {
    assert.equal(layerFor(describeField({ type: "tel" })), "pad");
    assert.equal(layerFor(describeField({})), "letters");
    assert.equal(shiftFor(describeField({}), true), "once");
    assert.equal(shiftFor(describeField({}), false), "off");
    assert.equal(shiftFor(describeField({ type: "password" }), true), "off");
    assert.equal(shiftFor(describeField({ autocapitalize: "characters" }), false), "lock");
  });

  it("raises after every space where the field capitalises by word, and never where it does not", () => {
    assert.equal(shiftAfterSpace("off", "a ", "words"), "once");
    assert.equal(shiftAfterSpace("off", ". ", "none"), "off");
    assert.equal(shiftAfterChar("letters", "off", "! ", "none"), "off");
  });
});
