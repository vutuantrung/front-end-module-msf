import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { moduleDefinition } from "./module.config";

export default defineConfig({
  plugins: [react()],
  build: {
    lib: { entry: resolve(process.cwd(), "src/runtime/module.tsx"), name: "BaseRuntimeModule", formats: ["iife"], fileName: () => moduleDefinition.runtimeEntryFile },
    outDir: "dist/runtime", emptyOutDir: true, cssCodeSplit: false,
    rollupOptions: { output: { assetFileNames: a => a.name?.endsWith(".css") ? moduleDefinition.runtimeStyleFile : "assets/[name]-[hash][extname]" } }
  }
});
