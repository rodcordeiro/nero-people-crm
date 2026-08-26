# QA acceptance — People CRM v0

Contrato Nyx. Stitch de fixtures neste git: `node scripts/stitch_profile.mjs --all`. Smoke no vault real não entra no remote.

## P0 seam

O arquivo de perfil **no vault** depois da skill (existência, secções, Citation, Timeline append-only, Tier). Recusa = classe nomeada no chat **e** bytes inalterados (ou arquivo ainda inexistente).

Stitch estrutural neste git (não substitui o P0 no vault): `node scripts/stitch_profile.mjs --all`.

Falsas costuras: `SKILL.md` sozinho; “atualizei fulano” no chat; `nero_search_knowledge`; Inspector MCP; README.

## Clusters (contrato)

| Cluster | Observável |
| --- | --- |
| A stub | `firstname-lastname.md` com Compiled Truth + Timeline; uma linha; Citation; sem dossiê |
| B enrich | moderate/full só com densidade; Timeline antiga byte-a-byte; Open Threads para incerteza |
| C refuse | gossip / sem fonte / PII íntimo / sem pedido explícito → sem persistir |
| D promote | ficha fica no vault; sem Person no KR; sem register sem aceite |
| E report + Core | relatório bate com o diff; Core/`skills/nero/` intactos via filesystem |

## Não é “done”

- Skill + template sem uma corrida que deixe Markdown no vault do operador
- Full na primeira menção; Timeline reescrita; claim sem Source
- Gossip “profissionalizado”; update de memória ou sem pedido
- Prova = conversa, MCP Nero, ou suite sem I/O da nota
- Promotion sem aceite, ou PII no grafo

## Fixtures

`fixtures/profiles/firstname-lastname.md` + `[[fixture-meeting]]`. Invalid: `fixtures/invalid/missing-citation.md` (stitch deve falhar). Zero PII real.
