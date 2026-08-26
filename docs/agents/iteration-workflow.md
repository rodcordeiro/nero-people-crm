# Iteration workflow (GitHub Projects)

Preferences for agents working this repo against the **Nero Scrum board** project (`https://github.com/users/rodcordeiro/projects/14`).

## Hub (read first)

**`nero-core`** centraliza a coordenação de backlog dos projetos Nero. Issues deste pack ficam em `rodcordeiro/nero-people-crm`, mas a prioridade do board é compartilhada.

- Antes de começar: leia também [`nero-core/docs/agents/iteration-workflow.md`](https://github.com/rodcordeiro/nero-core/blob/main/docs/agents/iteration-workflow.md) (hub).
- Não invente escopo em **current** neste pack enquanto o board tiver tickets `ready-for-agent` acordados em outro repo Nero.
- Novo trabalho deste pack → issues neste repo + board #14 (**next** por padrão).
- Grill Q1–Q27 fechadas. Spec: `docs/references/spec-people-crm-pack.md` (v0 ações + v1 MCP). Implementar `$people-crm` (v0) antes de qualquer sidecar.

## Rules

1. **Current iteration first.** Before starting work, list open issues in the **current** iteration that are `ready-for-agent` (or otherwise actionable) and unblocked. Prefer those.
2. **Pull next only when current is empty.** If the current iteration has no pending actionable tickets, move the next priority unblocked ticket from **next** (or backlog) into **current**, then work it.
3. **New tasks default to next.** Any newly created task goes to the **next** iteration unless:
   - the user explicitly requests current, or
   - the task is required to complete / unblock work already in the **current** iteration.
4. **Do not starve the board.** Do not invent scope in current while next holds the agreed priority order.

## Priority order (people-crm pack)

Parent: [#1 Spec: People CRM v0 skill + v1 Pack MCP](https://github.com/rodcordeiro/nero-people-crm/issues/1).

| Order | Issue | Notes |
| --- | --- | --- |
| Frontier | [#2](https://github.com/rodcordeiro/nero-people-crm/issues/2) | template + fixtures |
| then | #3 → #4 / #5 → #6 | v0 skill |
| then | #7 → #8 / #9 → #11 → #10 | v1 MCP |

Board #14: **next** unless unblocking **current**. Seed legado: [obsidian#2](https://github.com/rodcordeiro/obsidian/issues/2) — fechar com ponte.

## Tracker pointers

- Issues: GitHub (`docs/agents/issue-tracker.md`)
- Labels: `docs/agents/triage-labels.md`
- Project: Nero Scrum board (#14), Iteration field from the board’s iteration template
- Hub: `rodcordeiro/nero-core` → `docs/agents/iteration-workflow.md`
