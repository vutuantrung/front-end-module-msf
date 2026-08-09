# Routing policy

Shell mode uses `context.routing`; do not instantiate `BrowserRouter` or use `window.location`. Standalone mode may use `BrowserRouter`. Widget surfaces must not modify browser navigation.
