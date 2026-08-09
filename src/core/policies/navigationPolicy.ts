export function assertWidgetNavigationAllowed(surfaceKind:string,to:string):void { if(surfaceKind==="widget") throw new Error(`Widget surfaces must not navigate. Requested: ${to}`); }
