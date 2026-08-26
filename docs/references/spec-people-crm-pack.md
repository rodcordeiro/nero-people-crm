# Spec — People CRM (pack nero-core)

**Status:** ready-for-agent (Q1–Q27 closed; v0 actions + v1 MCP roadmap)  
**Domínio playbook:** `mcp` — v0 **consumidor**; v1 **servidor Pack** (`people_*`) + consumidor `$nero`  
**Fonte:** grill-with-docs 2026-08-26 + `/to-spec` 2026-08-26  
**GitHub:** `rodcordeiro/nero-people-crm` · board [Nero Scrum #14](https://github.com/users/rodcordeiro/projects/14)

## Problem Statement

Quero lembrar como colaborar com pessoas reais (papel, estilo, forças, fios abertos) sem transformar isso em fofoca, sem meter PII no Knowledge Repo e sem acoplar CRM ao Core do Nero. Hoje isso não existe no vault: não há pasta, template nem skill. O COG Second Brain mostra o formato, mas o produto Nero não pode absorvê-lo.

Na v0 o agente ainda escreve Markdown à mão. Na v1 quero um MCP do Pack responsável por registro, consulta e demais ações do CRM, sem criar tipo Person no Schema Nero.

## Solution

Um Pack fora do Core.

**v0:** skill `$people-crm` + template em branco + Vault corpus. Cada Profile tem Compiled Truth, Timeline append-only, Open Threads, Citation, Confidence e Tier visível. A skill só escreve com pedido explícito. Promotion de insight de processo (sem identificadores) vai ao Knowledge Repo via `$nero` após aceite deny-clear. Sem sidecar `people_*`.

**v1:** o mesmo Vault corpus passa a ser acedido por um MCP Pack (`people_*`: consulta, registro, recusa, relatório, preview de Promotion). A skill torna-se cliente desse MCP. Continua sem `KnowledgeNodeType` Person e sem tools `nero_*` de pessoa. Sidecar exige ADR próprio (consequência de ADR 0002), com evidência de que a v0 (Read + skill) já costurou.

Este git é o produto do Pack. Fichas reais ficam no vault. Remoto tratado como público.

## User Stories

1. As an operador do vault, I want a Pack People CRM fora do Core, so that posso usar perfis sem esperar a Fase 8 do Nero.
2. As an operador do vault, I want o Core a continuar funcionando sem este Pack, so that o motor imparcial não depende de CRM.
3. As an operador do vault, I want a skill `$people-crm` carregada só quando eu falar de pessoas/reuniões, so that o agente não assume CRM em toda conversa.
4. As an operador do vault, I want um template de perfil com Compiled Truth e Timeline, so that toda ficha nasça no mesmo formato.
5. As an operador do vault, I want perfis em Markdown no vault, so that PII não entre no Knowledge Repo.
6. As an operador do vault, I want nomes de arquivo estáveis ASCII (`firstname-lastname.md`), so that links e buscas resolvam.
7. As an operador do vault, I want criar um stub na primeira menção citável (nome, papel, uma linha), so that eu não invente um dossiê completo.
8. As an operador do vault, I want enriquecer para moderate após 3+ notas-fonte distintas citáveis, so that o perfil cresça com evidência.
9. As an operador do vault, I want perfil full só após reunião direta citável ou 8+ notas-fonte distintas, so that densidade, não entusiasmo, mande no detalhe.
10. As an operador do vault, I want a Timeline só append-only, so that o histórico não seja reescrito pela skill.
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
28. As an pack maintainer, I want skill e template canônicos neste git, so that o Pack seja clonável.
29. As an security reviewer, I want o git do Pack sem fichas reais nem path absoluto do vault, so that história git não vaze PII.
30. As an Nero agent, I want Promotion a recusar wikilinks e quasi-IDs, so that o Knowledge Repo não reidentifique a pessoa.
31. As an QA engineer, I want a costura de aceite ser o Markdown do perfil (e a recusa com arquivo inalterado), so that conversa do agente não passe por evidência.
32. As an operador, I want a v0 classificada como consumidor MCP, so that o playbook não invente servidor stdio agora.
33. As an operador do vault, I want um homônimo a pedir-me um discriminador curto, so that o slug não recorra a UUID.
34. As an operador do vault, I want o Tier visível no Profile, so that densidade de evidência seja auditável.
35. As an operador do vault, I want a skill a recusar apagar ou reescrever Timeline, so that retenção na v0 seja edição manual.
36. As an operador na v1, I want consultar Profiles via MCP (listar, obter, procurar), so that o agente não parseie o vault ad hoc.
37. As an operador na v1, I want registrar stub/append/Open Threads via MCP com os mesmos guardrails da skill, so that as duas superfícies não divirjam.
38. As an operador na v1, I want a skill a chamar o MCP em vez de duplicar I/O, so that o processo viva num sítio.
39. As an operador na v1, I want preview de Promotion via MCP ainda deny-clear e human-gated, so that o sidecar não auto-promova PII.
40. As an pack maintainer na v1, I want um ADR de sidecar antes de stdio existir, so that ADR 0002 não seja violado em silêncio.

## Implementation Decisions

### Seams (testar no ponto mais alto)

- **v0 — um seam:** o ficheiro Profile no Vault corpus (ou fixture sintética neste git). Existência, secções, Citation, Timeline append-only, Tier visível. Recusa = classe nomeada no chat **e** bytes inalterados (ADR 0004). Não Inspector, não `nero_admin_*` como oráculo.
- **v1 — seam novo, mesmo corpus:** contrato MCP `people_*` sobre o **mesmo** Vault corpus. Pass = tool result **e** bytes do Profile. Continua a não ser Schema Person. Só depois de ADR de sidecar e da costura v0.

### v0 — mapa de ações (skill)

| Ação | Faz | Não faz |
| --- | --- | --- |
| Resolver corpus | Lê path/convenção `people/` de config **não versionada** | Gravar path neste git ou no KR |
| Slug | ASCII `firstname-lastname.md` / `firstname.md`; colisão → humano escolhe discriminador | UUID no filename |
| Stub | Cria Profile: uma linha, Citation, Tier stub, pedido explícito + fonte citável | Dossiê na primeira menção |
| Append Timeline | Só append; Citation + Confidence | Reescrever ou apagar entradas |
| Compiled Truth | Atualiza o topo quando evidência muda o retrato | Copiar gossip “profissionalizado” |
| Open Threads | Claims incertos visíveis | Promover dúvida a fato |
| Propor Tier | stub / moderate / full no Profile (notas-fonte distintas; full precisa meeting citável ou 8+) | Inventar campos vazios; contar hits na mesma nota |
| Recusar | Gossip / sem fonte / PII íntimo / sem pedido / rewrite | Ledger `_people-crm-refuses.md` |
| Relatório de lote | Chat no mesmo turno; counts = diff; Open Threads à parte; recusas ≠ observações | Arquivo de lote no vault |
| Promotion preview | Diff deny-clear de **claim de processo**; utterance explícita | Extrair Compiled Truth; “ok”; silêncio = accept |
| Promotion commit | `$nero` **depois** do accept, sem wikilink/quasi-ID | `nero_register_*` no mesmo fôlego que o update da ficha |

### v1 — próximos passos (MCP Pack)

Requer **ADR novo** (sidecar sobre o vault). Evidência prévia: costura v0 no Markdown. Nomes de tools abaixo são proposta; o ADR trava o inventário.

| Grupo | Ações | Guardrail |
| --- | --- | --- |
| Consulta | listar / obter / procurar Profiles no vault | Só corpus configurado; sem vazar path absoluto no KR |
| Registro | stub / append Timeline / set Compiled Truth / Open Threads / propor Tier | Mesmas regras v0; pedido explícito continua na skill ou no argumento da tool |
| Recusa + relatório | writes que não passam o NEVER-list falham sem persistir; relatório bate com diff | Oracle continua a ser o ficheiro |
| Promotion | preview deny-clear; commit só após accept → `$nero` | Sem Person node; `isCompliant` ≠ people-DLP |
| Skill | passa a **cliente** do MCP | Não duplicar I/O Markdown na skill |

Não copiar `contracts.md` / stdio / Inspector de nero-code-graph como se o Pack fosse o Core. v1 pode ter stdio **deste Pack**; Core permanece sem CRM.

### Decisões já fechadas (grill)

- Pack complementar; Core independente. Template e skill canónicos neste git; cópia no vault não é produto (ADR 0005).
- Filename ASCII; sem UUID (ADR 0006). Fixtures sintéticas sim; biografia realista nunca.
- Promotion human-gated (ADR 0003). Capture Zone não é inbox de pessoas.
- Vault git, Content Factory, multi-vault, LGPD além de recusa de rewrite, Obsidian sync: fora de v0 e não bloqueiam v1 MCP.

## Testing Decisions

- Um bom teste observa o Markdown produzido ou recusado, não o raciocínio interno da skill.
- **v0 P0:** ficheiro Profile. Recusa = classe nomeada + hash inalterado.
- **v0 P1:** relatório de lote no mesmo turno; counts = diff.
- **v0 P3:** Core / Schema / `skills/nero/` intactos via filesystem/git — nunca MCP Nero como oráculo.
- Clusters: stub; enrich; refuse; promote; report + Core.
- Teste ético: cada bullet novo seria mostrável à pessoa.
- Sem suite automatizada obrigatória na v0; stitch = a nota. Fixtures placeholder neste git.
- **v1:** o seam sobe para a tool MCP **mais** o ficheiro. Inspector pode existir **neste Pack** depois do ADR; continua a não provar isolamento do Core.

## Out of Scope

- CRM inside `nero-core` / `skills/nero/`.
- Schema type Person, tools `nero_register_person`.
- `people_*` **na v0** (ADR 0002).
- Publication, Slack, Linear, GitHub, PostHog as required inputs.
- Automatic updates from transcripts.
- Core Fase 8 as a blocker for v0.
- Unifying profile files with Capture Zone.
- Copying nero-code-graph as if this Pack were Core.
- Content Factory, multi-vault, LGPD/retention beyond refuse-rewrite, Obsidian sync.

## Further Notes

Costura v0: Profile Markdown. v1 MCP só depois dessa costura e de ADR de sidecar. Q1–Q27 fechadas: [open-questions.md](./open-questions.md). Tracker: [#1](https://github.com/rodcordeiro/nero-people-crm/issues/1).
