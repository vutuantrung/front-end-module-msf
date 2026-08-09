import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const definition = JSON.parse(readFileSync(resolve("module.config.json"), "utf8"));
const runtimeSource = readFileSync(resolve("src/runtime/module.tsx"), "utf8");
const errors = [];

for (const field of ["contractVersion", "id", "title", "version", "defaultSurface", "surfaces"]) {
  if (!definition[field]) errors.push(`module.config.json is missing ${field}`);
}
if (!Array.isArray(definition.surfaces) || definition.surfaces.length === 0) errors.push("At least one surface is required");
const ids = new Set(definition.surfaces?.map((surface) => surface.id));
if (!ids.has(definition.defaultSurface)) errors.push("defaultSurface must exist in surfaces");
if (ids.size !== definition.surfaces?.length) errors.push("Surface IDs must be unique");
if (!runtimeSource.includes("registerRuntimeModule")) errors.push("Runtime module is not registered");
for (const surface of definition.surfaces ?? []) {
  if (!runtimeSource.includes(`${surface.id}:`)) errors.push(`Runtime surface ${surface.id} is not explicitly registered`);
}
for (const event of definition.providedFeatures ?? []) {
  if (!event.startsWith(`${definition.id}.`)) errors.push(`Provided feature ${event} must be namespaced by module id`);
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("Base module structural validation passed.");
