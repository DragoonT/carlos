import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { isOffline } from "../src/lib/offline.ts";
import { publicDomainLine } from "../src/lib/films.ts";

describe("offline state", () => {
  it("shows only when the catalogue is the stored copy and the browser is offline", () => {
    assert.equal(isOffline({ storedCopy: true, online: false }), true);
    assert.equal(isOffline({ storedCopy: false, online: false }), false);
    assert.equal(isOffline({ storedCopy: true, online: true }), false);
    assert.equal(isOffline({ storedCopy: true, online: null }), false);
    assert.equal(isOffline({ storedCopy: true, online: undefined }), false);
  });

  it("says public domain plainly, leaves unknown silent, and warns when it may not be", () => {
    const words = { publicDomain: "Public domain", mayCopyright: "May still be under copyright" };
    assert.equal(publicDomainLine(true, words), "Public domain");
    assert.equal(publicDomainLine(null, words), "");
    assert.equal(publicDomainLine(false, words), "May still be under copyright");
  });
});
