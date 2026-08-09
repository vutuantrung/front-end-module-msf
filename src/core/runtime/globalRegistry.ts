import type { FrontendRuntimeModule } from "../contracts";
declare global { interface Window { FrontendRuntimeModules?: Record<string, FrontendRuntimeModule>; } }
export function registerRuntimeModule(runtimeModule: FrontendRuntimeModule): void { window.FrontendRuntimeModules ||= {}; const existing=window.FrontendRuntimeModules[runtimeModule.id]; if(existing && existing.version!==runtimeModule.version) console.warn(`[${runtimeModule.id}] replacing runtime ${existing.version} with ${runtimeModule.version}`); window.FrontendRuntimeModules[runtimeModule.id]=runtimeModule; }
