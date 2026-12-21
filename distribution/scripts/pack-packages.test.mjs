import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";
import {
  assertLightDependenciesPublic,
  assertNoLocalSpecs,
  carlosTarballName,
  compareBundlesNormally,
  defaultCarlosBase,
  defaultLightBase,
  duplicateReleasePackages,
  lightTarballName,
  lightVersionFromTags,
  packPackage,
  packedExports,
  packedPackages,
  packedTarballName,
  releaseManifestFor,
  rewriteDependencies,
  rewriteManifest,
  rewriteSpec,
  templateTarballName,
  toJsSpecifiers,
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

describe("packed packages derived from apps and template", () => {
  it("packs every @carlos package an app or the template depends on, transitively", () => {
    const root = mkdtempSync(join(tmpdir(), "carlos-packs-test-"));
    try {
      const write = (path, manifest) => {
        mkdirSync(join(root, path, ".."), { recursive: true });
        writeFileSync(join(root, path), JSON.stringify(manifest));
      };
      write("packages/a/package.json", { name: "@carlos/a", version: "1.0.0", dependencies: { "@carlos/b": "link:../b" } });
      write("packages/b/package.json", { name: "@carlos/b", version: "1.0.0", devDependencies: { "@carlos/c": "link:../c" } });
      write("packages/c/package.json", { name: "@carlos/c", version: "1.0.0" });
      write("packages/d/package.json", { name: "@carlos/d", version: "1.0.0" });
      write("packages/unused/package.json", { name: "@carlos/unused", version: "1.0.0" });
      write("packages/light/package.json", { name: "@lightstart/light", version: "1.0.0" });
      write("apps/app/app.json", { id: "app" });
      write("apps/app/package.json", { name: "app", dependencies: { "@carlos/a": "link:../../packages/a" } });
      write("apps/ignored/package.json", { name: "ignored", dependencies: { "@carlos/unused": "link:../../packages/unused" } });
      write("apps/template/package.json", { name: "template", devDependencies: { "@carlos/d": "link:../../packages/d" } });
      assert.deepEqual(
        packedPackages(root).map((pkg) => pkg.name),
        ["@carlos/a", "@carlos/b", "@carlos/c", "@carlos/d"],
      );
      assert.deepEqual(packedPackages(root).map((pkg) => pkg.short), ["a", "b", "c", "d"]);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("packs build, games, host, instagram, models, studio and ui for this repository", () => {
    assert.deepEqual(
      packedPackages().map((pkg) => pkg.name),
      [
        "@carlos/build",
        "@carlos/games",
        "@carlos/host",
        "@carlos/instagram",
        "@carlos/models",
        "@carlos/studio",
        "@carlos/ui",
      ],
    );
  });

  it("fails naming a missing @carlos package", () => {
    const root = mkdtempSync(join(tmpdir(), "carlos-packs-test-"));
    try {
      mkdirSync(join(root, "apps", "app"), { recursive: true });
      writeFileSync(join(root, "apps", "app", "app.json"), "{}");
      writeFileSync(
        join(root, "apps", "app", "package.json"),
        JSON.stringify({ name: "app", dependencies: { "@carlos/missing": "link:../../packages/missing" } }),
      );
      assert.throws(() => packedPackages(root), /@carlos\/missing/);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});

describe("TypeScript module conversion", () => {
  it("rewrites .ts import, export, dynamic import, require and declare module specifiers", () => {
    const source =
      'import a from "./a.ts";\nexport * from "../b.ts";\n' +
      'const c = await import("./c.ts");\nconst d = require("./d.ts");\n' +
      'declare module "./e.ts" {}\nimport f from "./f.js";\n';
    assert.equal(
      toJsSpecifiers(source),
      'import a from "./a.js";\nexport * from "../b.js";\n' +
        'const c = await import("./c.js");\nconst d = require("./d.js");\n' +
        'declare module "./e.js" {}\nimport f from "./f.js";\n',
    );
  });

  it("leaves declaration specifiers alone", () => {
    const source = '/** @import { Controller } from "../controller-types.d.ts" */\nimport type { A } from "./a.ts";\n';
    assert.equal(
      toJsSpecifiers(source),
      '/** @import { Controller } from "../controller-types.d.ts" */\nimport type { A } from "./a.js";\n',
    );
  });
});

describe("packed exports", () => {
  it("maps .ts entries to types and default and adds ./*.ts for a TypeScript package exporting ./*", () => {
    const exports = {
      ".": { types: "./types.ts" },
      "./album": "./album.ts",
      "./api": { types: "./api.d.ts", default: "./index.js" },
      "./*": "./*",
    };
    assert.deepEqual(packedExports(exports, { typescript: true }), {
      ".": { types: "./types.d.ts", default: "./types.js" },
      "./album": { types: "./album.d.ts", default: "./album.js" },
      "./api": { types: "./api.d.ts", default: "./index.js" },
      "./*": "./*",
      "./*.ts": { types: "./*.d.ts", default: "./*.js" },
    });
    assert.deepEqual(packedExports({ "./*": "./*" }), { "./*": "./*" });
    assert.deepEqual(packedExports({ "./*": "./*" }, { typescript: true }), {
      "./*": "./*",
      "./*.ts": { types: "./*.d.ts", default: "./*.js" },
    });
    assert.deepEqual(packedExports({ ".": "./index.js" }, { typescript: true }), { ".": "./index.js" });
  });
});

describe("packed TypeScript package", () => {
  it("packs @carlos/models with declarations from the original .ts sources", () => {
    const root = mkdtempSync(join(tmpdir(), "carlos-pack-models-test-"));
    try {
      const tarball = packPackage("@carlos/models", {
        version: "0.6.12",
        lightVersion: "0.1.0",
        out: root,
        lightPackages: ["@lightstart/light", "@lightstart/app"],
      });
      const extract = join(root, "unpacked");
      mkdirSync(extract);
      execFileSync("tar", ["-xzf", tarball, "-C", extract]);
      const packed = JSON.parse(readFileSync(join(extract, "package", "package.json"), "utf8"));
      assert.deepEqual(packed.exports, {
        "./*": "./*",
        "./*.ts": { types: "./*.d.ts", default: "./*.js" },
      });
      assert.equal(existsSync(join(extract, "package", "stores.js")), true);
      assert.equal(existsSync(join(extract, "package", "stores.ts")), false);
      const stores = readFileSync(join(extract, "package", "stores.d.ts"), "utf8");
      assert.match(stores, /export declare const stores/);
      assert.match(stores, /StoreConfig/);
      const album = readFileSync(join(extract, "package", "album.d.ts"), "utf8");
      assert.match(album, /export type AlbumRow/);
      const index = readFileSync(join(extract, "package", "index.js"), "utf8");
      assert.match(index, /from "\.\/album\.js"/);
      assert.doesNotMatch(index, /\.ts["']/);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});

describe("duplicate release packages", () => {
  it("finds a package at more than one version or source and ignores repeats of the same one", () => {
    const list = [
      {
        dependencies: {
          "@carlos/ui": { version: "0.6.12", resolved: "http://a/carlos-ui-0.6.12.tgz" },
          "@lightstart/light": {
            version: "0.1.0",
            resolved: "http://a/light-0.1.0.tgz",
            dependencies: {
              "@carlos/ui": { version: "0.6.12", resolved: "http://a/carlos-ui-0.6.12.tgz" },
              "@lightstart/rpc": { version: "0.1.0", resolved: "http://a/rpc-0.1.0.tgz" },
              "@lightstart/app": { version: "0.1.0", resolved: "http://b/app-0.1.0.tgz" },
            },
          },
        },
        devDependencies: {
          "@lightstart/app": { version: "0.1.0", resolved: "http://a/app-0.1.0.tgz" },
        },
      },
    ];
    const duplicates = duplicateReleasePackages(list);
    assert.deepEqual(
      duplicates.map((entry) => entry.name),
      ["@lightstart/app"],
    );
    assert.equal(duplicates[0].versions.length, 2);
  });
});

describe("public Light packages", () => {
  it("passes public @lightstart dependencies and leaves third-party ones alone", () => {
    assert.doesNotThrow(() =>
      assertLightDependenciesPublic(
        {
          dependencies: { "@lightstart/light": "https://x/light.tgz", playwright: "1.65.1" },
          devDependencies: { "@lightstart/cli": "https://x/cli.tgz" },
        },
        ["@lightstart/light", "@lightstart/cli"],
        "@carlos/host",
      ),
    );
  });

  it("fails naming a non-public @lightstart package", () => {
    assert.throws(
      () =>
        assertLightDependenciesPublic(
          { dependencies: { "@lightstart/private-one": "https://x/private.tgz" } },
          ["@lightstart/light"],
          "@carlos/host",
        ),
      (error) => /@carlos\/host/.test(error.message) && /@lightstart\/private-one/.test(error.message),
    );
  });
});

describe("normalized bundle comparison", () => {
  it("matches different esbuild hashes in names and contents, skipping files.json and PNG bytes", () => {
    const root = mkdtempSync(join(tmpdir(), "carlos-compare-test-"));
    try {
      const local = join(root, "local");
      const release = join(root, "release");
      mkdirSync(join(local, "assets"), { recursive: true });
      mkdirSync(join(release, "assets"), { recursive: true });
      writeFileSync(join(local, "assets", "daisy-AAAAAAAA.js"), 'import "./chunk-BBBBBBBB.js";\n');
      writeFileSync(join(local, "assets", "chunk-BBBBBBBB.js"), "export const x = 1;\n");
      writeFileSync(join(local, "files.json"), '{"hash":"AAAA"}');
      writeFileSync(join(local, "preview.png"), "one-png-bytes");
      writeFileSync(join(release, "assets", "daisy-CCCCCCCC.js"), 'import "./chunk-DDDDDDDD.js";\n');
      writeFileSync(join(release, "assets", "chunk-DDDDDDDD.js"), "export const x = 1;\n");
      writeFileSync(join(release, "files.json"), '{"hash":"CCCC"}');
      writeFileSync(join(release, "preview.png"), "otherpngbytes");
      const result = compareBundlesNormally(local, release);
      assert.equal(result.identical, true);
      assert.equal(result.detail, "identical");
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("matches colliding normalized chunk names as multisets of contents", () => {
    const root = mkdtempSync(join(tmpdir(), "carlos-compare-test-"));
    try {
      const local = join(root, "local");
      const release = join(root, "release");
      mkdirSync(local);
      mkdirSync(release);
      writeFileSync(join(local, "chunk-AAAAAAAA.js"), "export const a = 1;\n");
      writeFileSync(join(local, "chunk-BBBBBBBB.js"), "export const b = 2;\n");
      writeFileSync(join(release, "chunk-CCCCCCCC.js"), "export const b = 2;\n");
      writeFileSync(join(release, "chunk-DDDDDDDD.js"), "export const a = 1;\n");
      assert.equal(compareBundlesNormally(local, release).identical, true);
      writeFileSync(join(release, "chunk-EEEEEEEE.js"), "export const c = 3;\n");
      const result = compareBundlesNormally(local, release);
      assert.equal(result.identical, false);
      assert.match(result.detail, /changed:chunk\.js/);
      assert.match(result.excerpt, /2 file\(s\) locally, 3 in release/);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("reports the differing normalized files and a first-difference excerpt", () => {
    const root = mkdtempSync(join(tmpdir(), "carlos-compare-test-"));
    try {
      const local = join(root, "local");
      const release = join(root, "release");
      mkdirSync(local);
      mkdirSync(release);
      writeFileSync(join(local, "app-AAAAAAAA.js"), "const a = 1;\nconst b = 2;\n");
      writeFileSync(join(release, "app-BBBBBBBB.js"), "const a = 1;\nconst b = 3;\n");
      writeFileSync(join(release, "extra-CCCCCCCC.js"), "export {};\n");
      writeFileSync(join(local, "preview.png"), "1234");
      writeFileSync(join(release, "preview.png"), "12345");
      const result = compareBundlesNormally(local, release);
      assert.equal(result.identical, false);
      assert.match(result.detail, /changed:app\.js/);
      assert.match(result.detail, /changed:preview\.png/);
      assert.match(result.detail, /extra:extra\.js/);
      assert.match(result.excerpt, /app\.js line 2/);
      assert.match(result.excerpt, /local:\s+const b = 2;/);
      assert.match(result.excerpt, /release:\s+const b = 3;/);
      const preview = result.sizes.find((entry) => entry.name === "preview.png");
      assert.deepEqual(preview, { name: "preview.png", local: 4, release: 5, percent: 25, flagged: true });
      const app = result.sizes.find((entry) => entry.name === "app.js");
      assert.equal(app.flagged, false);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});

describe("release.json manifest", () => {
  it("lists every packed carlOS package and every public Light package by release URL", () => {
    const manifest = releaseManifestFor({
      version: "0.6.12",
      lightVersion: "0.1.0",
      baseUrl: "http://127.0.0.1:9000/carlos/",
      lightBaseUrl: "http://127.0.0.1:9000/light/",
      lightPackages: ["@lightstart/rpc", "@lightstart/light", "lightstart"],
    });
    assert.equal(manifest.carlos, "0.6.12");
    assert.equal(manifest.light, "0.1.0");
    assert.deepEqual(manifest.packages, {
      "@carlos/build": "http://127.0.0.1:9000/carlos/carlos-build-0.6.12.tgz",
      "@carlos/games": "http://127.0.0.1:9000/carlos/carlos-games-0.6.12.tgz",
      "@carlos/host": "http://127.0.0.1:9000/carlos/carlos-host-0.6.12.tgz",
      "@carlos/instagram": "http://127.0.0.1:9000/carlos/carlos-instagram-0.6.12.tgz",
      "@carlos/models": "http://127.0.0.1:9000/carlos/carlos-models-0.6.12.tgz",
      "@carlos/studio": "http://127.0.0.1:9000/carlos/carlos-studio-0.6.12.tgz",
      "@carlos/ui": "http://127.0.0.1:9000/carlos/carlos-ui-0.6.12.tgz",
      "@lightstart/light": "http://127.0.0.1:9000/light/lightstart-light-0.1.0.tgz",
      "@lightstart/rpc": "http://127.0.0.1:9000/light/lightstart-rpc-0.1.0.tgz",
      lightstart: "http://127.0.0.1:9000/light/lightstart-0.1.0.tgz",
    });
    assert.equal(packedTarballName("lightstart", "0.1.0"), "lightstart-0.1.0.tgz");
  });

  it("fails when two package names collide", () => {
    assert.throws(
      () =>
        releaseManifestFor({
          version: "0.6.12",
          lightVersion: "0.1.0",
          lightPackages: ["@carlos/host"],
        }),
      /@carlos\/host.*twice/,
    );
    assert.throws(
      () =>
        releaseManifestFor({
          version: "0.6.12",
          lightVersion: "0.1.0",
          lightPackages: ["@lightstart/a", "@lightstart/a"],
        }),
      /@lightstart\/a.*twice/,
    );
  });
});
