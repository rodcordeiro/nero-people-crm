# Grill analysis — People CRM (2026-08-26)

Síntese [Supervisor](e074bfa1-36eb-48e2-b407-64e681b7e747) + [Sentinel](41d2143f-e6b7-4e6b-b736-8c790a41c969) + [Nyx](bd4c9656-ce3d-42ac-8fcc-2dbfd4694a5f) + [Alaric](333ee9f4-458f-4113-920d-c581888c5184), a partir do zettel `people-crm.md` e da issue [obsidian#2](https://github.com/rodcordeiro/obsidian/issues/2), **como Pack nero-core**.

## Fronteira

| É | Não é |
| --- | --- |
| Pack complementar nero-core | Canônico `skills/nero/` |
| Skill + template + Vault corpus | Servidor MCP `people_*` |
| Consumidor de `$nero` na Promotion | Substituto do MCP Nero Knowledge |
| Ficha no vault | Tipo Person / `nero_register_person` |
| Costura = Markdown do perfil | Suite automatizada; oráculo `nero_admin_*` |

## Settled

Pack fora do Core (ADR 0006); v0 vault-only; Timeline append-only; Citation + Confidence; recusa de gossip/PII/memória; Promotion human-gated; domínio mcp = consumidor; este git = produto (Q1); issues no repo do Pack + board #14.

## Recomendações consolidadas

1. Dois stores: vault (pessoas) vs Knowledge Repo (ops). Capture Zone não unifica fichas (Q2).
2. Promotion = só insight de processo, deny-clear, sem wikilink (Q3–Q6).
3. Seam P0 = arquivo do perfil; recusa = bytes inalterados (Q8, Q11).
4. Menções = notas-fonte distintas; reunião direta = nota citável (Q9–Q10).
5. Não copiar `contracts.md` / stdio do nero-code-graph.

## Entregáveis desta sessão

- Spec: [spec-people-crm-pack.md](./spec-people-crm-pack.md)
- Abertas: [open-questions.md](./open-questions.md)
- Seams: [architecture-seams.md](./architecture-seams.md)
- QA: [qa-acceptance.md](./qa-acceptance.md)
- Segurança: [security-decisions.md](./security-decisions.md)
