import { Link, Route, Routes } from "react-router-dom";
import type { ModuleContext } from "../core/contracts";
import { OverviewPage } from "../features/example/pages/OverviewPage";
export function BaseModuleApp({context}:{context:ModuleContext}){return <main className="base-app" data-theme={context.theme}><header><h1>Base Module</h1><nav><Link to="/">Overview</Link></nav></header><Routes><Route path="*" element={<OverviewPage context={context}/>} /></Routes></main>}
