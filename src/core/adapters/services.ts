import type { ModuleContext } from "../contracts";
export function notify(context: ModuleContext, title: string, message?: string): void { context.services?.notifications?.show({title,message,type:"info"}); }
