export const FRONTEND_MODULE_CONTRACT_VERSION = "1.0" as const;

export type ThemeMode = "day" | "night";

export type ModuleSurfaceKind = "app" | "page" | "widget" | "embedded" | "utility";

export type ModuleNavigationType = "POP" | "PUSH" | "REPLACE";

export type ModuleLocation = {
  pathname: string;
  search: string;
  hash: string;
  state?: unknown;
  key?: string;
};

export type ModuleNavigationOptions = {
  replace?: boolean;
  state?: unknown;
};

export type ModuleRoutingApi = {
  /** Base path owned by the shell for this module, for example /user-management. */
  basePath: string;

  /** Current shell location. Modules must treat it as read-only. */
  location: ModuleLocation;

  /** Navigation action that produced the current location. */
  navigationType?: ModuleNavigationType;

  /** Navigate within the module boundary. Absolute paths are scoped to basePath by the shell. */
  navigate(to: string, options?: ModuleNavigationOptions): void;

  /** Create a browser href that stays inside the module boundary. */
  createHref(to: string): string;
};

export type ModuleEventApi = {
  emit<TPayload = unknown>(eventName: string, payload: TPayload): void;
  subscribe<TPayload = unknown>(eventName: string, handler: (payload: TPayload) => void): () => void;
};

export type ModuleCapability =
  | "module-contract:v1"
  | "module-loader"
  | "event-bus"
  | "backend-event-bridge"
  | "router-adapter"
  | "module-health"
  | "runtime-retry"
  | string;

export type NotificationService = {
  version: "1.0";
  show(input: {
    title: string;
    message?: string;
    type?: "success" | "error" | "info" | "warning";
  }): void;
};

export type ModuleServices = {
  notifications?: NotificationService;
};

export type ModuleContext = {
  moduleId: string;
  instanceId: string;
  surface: string;
  theme: ThemeMode;
  pinned: boolean;
  collapsed: boolean;
  apiBaseUrl?: string;
  routeBasePath?: string;
  routing?: ModuleRoutingApi;
  events: ModuleEventApi;
  capabilities?: ModuleCapability[];
  services?: ModuleServices;
  onRemove?: () => void;
  onPin?: () => void;
  onUnpin?: () => void;
};

export type ModuleInstance = {
  unmount(): void;
  update?(nextContext: Partial<ModuleContext>): void;
  getState?(): unknown;
  setState?(state: unknown): void;
};

export type ModuleSurface = {
  id: string;
  title?: string;
  kind?: ModuleSurfaceKind;
  mount(container: HTMLElement, context: ModuleContext): ModuleInstance | void;
};

export type ModuleBoundaryDecision = {
  businessCapability: string;
  ownerTeam?: string;
  keepTogetherReason?: string;
  splitReviewTriggers?: string[];
  possibleFutureSplits?: string[];
};

export type FrontendRuntimeModule = {
  contractVersion: typeof FRONTEND_MODULE_CONTRACT_VERSION;
  id: string;
  title: string;
  version: string;
  surfaces: Record<string, ModuleSurface>;
  boundary?: ModuleBoundaryDecision;
};

export type FrontendModule = FrontendRuntimeModule;

export type ModuleSurfaceManifest = {
  id: string;
  title?: string;
  kind?: ModuleSurfaceKind;
  required?: boolean;
};

export type ModuleShellCompatibility = {
  supportedShellVersionRange?: string;
  requiredHostCapabilities?: string[];
  optionalHostCapabilities?: string[];
};

export type FrontendModuleManifest = {
  contractVersion: typeof FRONTEND_MODULE_CONTRACT_VERSION;
  id: string;
  title: string;
  version: string;
  entry: string;
  style?: string;
  surfaces: ModuleSurfaceManifest[];
  defaultSurface: string;
  shellCompatibility?: ModuleShellCompatibility;
  boundary?: ModuleBoundaryDecision;
  defaultSize?: { w: number; h: number };
  minSize?: { w: number; h: number };
  maxSize?: { w: number; h: number };
  allowPin?: boolean;
  allowCollapse?: boolean;
  allowRemove?: boolean;
  allowResize?: boolean;
};

export type ContractValidationResult =
  | { ok: true }
  | { ok: false; errors: string[] };

export function validateManifest(manifest: Partial<FrontendModuleManifest>): ContractValidationResult {
  const errors: string[] = [];

  if (manifest.contractVersion !== FRONTEND_MODULE_CONTRACT_VERSION) {
    errors.push(`Unsupported contractVersion: ${String(manifest.contractVersion)}`);
  }

  if (!manifest.id) errors.push("Manifest must include id.");
  if (!manifest.title) errors.push("Manifest must include title.");
  if (!manifest.version) errors.push("Manifest must include version.");
  if (!manifest.entry) errors.push("Manifest must include entry.");
  if (!manifest.defaultSurface) errors.push("Manifest must include defaultSurface.");

  if (!Array.isArray(manifest.surfaces) || manifest.surfaces.length === 0) {
    errors.push("Manifest must declare at least one surface.");
  } else if (manifest.defaultSurface) {
    const surfaceIds = new Set(manifest.surfaces.map((surface) => surface.id));
    if (!surfaceIds.has(manifest.defaultSurface)) {
      errors.push(`defaultSurface ${manifest.defaultSurface} is not declared in surfaces.`);
    }
  }

  return errors.length > 0 ? { ok: false, errors } : { ok: true };
}

export function validateRuntimeModule(
  runtimeModule: Partial<FrontendRuntimeModule>,
  manifest: FrontendModuleManifest
): ContractValidationResult {
  const errors: string[] = [];

  if (runtimeModule.contractVersion !== manifest.contractVersion) {
    errors.push("Runtime contractVersion must match manifest contractVersion.");
  }

  if (runtimeModule.id !== manifest.id) {
    errors.push("Runtime id must match manifest id.");
  }

  if (runtimeModule.version !== manifest.version) {
    errors.push("Runtime version must match manifest version.");
  }

  for (const surface of manifest.surfaces) {
    const runtimeSurface = runtimeModule.surfaces?.[surface.id];
    if (!runtimeSurface || typeof runtimeSurface.mount !== "function") {
      errors.push(`Runtime module must implement surface ${surface.id}.`);
    }
  }

  return errors.length > 0 ? { ok: false, errors } : { ok: true };
}

export type ShellEvent<TPayload = unknown> = {
  id: string;
  type: string;
  source: string;
  timestamp: string;
  version: string;
  payload: TPayload;
};

export function createEventEnvelope<TPayload>(input: {
  type: string;
  source: string;
  payload: TPayload;
  version?: string;
  id?: string;
  timestamp?: string;
}): ShellEvent<TPayload> {
  return {
    id: input.id ?? `evt_${Date.now()}_${Math.random().toString(36).slice(2)}`,
    type: input.type,
    source: input.source,
    timestamp: input.timestamp ?? new Date().toISOString(),
    version: input.version ?? "1.0",
    payload: input.payload,
  };
}
