import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const definition = JSON.parse(readFileSync(resolve("module.config.json"), "utf8"));
const manifest = {
  contractVersion: definition.contractVersion,
  id: definition.id,
  title: definition.title,
  version: definition.version,
  entry: `./${definition.runtimeEntryFile}`,
  style: definition.runtimeStyleFile ? `./${definition.runtimeStyleFile}` : undefined,
  surfaces: definition.surfaces,
  defaultSurface: definition.defaultSurface,
  shellCompatibility: definition.shellCompatibility,
  providedFeatures: definition.providedFeatures,
  boundary: definition.boundary,
  ...definition.dashboard
};

mkdirSync(resolve("dist/runtime"), { recursive: true });
writeFileSync(resolve("dist/runtime/manifest.json"), JSON.stringify(manifest, null, 2));
console.log("Wrote dist/runtime/manifest.json");
