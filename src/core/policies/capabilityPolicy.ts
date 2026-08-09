import type { ModuleContext } from "../contracts";
export function hasCapability(context: ModuleContext, capability:string):boolean { return context.capabilities?.includes(capability) ?? false; }
export function requireCapabilities(context: ModuleContext, required:string[]):void { const missing=required.filter(c=>!hasCapability(context,c)); if(missing.length) throw new Error(`Missing host capabilities: ${missing.join(", ")}`); }
