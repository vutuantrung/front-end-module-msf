# Security policy

Do not store secrets in the frontend bundle. Use deployment/runtime config for API URLs and public identifiers. Treat host context and event payloads as untrusted input. Avoid rendering raw HTML. Authentication tokens should be supplied by an approved host service, not read from arbitrary globals.
