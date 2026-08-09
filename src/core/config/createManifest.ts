import type { FrontendModuleManifest } from "../../../packages/module-contract/src";
import type { ModuleDefinition } from "./moduleDefinition";
export type ExtendedManifest = FrontendModuleManifest & { providedFeatures: string[] };
export function createManifest(d: ModuleDefinition): ExtendedManifest {
  return { contractVersion:d.contractVersion,id:d.id,title:d.title,version:d.version,entry:`./${d.runtimeEntryFile}`,style:d.runtimeStyleFile?`./${d.runtimeStyleFile}`:undefined,surfaces:d.surfaces,defaultSurface:d.defaultSurface,shellCompatibility:d.shellCompatibility,boundary:d.boundary,providedFeatures:d.providedFeatures,...d.dashboard };
}
