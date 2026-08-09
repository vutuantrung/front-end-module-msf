# Architecture

The base repository is an external runtime module. The Shell loads only `manifest.json`, runtime JavaScript, and CSS. Domain code may depend on `src/core`, but must never import Shell source.

Flow: manifest → host validation → runtime registration → surface mount → context adapters → React feature code → unmount cleanup.
