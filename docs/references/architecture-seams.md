# Architecture seams — People CRM

## Veredito

Greenfield. Quatro seams. Nenhuma é servidor MCP na v0. Núcleo profundo de teste = o Markdown de perfil no vault.

## Módulos

| Módulo | Papel |
| --- | --- |
| Skill `$people-crm` | Processo: stub / enrich / recusa / relatório; só com pedido explícito |
| Template | Contrato de documento (Compiled Truth + Timeline + Open Threads) |
| Vault corpus | Verdade operacional das pessoas (PII-adjacent) |
| Adapter Promotion | Preview deny-clear → humano aceita → `$nero` (tools já existentes) |

## Onde vive

| Superfície | Este git | Vault | nero-core |
| --- | --- | --- | --- |
| Skill + template em branco + docs | Sim | Não | Não |
| Perfis reais | Proibido | Canônico | Não |
| Schema Person / `people_*` / `nero_*` CRM | Não | Não | Não (ADR 0006) |
| Insight sem PII | Documentar o adapter | Rascunho | `$nero` após aceite |

## Pack compliance (nero-core)

- Fora do canônico; Core não depende do Pack
- Sem tools `nero_*` novas
- Sem KnowledgeNodeType Person
- Skill do Pack roteia pessoas → vault; ops reutilizáveis → `$nero`

## Anti-padrões

- Copiar `src/mcp` / `cg_*` / Inspector do nero-code-graph
- `nero_register_*` no mesmo turno que update de ficha
- Path absoluto de vault no git
- Unificar ficha com Capture Zone
- Commitar `jane-doe.md` “realista”
