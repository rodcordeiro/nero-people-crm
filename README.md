# People CRM

Pack **nero-core** (domínio playbook `mcp`): skill **`$people-crm`** + template de Profile + corpus Markdown no vault do operador.

O Core permanece entregável com zero Packs (ADR [0006](https://github.com/rodcordeiro/nero-core/blob/main/docs/adr/0006-complementary-packs-core-independent.md)). Este repositório **não** é servidor MCP; **não** há tools `people_*`. Na v0 o agente escreve Markdown no vault; Promotion de insight de processo (sem identificadores) vai ao Knowledge Repo via `$nero` após aceite humano deny-clear.

## Documentação

| Doc | Path |
| --- | --- |
| Spec | [`docs/references/spec-people-crm-pack.md`](docs/references/spec-people-crm-pack.md) |
| Aceite / stitch | [`docs/references/qa-acceptance.md`](docs/references/qa-acceptance.md) |
| Perguntas abertas | [`docs/references/open-questions.md`](docs/references/open-questions.md) |
| Segurança | [`docs/references/security-decisions.md`](docs/references/security-decisions.md) |
| Agentes | [`AGENTS.md`](AGENTS.md) |
| Glossário | [`CONTEXT.md`](CONTEXT.md) |
| ADRs | [`docs/adr/`](docs/adr/) |

## Escopo v0

- Skill `$people-crm` (`skill/SKILL.md`) — brief / write / promote
- Template em branco (`skill/references/template.md`)
- Profiles no vault: Compiled Truth, Timeline append-only, Open Threads, Citation, Tier visível
- Stitch estrutural: `node scripts/stitch_profile.mjs --all`
- Fixtures sintéticas em `fixtures/` — zero fichas reais neste git

## Install

1. Clone este repo.
2. Copie ou faça symlink de `skill/` para o diretório de skills do agente como `people-crm` (ver [`skill/install.md`](skill/install.md)).
3. Copie `people-crm.local.json.example` para `people-crm.local.json` (gitignored) e defina `corpusRoot` (raiz do vault) e `corpusRel` (default `people`).

Não instale esta skill em `skills/nero/` do Core.

## Validar

```bash
node scripts/stitch_profile.mjs --all
```

Aceite de produto: o Markdown do Profile no vault após a skill (`docs/references/qa-acceptance.md`). Sem `dotnet test` / `npm test`.

## O que não entra neste git

- Fichas reais, notas-fonte com PII, path absoluto do vault
- `people-crm.local.json`
- Tools `people_*`, stdio, tipo Person no Schema Nero

Remoto tratado como público: [`rodcordeiro/nero-people-crm`](https://github.com/rodcordeiro/nero-people-crm). Backlog no [Nero Scrum board #14](https://github.com/users/rodcordeiro/projects/14); hub: [`nero-core`](https://github.com/rodcordeiro/nero-core).

## Próximo passo (v1)

MCP Pack (`people_*`) sobre o **mesmo** vault, com ADR de sidecar. A skill torna-se cliente desse MCP. Continua sem tipo Person e sem tools `nero_*` de pessoa.
