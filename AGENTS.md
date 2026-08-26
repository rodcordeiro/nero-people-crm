# people-crm

Pack **nero-core** (domínio playbook `mcp`): People CRM — skill `$people-crm` + template + corpus Markdown no vault. **Consumidor** MCP / knowledge workflow. **Não** é servidor MCP; **não** há tools `people_*`.

| | |
| --- | --- |
| **Status** | v0 skill + template + fixtures |
| **Entrypoint** | `skill/SKILL.md` — install no host; sem stdio |
| **GitHub** | [`rodcordeiro/nero-people-crm`](https://github.com/rodcordeiro/nero-people-crm) |
| **Stack alvo** | Skill + template Markdown; Promotion via `$nero` após aceite humano |

## Como usar este contexto

| Quando | Onde |
| --- | --- |
| Identidade e regras rápidas | este `AGENTS.md` |
| Editar `$people-crm` | `skill/SKILL.md` |
| Estrutura / runtime / contratos / segurança | `.agents/references/` |
| Roteamento vault vs `$nero` vs Core | `.agents/references/routing.md` |
| Guideline domínio MCP | `$nero` → `references/guidelines/mcp-guidelines.md` |
| Spec e grill | `docs/references/spec-people-crm-pack.md` |
| Perguntas abertas | `docs/references/open-questions.md` |
| Issue tracker / triage / domain-docs skills | `docs/agents/` |
| Glossário | `CONTEXT.md` |

## Regras rápidas

1. Pessoas / como colaborar com X → vault + `$people-crm`. Decisões/regras/ops → `$nero`. **Não** unificar ficha com Knowledge Repo.
2. v0 sem sidecar: não inventar `people_*`, stdio, Inspector, nem tipo Person.
3. Pack complementar — Core independente (nero-core ADR 0006). Fichas reais nunca entram neste git.
4. Validação v0: `node scripts/stitch_profile.mjs --all` + Markdown do perfil no vault (`docs/references/qa-acceptance.md`). Sem `dotnet test` / `npm test`.

## Skills condicionais

| Condicao | Skill |
| --- | --- |
| Profiles, reuniões, 1:1, update de ficha | `$people-crm` |
| Promotion de insight de processo (deny-clear) | `$people-crm` → `$nero` |
| Knowledge / health Nero | `$nero` + guideline mcp |
| Servidor MCP neste checkout | omitir — sem evidência |

## Agent skills

### Issue tracker

GitHub Issues em `rodcordeiro/nero-people-crm` (`gh` CLI), no Nero Scrum board (#14). See `docs/agents/issue-tracker.md`.

### Triage labels

Vocabulário canônico Matt Pocock (1:1). See `docs/agents/triage-labels.md`.

### Domain docs

single-context (`CONTEXT.md` + `docs/adr/`). See `docs/agents/domain.md`.

### Iteration / Project board

Nero Scrum board: prefer **current**; new tasks → **next**. Hub: `nero-core`. See `docs/agents/iteration-workflow.md`.
