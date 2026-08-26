# v0 without a people MCP sidecar

v0 is a skill + template + vault corpus. There is no `people_*` MCP server, no `people://` resources, and no `nero_register_person`. Domain `mcp` in the agents playbook means this Pack is a **consumer** of existing Nero tools for Promotion — not a server.

**Considered Options**: ship `people_*` in v0 (like nero-code-graph); wait for Core Fase 8 before any Pack; vault + skill now.

**Consequences**: agents must not invent stdio entrypoints or tool inventories. A sidecar needs its own later ADR, with evidence that Read + skill is no longer enough.
