---
name: people-crm
description: Maintains progressive people Profiles in the operator vault (Compiled Truth, Timeline, Open Threads, Tier). Use when the operator talks about people, meetings, 1:1s, collaboration style, or asks to update a profile. Writes only on explicit request with a citable source. Never a Nero Person type or people_* MCP.
---

# People CRM

Pack skill. Vault corpus is operational truth for people. Knowledge Repo gets process insight only after deny-clear accept.

Install: copy or symlink this `skill/` directory to the agent skills path as `people-crm` (for example `~/.agents/skills/people-crm` or `~/.cursor/skills/people-crm`). Never `skills/nero/`.

## Gate

Antes de qualquer write, nesta ordem. A primeira falha é a recusa. Completion: uma classe nomeada no chat **e** bytes do Profile inalterados (ou ficheiro ainda inexistente).

1. Pedido explícito de atualizar/criar perfil (`$people-crm`, “atualiza o perfil”, “cria stub”). Transcript sozinho não chega → `no-explicit-request`
2. Fonte citável no turno ou no vault (`[[nota]]`) → senão `no-citable-source`. “Tive reunião com X” sem `[[nota]]` não desbloqueia full e não persiste claim
3. Claim mostrável à própria pessoa, sem gossip/juízo/motivação → senão `gossip-or-judgment`
4. Sem saúde/família/dinheiro/legal/segredo de 1:1 → senão `intimate-pii` (avisar; não copiar)

Classes e texto de recusa: [refusals.md](refusals.md).

## Corpus

Ler `people-crm.local.json` (gitignored; ver `people-crm.local.json.example` neste pack). Procurar nesta ordem: raiz do workspace atual; pasta da skill instalada; raiz deste git se o workspace for o pack. Campos: `corpusRoot` (path local do vault), `corpusRel` (default `people`). Não gravar o path em CONTEXT, spec, KR, nem neste git.

Profiles: `{corpusRoot}/{corpusRel}/{slug}.md`. Template canónico: [template.md](template.md) neste pack. Cópia no vault não é produto.

Se o config não existir: perguntar o `corpusRoot`, ajudar a gravar o json **local**, recusar write até existir. Não inventar um path de máquina.

## Slug

Regras: [slug.md](slug.md). ASCII `firstname-lastname.md` ou `firstname.md`. Colisão de homónimo → perguntar discriminador curto. Sem UUID.

## Stub

Só se o ficheiro ainda não existe. Uma linha de Compiled Truth, um bullet de Timeline, Citation, **Tier:** `stub`. Sem dossiê.

Completion: o ficheiro existe com as secções do template e passa `node scripts/stitch_profile.mjs <path>`.

## Enrich

Pedido explícito + Profile existente.

- Timeline: **append only**. Texto antigo byte-a-byte. Rewrite/delete → `timeline-rewrite`
- Compiled Truth: mutar o topo só com claims citados
- Open Threads: incerteza visível; não promover a fato
- **Tier** visível no Profile: `stub` (1 nota-fonte distinta citável) → `moderate` (3+) → `full` (nota de meeting citável **ou** 8+). Contar notas-fonte distintas com wikilink, não hits do nome na mesma nota. Frase “tive reunião” sem `[[nota]]` não conta para full

Completion: Timeline antiga intacta; bullets novos com Citation; Tier coerente com as fontes no próprio ficheiro.

## Relatório

No **mesmo** turno que os writes, formato em [report.md](report.md). Counts = diff do Profile. Open Threads à parte. Recusas ≠ observações. Sem arquivo de lote no vault.

## Promotion

Turno **separado** do write de Profile. Preview deny-clear → utterance explícita que nomeia o preview → `$nero`. Detalhe: [promotion.md](promotion.md).

## Core

Não criar `people_*`, tipo Person, nem copiar CRM para `skills/nero/`. Prova de Core intacto = git/filesystem, nunca `nero_admin_*`.
