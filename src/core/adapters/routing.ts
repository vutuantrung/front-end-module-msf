import type { ModuleContext, ModuleRoutingApi } from "../contracts";
export function requireRouting(context: ModuleContext): ModuleRoutingApi { if (!context.routing) throw new Error(`[${context.moduleId}:${context.surface}] router-adapter capability is required`); return context.routing; }
export function navigateInsideModule(context: ModuleContext, to: string, replace=false): void { requireRouting(context).navigate(to,{replace}); }
