export type Cleanup = () => void;
export class LifecycleScope { private cleanups: Cleanup[]=[]; add(cleanup:Cleanup):Cleanup { this.cleanups.push(cleanup); return cleanup; } dispose():void { const errors:unknown[]=[]; for(const cleanup of this.cleanups.splice(0).reverse()){try{cleanup()}catch(e){errors.push(e)}} if(errors.length) console.error("Lifecycle cleanup failures",errors); } }
