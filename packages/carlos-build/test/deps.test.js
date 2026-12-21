import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import {
  applyReleaseFolder,
  defaultManifestUrl,
  DepsError,
  ensureWorkspaceText,
  findCarlosCheckout,
  findPackageDir,
  localLinkSpec,
  localPackageText,
  PNPM_WORKSPACE_TEMPLATE,
  releasePackageText,
  trackedDependencies,
} from "../lib/deps.js";

const samplePackage = `${JSON.stringify(
  {
    name: "hello",
    private: true,
    dependencies: {
      "@lightstart/light": "link:../../../light/packages/light",
      "@carlos/host": "link:../../packages/carlos-host",
      "some-lib": "^1.0.0",
    },
    devDependencies: {
      "some-dev": "^2.0.0",
      "@lightstart/cli": "link:../../../light/packages/cli",
      "@carlos/build": "link:../../packages/carlos-build",
    },
  },
  null,
  2,
)}\n`;

const release = {
  carlos: "0.6.12",
  light: "0.1.0",
  packages: {
    "@carlos/host": "https://example.test/carlos-host-0.6.12.tgz",
    "@carlos/build": "https://example.test/carlos-build-0.6.12.tgz",
    "@lightstart/light": "https://example.test/lightstart-light-0.1.0.tgz",
    "@lightstart/cli": "https://example.test/lightstart-cli-0.1.0.tgz",
  },
};

test("the default manifest URL uses a version's release or latest", () => {
  assert.equal(
    defaultManifestUrl(undefined),
    "https://github.com/trycarlos/carlos/releases/latest/download/release.json",
  );
  assert.equal(
    defaultManifestUrl("0.6.12"),
    "https://github.com/trycarlos/carlos/releases/download/v0.6.12/release.json",
  );
  assert.equal(defaultManifestUrl("v0.6.12"), defaultManifestUrl("0.6.12"));
});

test("release rewrites only @carlos and @lightstart, keeping order, indentation and the trailing newline", () => {
  const out = releasePackageText(samplePackage, release);
  assert.equal(
    out,
    `${JSON.stringify(
      {
        name: "hello",
        private: true,
        dependencies: {
          "@lightstart/light": "https://example.test/lightstart-light-0.1.0.tgz",
          "@carlos/host": "https://example.test/carlos-host-0.6.12.tgz",
          "some-lib": "^1.0.0",
        },
        devDependencies: {
          "some-dev": "^2.0.0",
          "@lightstart/cli": "https://example.test/lightstart-cli-0.1.0.tgz",
          "@carlos/build": "https://example.test/carlos-build-0.6.12.tgz",
        },
      },
      null,
      2,
    )}\n`,
  );
  assert.deepEqual(
    Object.keys(JSON.parse(out).dependencies),
    ["@lightstart/light", "@carlos/host", "some-lib"],
  );
});

test("release fails naming every dependency the manifest lacks and writes nothing", () => {
  const incomplete = { ...release, packages: { ...release.packages } };
  delete incomplete.packages["@carlos/host"];
  delete incomplete.packages["@lightstart/cli"];
  assert.throws(
    () => releasePackageText(samplePackage, incomplete),
    (error) =>
      error instanceof DepsError &&
      error.message.includes("@carlos/host") &&
      error.message.includes("@lightstart/cli"),
  );

  const dir = mkdtempSync(join(tmpdir(), "deps-test-"));
  try {
    writeFileSync(join(dir, "package.json"), samplePackage);
    assert.throws(() => applyReleaseFolder({ folder: dir, manifest: incomplete }), DepsError);
    assert.equal(readFileSync(join(dir, "package.json"), "utf8"), samplePackage);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

const makeCheckouts = () => {
  const root = mkdtempSync(join(tmpdir(), "deps-checkouts-"));
  const carlos = join(root, "carlos");
  const light = join(root, "light");
  const writePackage = (checkout, folder, name) => {
    const dir = join(checkout, "packages", folder);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "package.json"), JSON.stringify({ name, version: "1.0.0" }));
  };
  writePackage(carlos, "carlos-host", "@carlos/host");
  writePackage(carlos, "carlos-build", "@carlos/build");
  writePackage(light, "light", "@lightstart/light");
  writePackage(light, "cli-different-folder", "@lightstart/cli");
  return { root, carlos, light };
};

test("local finds packages by name and builds link: paths relative to the app", () => {
  const { root, carlos, light } = makeCheckouts();
  try {
    assert.equal(findPackageDir(light, "@lightstart/cli"), join(light, "packages", "cli-different-folder"));
    assert.equal(findPackageDir(carlos, "@carlos/light"), null);
    assert.equal(
      localLinkSpec(join(root, "carlos", "apps", "hello"), join(carlos, "packages", "carlos-host")),
      "link:../../packages/carlos-host",
    );
    const out = localPackageText(`${JSON.stringify(
      {
        name: "hello",
        dependencies: {
          "@carlos/host": "https://example.test/carlos-host-0.6.12.tgz",
          "@lightstart/light": "https://example.test/lightstart-light-0.1.0.tgz",
        },
        devDependencies: {
          "@carlos/build": "https://example.test/carlos-build-0.6.12.tgz",
          "@lightstart/cli": "https://example.test/lightstart-cli-0.1.0.tgz",
        },
      },
      null,
      2,
    )}\n`, {
      appDir: join(root, "carlos", "apps", "hello"),
      carlosDir: carlos,
      lightDir: light,
    });
    assert.deepEqual(JSON.parse(out).dependencies, {
      "@carlos/host": "link:../../packages/carlos-host",
      "@lightstart/light": "link:../../../light/packages/light",
    });
    assert.deepEqual(JSON.parse(out).devDependencies, {
      "@carlos/build": "link:../../packages/carlos-build",
      "@lightstart/cli": "link:../../../light/packages/cli-different-folder",
    });
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("local fails naming a package neither checkout has", () => {
  const { root, carlos, light } = makeCheckouts();
  try {
    const text = `${JSON.stringify({ name: "x", dependencies: { "@lightstart/missing": "1.0.0" } }, null, 2)}\n`;
    assert.throws(
      () => localPackageText(text, { appDir: join(root, "app"), carlosDir: carlos, lightDir: light }),
      (error) => error instanceof DepsError && error.message.includes("@lightstart/missing"),
    );
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("trackedDependencies lists dependencies and devDependencies only", () => {
  assert.deepEqual(
    trackedDependencies(samplePackage).map((entry) => `${entry.field}:${entry.name}`),
    [
      "dependencies:@lightstart/light",
      "dependencies:@carlos/host",
      "devDependencies:@lightstart/cli",
      "devDependencies:@carlos/build",
    ],
  );
});

test("the nearest parent with LIGHT and packages/carlos-host is the carlOS checkout", () => {
  const root = mkdtempSync(join(tmpdir(), "deps-root-"));
  try {
    mkdirSync(join(root, "packages", "carlos-host"), { recursive: true });
    writeFileSync(join(root, "LIGHT"), "abc\n");
    mkdirSync(join(root, "apps", "notes", "src"), { recursive: true });
    assert.equal(findCarlosCheckout(join(root, "apps", "notes", "src")), root);
    assert.equal(findCarlosCheckout(tmpdir()), null);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("pnpm-workspace.yaml is created from the template when missing", () => {
  const result = ensureWorkspaceText(null);
  assert.equal(result.text, PNPM_WORKSPACE_TEMPLATE);
  assert.deepEqual(result.changes, ["created pnpm-workspace.yaml"]);
});

test("pnpm-workspace.yaml keeps existing entries and adds only what is missing", () => {
  const existing = "allowBuilds:\n  onnxruntime-node: true\n  sharp: true\n# keep me\n";
  const result = ensureWorkspaceText(existing);
  assert.equal(
    result.text,
    "allowBuilds:\n  onnxruntime-node: true\n  sharp: true\n  esbuild: true\n# keep me\nblockExoticSubdeps: false\n",
  );
  assert.deepEqual(result.changes, [
    "added blockExoticSubdeps: false to pnpm-workspace.yaml",
    "added allowBuilds.esbuild: true to pnpm-workspace.yaml",
  ]);
  assert.deepEqual(ensureWorkspaceText(result.text).changes, []);
});

test("pnpm-workspace.yaml fails naming a conflicting value", () => {
  assert.throws(
    () => ensureWorkspaceText("blockExoticSubdeps: true\nallowBuilds:\n  esbuild: true\n"),
    (error) => error instanceof DepsError && error.message.includes("blockExoticSubdeps") && error.message.includes("false"),
  );
  assert.throws(
    () => ensureWorkspaceText("blockExoticSubdeps: false\nallowBuilds:\n  esbuild: false\n"),
    (error) => error instanceof DepsError && error.message.includes("allowBuilds.esbuild") && error.message.includes("true"),
  );
});
