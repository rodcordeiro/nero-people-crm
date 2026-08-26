# Architecture seams — People CRM

## Veredito

Greenfield. **v0:** um seam de teste — o Markdown de Profile no vault. Nenhuma superfície é servidor MCP. **v1:** o mesmo corpus sobe de seam para o contrato MCP `people_*` (ADR de sidecar ainda por escrever).

## Módulos

| Módulo | Papel | Quando |
| --- | --- | --- |
| Template | Contrato de documento (Compiled Truth + Timeline + Open Threads + Tier) | v0 |
| Vault corpus | Verdade operacional das pessoas (PII-adjacent) | v0+ |
| Skill `$people-crm` | Processo: stub / enrich / recusa / relatório; só com pedido explícito | v0 escreve ficheiros; v1 cliente MCP |
| Adapter Promotion | Preview deny-clear → humano aceita → `$nero` | v0 na skill; v1 também via MCP |
| MCP Pack `people_*` | Consulta, registro, recusa, relatório, preview de Promotion sobre o vault | **v1 only** (ADR) |

## Onde vive

| Superfície | Este git | Vault | nero-core |
| --- | --- | --- | --- |
| Skill + template em branco + fixtures sintéticas + docs | Sim | Não | Não |
| Perfis reais | Proibido | Canónico | Não |
| Schema Person / `nero_*` CRM | Não | Não | Não (ADR 0006) |
| `people_*` stdio | Não na v0 | Não | Não |
| Insight sem PII | Documentar o adapter | Rascunho | `$nero` após aceite |

## Pack compliance (nero-core)

- Fora do canónico; Core não depende do Pack
- Sem tools `nero_*` novas
- Sem KnowledgeNodeType Person
- v0: skill roteia pessoas → vault; ops reutilizáveis → `$nero`
- v1: MCP do Pack roteia pessoas → vault; Promotion continua `$nero`

## Anti-padrões

- Copiar `src/mcp` / `cg_*` / Inspector do nero-code-graph **na v0**
- Inventar `people_*` antes do ADR de sidecar
- `nero_register_*` no mesmo turno que update de ficha
- Path absoluto de vault no git
- Unificar ficha com Capture Zone
- Commitar `jane-doe.md` “realista”
