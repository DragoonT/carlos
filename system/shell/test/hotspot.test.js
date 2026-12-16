import assert from "node:assert/strict";
import test from "node:test";
import { HOTSPOT_WORDS, hotspotNameError, hotspotPasswordError, makeUpPassword, wifiQrValue } from "../src/lib/hotspot.js";

test("the hotspot words list has at least 200 common words", () => {
  assert.ok(HOTSPOT_WORDS.length >= 200);
  assert.equal(new Set(HOTSPOT_WORDS).size, HOTSPOT_WORDS.length);
  assert.ok(HOTSPOT_WORDS.every((word) => /^[a-z]+$/.test(word)));
});

test("a made-up password is three words and two digits joined by hyphens", () => {
  const values = new Uint32Array(4);
  let at = 0;
  const password = makeUpPassword((array) => {
    array[0] = values[at++ % values.length] ?? 0;
  });
  const parts = password.split("-");
  assert.equal(parts.length, 4);
  assert.ok(parts.slice(0, 3).every((part) => HOTSPOT_WORDS.includes(part)));
  assert.match(parts[3] ?? "", /^\d{2}$/);
  assert.equal(hotspotPasswordError(password), "");
});

test("a password is 8 to 63 printable ASCII characters", () => {
  assert.notEqual(hotspotPasswordError("12345"), "");
  assert.notEqual(hotspotPasswordError("1234567"), "");
  assert.equal(hotspotPasswordError("12345678"), "");
  assert.equal(hotspotPasswordError("a".repeat(63)), "");
  assert.notEqual(hotspotPasswordError("a".repeat(64)), "");
  assert.notEqual(hotspotPasswordError("1234\n678"), "");
  assert.equal(hotspotPasswordError("hello world 42"), "");
});

test("a name is 1 to 32 bytes and not blank", () => {
  assert.notEqual(hotspotNameError(""), "");
  assert.notEqual(hotspotNameError("   "), "");
  assert.equal(hotspotNameError("Alan's carlOS"), "");
  assert.equal(hotspotNameError("é".repeat(16)), "");
  assert.notEqual(hotspotNameError("é".repeat(17)), "");
});

test("the Wi-Fi code escapes the punctuation a reader treats specially", () => {
  assert.equal(wifiQrValue("Alan's carlOS", "lisbon-orange-42"), "WIFI:T:WPA;S:Alan's carlOS;P:lisbon-orange-42;;");
  assert.equal(wifiQrValue("A;B", "x\\y,z"), "WIFI:T:WPA;S:A\\;B;P:x\\\\y\\,z;;");
  assert.equal(wifiQrValue("A:B", "q\"r"), "WIFI:T:WPA;S:A\\:B;P:q\\\"r;;");
});
