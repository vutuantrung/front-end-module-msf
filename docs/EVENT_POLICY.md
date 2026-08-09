# Event policy

Event names are `<module-id>.<domain>.<action>`. Payloads must be small and serializable. Every subscription returns cleanup and must be disposed during unmount/effect cleanup. Modules never import the Shell Event Bus.
