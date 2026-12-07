import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const require = createRequire(import.meta.url);
const pluginPath = require.resolve("unplugin-parcel-macros");
const manifest = JSON.parse(readFileSync(join(dirname(pluginPath), "package.json"), "utf8"));

// Workaround for unplugin-parcel-macros 0.2.0:
// generated CSS is content-addressed and shared by Next.js webpack compilations.
// Re-transforming a file must not delete an asset another compilation still needs.
// Retain assets for the lifetime of the build process instead.
const original = [
  "      // Remove old assets.",
  "      let currentAssets = assetsByFile.get(filePath);",
  "      if (currentAssets) {",
  "        for (let asset of currentAssets) {",
  "          assets.delete(asset);",
  "        }",
  "      }",
  "      currentAssets = [];",
].join("\n");

const replacement = [
  "      // uiux: retain shared content-addressed macro assets during compilation.",
  "      let currentAssets = [];",
].join("\n");

if (manifest.name !== "unplugin-parcel-macros" || manifest.version !== "0.2.0") {
  throw new Error("Review the Spectrum macro workaround before changing the plugin version.");
}

const source = readFileSync(pluginPath, "utf8");
if (source.includes(replacement)) {
  console.log("[prepare-build] Spectrum macro workaround already applied.");
} else if (source.includes(original)) {
  writeFileSync(pluginPath, source.replace(original, replacement), "utf8");
  console.log("[prepare-build] Spectrum macro asset retention workaround applied.");
} else {
  throw new Error("Unexpected macro plugin source. Review the workaround before building.");
}

rmSync(join(root, ".next"), { recursive: true, force: true });
console.log("[prepare-build] Cleaned generated Next.js output.");
