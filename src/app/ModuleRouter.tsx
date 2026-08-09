import { BrowserRouter, Router } from "react-router-dom";
import type { ReactNode } from "react";
import type { ModuleContext } from "../core/contracts";
export function ModuleRouter({context,standalone=false,children}:{context:ModuleContext;standalone?:boolean;children:ReactNode}) { if(standalone) return <BrowserRouter>{children}</BrowserRouter>; if(!context.routing) throw new Error("Shell mode requires context.routing"); const r=context.routing; return <Router location={r.location} navigationType={r.navigationType} navigator={{createHref:r.createHref,go:delta=>history.go(delta),push:(to,state)=>r.navigate(String(to),{state}),replace:(to,state)=>r.navigate(String(to),{replace:true,state})}}>{children}</Router>; }
