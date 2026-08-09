import type { ModuleContext, ModuleEventApi } from "../contracts";
export function requireEvents(context: ModuleContext): ModuleEventApi { if (!context.events) throw new Error(`[${context.moduleId}] event-bus capability is required`); return context.events; }
export function subscribeMany(context: ModuleContext, subscriptions: Array<[string,(payload:unknown)=>void]>): () => void { const events=requireEvents(context); const cleanups=subscriptions.map(([type,fn])=>events.subscribe(type,fn)); return () => cleanups.splice(0).reverse().forEach(fn=>fn()); }
