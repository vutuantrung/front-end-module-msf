import type { FrontendModuleManifest, ModuleBoundaryDecision, ModuleSurfaceKind } from "../../../packages/module-contract/src";
export type ModuleDefinition = {
  contractVersion: "1.0"; id: string; title: string; version: string;
  developmentPort: number; runtimeEntryFile: string; runtimeStyleFile?: string;
  defaultSurface: string;
  surfaces: Array<{ id: string; title: string; kind: ModuleSurfaceKind; required?: boolean }>;
  shellCompatibility: NonNullable<FrontendModuleManifest["shellCompatibility"]>;
  providedFeatures: string[]; boundary: ModuleBoundaryDecision;
  dashboard?: Pick<FrontendModuleManifest,"defaultSize"|"minSize"|"maxSize"|"allowPin"|"allowCollapse"|"allowRemove"|"allowResize">;
};
