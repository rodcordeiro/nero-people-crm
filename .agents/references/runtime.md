# Runtime

Não há servidor MCP neste Pack na v0.

| Item | v0 | v1 (depois de ADR de sidecar) |
| --- | --- | --- |
| Transport | N/A | stdio (Pack, não Core) |
| Start | N/A | a definir no ADR |
| Entrypoint | `$people-crm` instalada no host | MCP `people_*` + skill cliente |
| Host | Cursor / Codex / agente com skills locais | o mesmo + cliente MCP |
| Validação | stitch do Markdown no vault | tool result **e** bytes do Profile |

Env / Inspector / bound root: não aplicável na v0. Não copiar `runtime.md` de `nero-code-graph`.

Path do vault: config **não versionada**. Não gravar path absoluto aqui.
