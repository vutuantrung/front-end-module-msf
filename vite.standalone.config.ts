import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { moduleDefinition } from "./module.config";
import { createManifest } from "./src/core/config/createManifest";

export default defineConfig({
  server: { port: moduleDefinition.developmentPort, strictPort: true, cors: true },
  plugins: [react(), { name: "runtime-manifest", configureServer(server) { server.middlewares.use("/runtime/manifest.json", (_req, res) => { res.statusCode=200; res.setHeader("Content-Type","application/json; charset=utf-8"); res.setHeader("Access-Control-Allow-Origin","*"); res.end(JSON.stringify(createManifest(moduleDefinition))); }); } }],
  build: { outDir: "dist/standalone", emptyOutDir: true }
});
