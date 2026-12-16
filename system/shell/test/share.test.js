import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { choosePeople, colourForName, firstNameOf, initialOf, shareMessage } from "../src/lib/share.js";

describe("shareMessage", () => {
  it("puts the page's title above its address", () => {
    assert.equal(shareMessage("The trams of Santa Teresa", "https://rio.example/trams"), "The trams of Santa Teresa\nhttps://rio.example/trams");
  });

  it("leaves out the line there is not", () => {
    assert.equal(shareMessage("", "https://rio.example/trams"), "https://rio.example/trams");
    assert.equal(shareMessage("A page", ""), "A page");
    assert.equal(shareMessage("", ""), "");
  });
});

describe("choosePeople", () => {
  const contacts = [
    { name: "Zoe", numbers: [{ number: "1" }], favorite: false },
    { name: "Ana", numbers: [{ number: "2" }], favorite: true },
    { name: "Bruno", numbers: [], favorite: true },
    { name: "Carla", numbers: [{ number: "3" }], favorite: false },
    { name: "Davi", numbers: [{ number: "4" }], favorite: true },
    { name: "Eva", numbers: [{ number: "5" }], favorite: false },
    { name: "Fabio", numbers: [{ number: "6" }], favorite: false },
  ];

  it("takes four, favourites first, then by name, leaving out numbers-less contacts", () => {
    assert.deepEqual(choosePeople(contacts), [
      { name: "Ana", number: "2" },
      { name: "Davi", number: "4" },
      { name: "Carla", number: "3" },
      { name: "Eva", number: "5" },
    ]);
  });

  it("takes the first four by name when there are no favourites", () => {
    const plain = contacts.map((contact) => ({ ...contact, favorite: false }));
    assert.deepEqual(choosePeople(plain).map((person) => person.name), ["Ana", "Carla", "Davi", "Eva"]);
  });
});

describe("colourForName", () => {
  it("is the same for the same name and a hex colour", () => {
    assert.equal(colourForName("Ana"), colourForName("Ana"));
    assert.match(colourForName("Ana"), /^#[0-9a-f]{6}$/);
    assert.match(colourForName("Mãe"), /^#[0-9a-f]{6}$/);
  });
});

describe("a person's initial and first name", () => {
  it("takes the first letter uppercased and the first word", () => {
    assert.equal(initialOf("ana souza"), "A");
    assert.equal(initialOf(""), "?");
    assert.equal(firstNameOf("Ana Souza"), "Ana");
    assert.equal(firstNameOf("Mãe"), "Mãe");
  });
});
