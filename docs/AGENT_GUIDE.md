# AI Agent Guide

Read in order: `module.config.json`, `docs/*`, `src/core/contracts`, `src/runtime/module.tsx`.

## Safe extension area
Add business types, API functions, pages, components, and hooks under `src/features/<feature>`. Add a surface only when it represents an app/page/widget/utility entry point and declare it in both `module.config.json` and `src/runtime/module.tsx`.

## Do not change without an architecture request
`packages/module-contract`, `src/core/adapters`, `src/core/policies`, runtime registration, or manifest generation.

## Required completion checks
Run `npm run validate` and `npm run build`. Confirm manifest/runtime metadata match, shell surfaces unmount cleanly, widgets do not route, API calls stay outside UI components, and events are namespaced.
