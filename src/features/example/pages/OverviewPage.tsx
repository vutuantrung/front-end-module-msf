import type { ModuleContext } from "../../../core/contracts";
export function OverviewPage({context}:{context:ModuleContext}){return <section><h2>Ready for domain prompts</h2><p>Module: <code>{context.moduleId}</code></p><p>Add domain code under <code>src/features/</code> without changing the core contract boundary.</p></section>}
