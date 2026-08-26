# Spec — People CRM (pack nero-core)

**Status:** ready-for-agent (Q1–Q27 closed; frontier empty; shared understanding 2026-08-26 — implement `$people-crm` in a later session)  
**Domínio playbook:** `mcp` (consumidor / knowledge workflow — **não** servidor)  
**Fonte:** zettel `people-crm.md` + [obsidian#2](https://github.com/rodcordeiro/obsidian/issues/2) + grill-with-docs 2026-08-26 ([Supervisor](e074bfa1-36eb-48e2-b407-64e681b7e747) / [Sentinel](41d2143f-e6b7-4e6b-b736-8c790a41c969) / [Nyx](bd4c9656-ce3d-42ac-8fcc-2dbfd4694a5f) / [Alaric](333ee9f4-458f-4113-920d-c581888c5184))  
**GitHub:** `rodcordeiro/nero-people-crm` · board [Nero Scrum #14](https://github.com/users/rodcordeiro/projects/14)

## Problem Statement

Quero lembrar como colaborar com pessoas reais (papel, estilo, forças, fios abertos) sem transformar isso em fofoca, sem meter PII no Knowledge Repo e sem acoplar CRM ao Core do Nero. Hoje isso não existe no vault: não há pasta, template nem skill. O COG Second Brain mostra o formato, mas o produto Nero não pode absorvê-lo.

## Solution

Um Pack fora do Core: skill `$people-crm` + template + notas Markdown no vault. Cada pessoa tem Compiled Truth (estado atual) e Timeline append-only com Citation e Confidence. A skill só atualiza quando o operador pede. Insights sem PII podem ser promovidos ao Knowledge Repo via `$nero` após aceite humano; a ficha nunca vira tipo de Schema nem tool `nero_*`. O Core continua entregável com zero Packs.

Este git é o produto do Pack (skill + template + docs). O vault é o Vault corpus. v0 não tem sidecar MCP `people_*`.

## User Stories

1. As an operador do vault, I want a Pack People CRM fora do Core, so that posso usar perfis sem esperar a Fase 8 do Nero.
2. As an operador do vault, I want o Core a continuar funcionando sem este Pack, so that o motor imparcial não depende de CRM.
3. As an operador do vault, I want a skill `$people-crm` carregada só quando eu falar de pessoas/reuniões, so that o agente não assume CRM em toda conversa.
4. As an operador do vault, I want um template de perfil com Compiled Truth e Timeline, so that toda ficha nasça no mesmo formato.
5. As an operador do vault, I want perfis em Markdown no vault, so that PII não entre no Knowledge Repo.
6. As an operador do vault, I want nomes de arquivo estáveis (`firstname-lastname.md`), so that links e buscas resolvam.
7. As an operador do vault, I want criar um stub na primeira menção (nome, papel, uma linha), so that eu não invente um dossiê completo.
8. As an operador do vault, I want enriquecer para moderate após 3+ notas-fonte distintas citáveis, so that o perfil cresça com evidência.
9. As an operador do vault, I want perfil full só após reunião direta citável ou 8+ notas-fonte distintas, so that densidade, não entusiasmo, mande no detalhe.
10. As an operador do vault, I want a Timeline só append-only, so that o histórico não seja reescrito.
11. As an operador do vault, I want atualizar Compiled Truth quando evidência nova mudar o retrato, so that o topo reflita o melhor entendimento atual.
12. As an operador do vault, I want cada claim com `[Source: [[nota]] | data | confidence]`, so that nada pareça fato sem origem.
13. As an operador do vault, I want Confidence `high|medium|low`, so that inferência não se misture com observação direta.
14. As an operador do vault, I want recusar gossip, juízo e motivação especulada, so that o perfil seja mostrável à própria pessoa.
15. As an operador do vault, I want recusar dados pessoais/privados, so that o Pack não vire dossiê íntimo.
16. As an operador do vault, I want a skill recusar atualização sem evidência citável, so that o agente não complete o perfil “de memória”.
17. As an operador do vault, I want disparar o updater só sob pedido explícito, so that transcripts não reescrevam fichas sozinhos.
18. As an operador do vault, I want um relatório do que foi criado/atualizado e quantas observações entraram, so that eu revise o lote.
19. As an operador do vault, I want Open Threads para claims incertos, so that dúvida fique visível em vez de virar fato.
20. As an operador do vault, I want promover só insights não-PII ao Knowledge Repo via `$nero`, so that padrões de colaboração virem Snapshot/Pattern sem a ficha.
21. As an operador do vault, I want a Promotion exigir aceite humano sobre um diff já limpo, so that o Pack não grave decisão no grafo sozinho nem extraia Compiled Truth.
22. As an operador do vault, I want a ausência de Capture Zone não impedir a v0, so that o Pack nasça só com vault + skill.
23. As an operador do vault, I want a v0 sem MCP sidecar, so that não haja tools `people_*` nem `nero_register_person`.
24. As an operador do vault, I want a v0 sem Slack/Linear/GitHub obrigatórios, so that o Pack funcione só com notas do vault.
25. As an operador do Core, I want este Pack fora de `skills/nero/`, so that o canônico continue imparcial.
26. As an operador do Core, I want Schema fechado (sem tipo Person), so that o índice Nero não mude por causa de CRM.
27. As an revisor, I want um teste “eu mostraria isto à pessoa?”, so that o critério ético seja operacional, não slogan.
28. As an pack maintainer, I want skill e template canônicos neste git, so that o Pack seja clonável (não só convenção órfã no vault).
29. As an security reviewer, I want o git do Pack sem fichas reais nem path absoluto do vault, so that história git não vaze PII.
30. As an Nero agent, I want Promotion a recusar wikilinks e quasi-IDs, so that o Knowledge Repo não reidentifique a pessoa.
31. As an QA engineer, I want a costura de aceite ser o Markdown do perfil (e a recusa com arquivo inalterado), so that conversa do agente não passe por evidência.
32. As an operador, I want o Pack classificado como consumidor MCP, so that o playbook não invente servidor stdio.

## Implementation Decisions

- **Product boundary:** Pack complementar (nero-core ADR 0006). Skill + template + docs neste git; Vault corpus no vault. Core independente. Sem `KnowledgeNodeType` Person, sem tools `nero_*` de pessoa, sem sidecar `people_*` na v0 (ADR 0002 neste repo).
- **This git is the product (Q1, Q12, Q13, Q17):** `SKILL.md` + blank template + synthetic placeholder fixtures + docs (ADR 0005). Vault = real profiles. A vault template copy is not canonical. Spec-only no git would be a retreat to COG.
- **Document contract:** Compiled Truth no topo (mutável); Timeline abaixo, somente append (skill recusa rewrite/delete — Q19); Open Threads para incerteza. Prior art: COG `people-profile-template.md`.
- **Filename (ADR 0006):** ASCII `firstname-lastname.md` (or `firstname.md`). Homonym → operator-chosen short discriminator. No UUID. Nickname in Compiled Truth.
- **Tiers:** stub / moderate / full by distinct citable source notes (1 / 3+ / citable meeting or 8+), **written on the Profile**. Skill proposes Tier, does not invent empty fields. Do not use COG 3/2/1 as primary names in this Pack.
- **Citation:** `[Source: [[nota]] | YYYY-MM-DD | confidence: high|medium|low]` on every persisted claim. Citation strings stay in the vault; they are not copied into the Knowledge Repo.
- **Trigger:** explicit request (`$people-crm` / pedido de atualizar perfil). Transcript alone does not write.
- **Promotion (ADR 0003):** only process-level insight without identifiers or quasi-IDs; human accepts a deny-clear preview; skill does not `nero_register_*` beside a profile write. Nero `isCompliant` is not people-DLP.
- **Capture Zone:** optional later inbox for generic insight in the Knowledge Repo. Not the people inbox; profiles never enter it (Q2).
- **Two stores:** vault = people truth; Knowledge Repo = operational knowledge. Unifying them leaks PII or smuggles CRM into Schema.
- **MCP classification:** consumer of `$nero` for Promotion. No stdio entrypoint, no `people_*` inventory, no Inspector smoke as validation.
- **Integrations:** Slack / Linear / GitHub / auto-update from transcripts = later Pack version, not Core.
- **Issues:** this Pack’s GitHub repo + Nero Scrum board #14. Hub coordination in nero-core. Seed spec also at obsidian#2 until issues are published here.
- **Vault path and local config:** not committed (Q5, Q18). Default folder convention `people/` is untracked. Vault git (Q20) is outside this Pack. Profile language is the operator’s (Q21).

Q1–Q27 closed. Frontier empty: [open-questions.md](./open-questions.md). Shared understanding confirmed 2026-08-26; implementation of `$people-crm` is a later session.

## Testing Decisions

- A good test observes the Markdown produced or refused, not the skill’s inner reasoning.
- **P0 seam:** the profile file in the vault (existence, sections, Citation, append-only Timeline, Tier). Refusal = named class in chat **and** unchanged bytes (or file still absent).
- **P1:** batch report in the same turn; counts must match the profile diff. Recusals do not count as “observations entered”.
- **P3 negative:** Core / Schema / `skills/nero/` unchanged — filesystem/git grep, **never** Nero MCP as oracle.
- Cases: stub on 1st mention; Timeline append without erasing the past; refuse gossip; refuse without source; batch report; Core unchanged; no write without explicit request.
- Ethical test: every new bullet would be showable to the person. Softening gossip into “professional” wording is still a fail.
- Prior art: COG people template + README; vault link hygiene.
- No automated suite required in v0; the stitch is the note. Synthetic placeholder fixtures in this git are allowed (Q13); real or realistic biographies never enter this repo.
- Promotion: Nyx does not open Nero MCP in v0. Pass = profile did not become a Person node **and** there was an explicit accept utterance on a clean preview.

## Out of Scope

- CRM inside `nero-core` / `skills/nero/`.
- Schema type Person, tools `nero_register_person`, sidecar `people_*`.
- Publication, Slack, Linear, GitHub, PostHog as required inputs.
- Automatic updates from transcripts.
- Core Fase 8 (trust-audit, Capture Zone) as a blocker for v0.
- Unifying profile files with Capture Zone.
- Copying nero-code-graph `contracts.md` / stdio `runtime.md` as if this Pack were a server.
- Content Factory, multi-vault, LGPD/retention beyond refuse-rewrite, Obsidian sync.

## Further Notes

Costura de teste: o perfil Markdown no vault. O Pack pode nascer antes dos primitivos P0/P1 do Core; só a Promotion ao Knowledge Repo fica melhor com Capture Zone.

Q1–Q27 closed. Frontier empty: [open-questions.md](./open-questions.md). Shared understanding confirmed 2026-08-26; implementation of `$people-crm` is a later session.
