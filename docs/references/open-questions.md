# Open questions — People CRM

Grill frontier after 2026-08-26. Recommended answers come from [Supervisor](e074bfa1-36eb-48e2-b407-64e681b7e747), [Sentinel](41d2143f-e6b7-4e6b-b736-8c790a41c969), [Nyx](bd4c9656-ce3d-42ac-8fcc-2dbfd4694a5f) and [Alaric](333ee9f4-458f-4113-920d-c581888c5184). They are **not** closed until you confirm.

Reference: [spec-people-crm-pack.md](./spec-people-crm-pack.md)

---

## Closed this session

| ID | Decision |
| --- | --- |
| **Q1** | This git is the Pack product (skill + blank template + docs). Vault = corpus. Spec-only git would be a retreat to COG. Settled by “pack para o nero-core” + playbook/setup-matt. |

## Already closed (product / ADR)

| Decision | State |
| --- | --- |
| Complementary Pack; Core independent (nero-core ADR 0006) | Closed |
| No Person Schema type; no `nero_*` person tools | Closed |
| v0 = skill + template + vault Markdown | Closed |
| v0 without `people_*` sidecar | Closed (ADR 0002) |
| Profiles stay in the vault | Closed (ADR 0001) |
| Promotion human-gated via `$nero` | Closed (ADR 0003) |
| Domain `mcp` = consumer, not server | Closed |
| Skill loads only on people/meeting talk + explicit update | Closed |
| Timeline append-only; Compiled Truth mutable | Closed |
| Filename `firstname-lastname.md` | Closed (homonyms still open) |
| No automated suite in v0; stitch = the note | Closed |
| Issues on this Pack’s GitHub + Nero Scrum #14 | Closed |
| Pack may exist before Core Fase 8 | Closed |

---

## Frontier (round 1 — answer these)

❓ **Q2** - **Capture Zone é o inbox de pessoas?**: Quando a Fase 8 existir, unificamos ficha e Capture Zone para não ter dois inboxes?

➡️ **Não.** Capture Zone = Knowledge Repo, sem PII de ficha. Dois inboxes é o preço do Schema fechado. Rascunho de insight genérico na Capture Zone (depois) é outra pergunta; a ficha nunca entra.  
Dono: Alaric

❓ **Q3** - **O que atravessa a seam `$nero`?**: Na Promotion, o humano pode mandar (A) a ficha, (B) um bloco de Compiled Truth “anonimizado”, (C) Open Threads “operacionais” sem nome, (D) a Citation `[Source: [[nota]] | …]`, ou (E) só claim/padrão de processo sem identificadores nem quasi-IDs?

➡️ **E.** Compiled Truth é síntese sobre pessoa; anonimizar o nome em conjunto pequeno reidentifica. Open Threads da ficha ficam no vault. Wikilink é ponte. No KR: “evidência fica no vault”, sem `[[nota]]`, sem título de ficha.  
Dono: Sentinel

❓ **Q4** - **O aceite humano autoriza extrair da ficha?**: O operador diz “podes registar”; o agente monta `nero_register_*` a partir de Compiled Truth / Timeline / Open Threads.

➡️ **Não.** Aceite aplica-se a um diff já na deny-clear, visível antes do writer. Pedido vago (“regista o que aprendemos sobre o fulano”) = recusa. Silêncio ≠ accept.  
Dono: Sentinel

❓ **Q5** - **CONTEXT/spec podem gravar o path do vault?**: Ex. um path absoluto para o agente achar fichas.

➡️ **Não no git.** CONTEXT descreve o papel. Path local, se necessário, fica em config não versionada — e essa config não vai para o Knowledge Repo.  
Dono: Sentinel

❓ **Q6** - **`isCompliant` do Nero desbloqueia Promotion people-adjacent?**: Nota sem CPF/JWT mas com nome e juízo; scan verde + accept.

➡️ **Não.** Compliance Nero ≠ people-DLP. Item NEVER não entra no KR mesmo com scan verde e accept.  
Dono: Sentinel

❓ **Q7** - **Taxonomia de Tier no Knowledge Repo?**: Documentar stub / moderate / full no KR para outros Packs, vs só neste git.

➡️ MAY a taxonomia **sem instâncias**. NEVER “esta pessoa é Tier X”.  
Dono: Sentinel

❓ **Q8** - **Oracle da recusa**: Quando a skill recusa, o pass é (A) hash do perfil inalterado (ou arquivo ainda inexistente) + recusa nomeada no chat, (B) só o chat, ou (C) uma nota `_people-crm-refuses.md` no vault?

➡️ **A.** Chat sozinho é teatro. (C) cria segundo corpus e foge da v0.  
Dono: Nyx

❓ **Q9** - **Contagem de menções para Tier**: “3+” e “8+” contam (A) notas-fonte distintas com wikilink citável, (B) ocorrências do nome na mesma nota, (C) dias de calendário, ou (D) o humano declara o número?

➡️ **A.** Densidade = fontes cruzadas. (B) infla stub→full numa ata.  
Dono: Nyx

❓ **Q10** - **O que é reunião direta para full?**: (A) nota de meeting citável, (B) o operador dizer “tive reunião com X” no prompt sem nota, (C) A suficiente e B insuficiente sozinho.

➡️ **C com A suficiente.** Sem `[[nota]]` a frase no chat é recusar sem evidência.  
Dono: Nyx

❓ **Q11** - **Relatório de lote e prova de Core inalterado**: Relatório canônico (A) só chat, (B) arquivo de lote no vault, ou (C) chat + fail se as contagens não baterem com o diff? Evidência “Core sem CRM”: (A2) checklist git/filesystem, (B2) `nero_admin_validate`, ou (C2) confiança?

➡️ Relatório **C**. Core **A2**. Arquivo de lote no vault é PII extra. MCP como oráculo é fake green.  
Dono: Nyx

---

## Round 2 (blocked on Q1 — now unblocked)

Answer after round 1, or defer explicitly:

| ID | Question | Recommended |
| --- | --- | --- |
| **Q12** | Template só neste git, ou também cópia no vault (`06-templates`)? | Canônico neste git; cópia no vault é derivada, com risco de drift |
| **Q13** | Fixtures sintéticas neste git? | Sim, placeholders óbvios (`<firstname>-<lastname>.md`, `[[fixture-meeting]]`); **sem** biografia nem quasi-ID; fichas reais nunca |
| **Q14** | Homônimos, acentos, um só nome, apelido? | Frontier — precisa regra de slug + desambiguação; Sentinel recusa UUID no filename até haver colisão real |
| **Q15** | Campo visível de Tier no perfil? | Skill propõe; se o nome do nível for estigmatizante, fica só interno/spec |
| **Q16** | Formato UX do accept de Promotion? | Diff limpo visível; checkbox/utterance explícita; não “ok” genérico |
| **Q17** | Onde instala `$people-crm` no host? | Fonte neste git; install path do agente (`~/.agents/skills/people-crm` ou equivalente) — nunca `skills/nero/` |
| **Q18** | Path canônico no vault (`people/` vs outro)? | Convenção configurável, não hardcoded COG; path fora do git (Q5) |
| **Q19** | Pedido de apagar/anonimizar uma ficha vs Timeline append-only? | Política humana (tombstone / redacted append vs rewrite) — não implementar na v0 sem decisão |
| **Q20** | Git do vault (remote privado vs só local)? | Fora deste Pack; tratar vault como dado pessoal local |
| **Q21** | Idioma das fichas? | Operador decide; spec/skill em PT-BR + termos de glossário em inglês |
| **Q22** | Remote deste clone → `rodcordeiro/nero-people-crm`? | Sim (repo GH já existe, criado 2026-08-26); `origin` ainda não está neste working tree |

---

## Not asking yet

Content Factory relation; multi-vault; LGPD/retention beyond “profiles stay in vault”; Obsidian sync; whether the GH repo is treated as public (assume yes — no PII in git).
