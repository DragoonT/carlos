import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  assertNoLocalSpecs,
  carlosTarballName,
  defaultCarlosBase,
  defaultLightBase,
  lightTarballName,
  lightVersionFromTags,
  rewriteDependencies,
  rewriteManifest,
  rewriteSpec,
  templateTarballName,
} from "./pack-packages.mjs";

const options = { version: "0.6.12", lightVersion: "0.1.0" };

describe("release URLs", () => {
  it("defaults to the GitHub releases and builds tarball names", () => {
    assert.equal(defaultCarlosBase("0.6.12"), "https://github.com/trycarlos/carlos/releases/download/v0.6.12");
    assert.equal(
      defaultLightBase("0.1.0"),
      "https://github.com/alantriesagain/lightstart/releases/download/v0.1.0",
    );
    assert.equal(carlosTarballName("host", "0.6.12"), "carlos-host-0.6.12.tgz");
    assert.equal(lightTarballName("rpc", "0.1.0"), "lightstart-rpc-0.1.0.tgz");
    assert.equal(templateTarballName("0.6.12"), "carlos-app-template-0.6.12.tar.gz");
  });

  it("rewrites @carlos/* and @lightstart/*, with custom bases and trailing slashes trimmed", () => {
    const custom = {
      version: "0.6.12",
      lightVersion: "0.1.0",
      baseUrl: "http://127.0.0.1:9000/carlos/",
      lightBaseUrl: "http://127.0.0.1:9000/light/",
    };
    assert.equal(
      rewriteSpec("@carlos/host", "link:../carlos-host", custom),
      "http://127.0.0.1:9000/carlos/carlos-host-0.6.12.tgz",
    );
    assert.equal(
      rewriteSpec("@carlos/ui", "link:../carlos-ui", custom),
      "http://127.0.0.1:9000/carlos/carlos-ui-0.6.12.tgz",
    );
    assert.equal(
      rewriteSpec("@lightstart/rpc", "link:../../../light/packages/rpc", custom),
      "http://127.0.0.1:9000/light/lightstart-rpc-0.1.0.tgz",
    );
    assert.equal(rewriteSpec("playwright", "1.65.1", custom), "1.65.1");
  });

  it("uses the defaults when no base is given", () => {
    assert.equal(
      rewriteSpec("@carlos/build", "link:../../packages/carlos-build", options),
      "https://github.com/trycarlos/carlos/releases/download/v0.6.12/carlos-build-0.6.12.tgz",
    );
    assert.equal(
      rewriteSpec("@lightstart/light", "link:../../../light/packages/light", options),
      "https://github.com/alantriesagain/lightstart/releases/download/v0.1.0/lightstart-light-0.1.0.tgz",
    );
  });
});

describe("Light release tag on the pinned commit", () => {
  const commit = "09dc1f89a7c565fa337f4f566a0eacea558d9782";

  it("takes the version from the one vX.Y.Z tag", () => {
    assert.equal(lightVersionFromTags(["v0.1.0"], commit), "0.1.0");
    assert.equal(lightVersionFromTags(["v1.2.3", "other"], commit), "1.2.3");
  });

  it("fails when the commit has no release tag, naming the commit and pin-light", () => {
    assert.throws(
      () => lightVersionFromTags([], commit),
      (error) =>
        error.message.includes(commit) &&
        error.message.includes("no release tag v*") &&
        error.message.includes("scripts/pin-light"),
    );
    assert.throws(() => lightVersionFromTags(["release", "vfoo"], commit), /no release tag v\*/);
  });

  it("fails naming every tag when the commit has more than one release tag", () => {
    assert.throws(
      () => lightVersionFromTags(["v0.2.0", "v0.1.0"], commit),
      (error) => error.message.includes("v0.1.0") && error.message.includes("v0.2.0"),
    );
  });
});

describe("rewritten manifests", () => {
  it("sets the package's version, drops scripts and devDependencies, and keeps private", () => {
    const manifest = {
      name: "@carlos/host",
      version: "3.0.0",
      private: true,
      scripts: { test: "node --test test/*.test.js" },
      dependencies: {
        "@carlos/ui": "link:../carlos-ui",
        "@lightstart/app": "link:../../../light/packages/app",
        playwright: "1.65.1",
      },
      devDependencies: { typescript: "^6.0.3", "@lightstart/test": "workspace:*" },
      exports: { ".": "./index.js" },
    };
    const out = rewriteManifest(manifest, options, { label: "@carlos/host" });
    assert.equal(out.version, "0.6.12");
    assert.equal(out.private, true);
    assert.equal(out.scripts, undefined);
    assert.equal(out.devDependencies, undefined);
    assert.deepEqual(out.dependencies, {
      "@carlos/ui": "https://github.com/trycarlos/carlos/releases/download/v0.6.12/carlos-ui-0.6.12.tgz",
      "@lightstart/app": "https://github.com/alantriesagain/lightstart/releases/download/v0.1.0/lightstart-app-0.1.0.tgz",
      playwright: "1.65.1",
    });
    assert.deepEqual(out.exports, { ".": "./index.js" });
    assert.equal(manifest.version, "3.0.0");
  });

  it("keeps the template's name and devDependencies, rewriting both dependency blocks", () => {
    const manifest = {
      name: "hello",
      private: true,
      scripts: { build: "light build" },
      dependencies: {
        "@lightstart/light": "link:../../../light/packages/light",
        "@carlos/host": "link:../../packages/carlos-host",
      },
      devDependencies: {
        playwright: "^1.58.2",
        "@lightstart/cli": "link:../../../light/packages/cli",
        "@carlos/build": "link:../../packages/carlos-build",
      },
      light: { packages: ["@carlos/build"] },
    };
    const out = rewriteManifest(manifest, options, { template: true, label: "apps/template" });
    assert.equal(out.name, "hello");
    assert.equal(out.version, undefined);
    assert.deepEqual(out.scripts, { build: "light build" });
    assert.deepEqual(out.dependencies, {
      "@lightstart/light": "https://github.com/alantriesagain/lightstart/releases/download/v0.1.0/lightstart-light-0.1.0.tgz",
      "@carlos/host": "https://github.com/trycarlos/carlos/releases/download/v0.6.12/carlos-host-0.6.12.tgz",
    });
    assert.deepEqual(out.devDependencies, {
      playwright: "^1.58.2",
      "@lightstart/cli": "https://github.com/alantriesagain/lightstart/releases/download/v0.1.0/lightstart-cli-0.1.0.tgz",
      "@carlos/build": "https://github.com/trycarlos/carlos/releases/download/v0.6.12/carlos-build-0.6.12.tgz",
    });
  });
});

describe("local specifiers refused", () => {
  it("passes a manifest of release URLs and registry versions", () => {
    assert.doesNotThrow(() =>
      assertNoLocalSpecs(
        {
          dependencies: {
            "@carlos/host": "https://github.com/trycarlos/carlos/releases/download/v0.6.12/carlos-host-0.6.12.tgz",
            playwright: "1.65.1",
          },
        },
        "ok",
      ),
    );
  });

  for (const spec of ["link:../foo", "workspace:*", "file:../foo.tgz"]) {
    it(`refuses ${spec}, naming the package and dependency`, () => {
      assert.throws(
        () => assertNoLocalSpecs({ dependencies: { "@carlos/x": spec } }, "@carlos/host"),
        (error) => /@carlos\/host/.test(error.message) && /@carlos\/x/.test(error.message) && error.message.includes(spec),
      );
    });
  }

  it("refuses a third-party dependency left as link: by rewriting", () => {
    assert.throws(
      () => rewriteManifest({ name: "x", dependencies: { other: "link:../other" } }, options),
      /other still has link:\.\.\/other/,
    );
  });
});
