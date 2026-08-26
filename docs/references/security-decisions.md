# Security decisions — People CRM

Sentinel, desenho (sem código). Detalhe operacional: `.agents/references/security.md`.

## Postura v0

Vault-only. Sem MCP `people_*`. Um depósito de identidade (vault), escrita só com pedido explícito, Promotion nunca automática.

## NEVER (não sai do vault; não entra neste git; não entra no Knowledge Repo)

Identificadores e quasi-IDs; saúde/família/dinheiro/legal; gossip/juízo/motivação; Compiled Truth / Timeline / Open Threads / Tier instanciado; quotes de 1:1/DM; `links:` ou path que apontem a um humano; wikilink de Citation; path absoluto de vault; fichas reais.

Teste: se um leitor do KR ainda aponta para uma pessoa, não é insight não-PII.

## MAY promover (após aceite sobre diff limpo)

Como o Pack funciona; decisões de produto; taxonomia **abstrata** de Tier; regra `high|medium|low` da skill; engenharia do Pack. Padrão de processo que continua verdadeiro sem o nome.

Regra prática: se o insight deixa de ser útil ao tirar o nome, é PII.

## Guardrails da skill

1. Escreve só no path do Pack no vault, só após pedido explícito.
2. Usa só fontes do turno e do vault; sem fonte citável, não persiste.
3. Timeline append-only; Compiled Truth só com claims citados.
4. Teste ético antes de gravar: mostrável à pessoa?
5. Segredos em notas de reunião: avisar o humano; não copiar para o perfil.
6. Não chama `$nero` no mesmo fôlego da atualização de perfil.

## `isCompliant`

Scan Nero não é people-DLP. Accept humano não é waiver da NEVER-list. `data_class: internal` continua pesquisável por qualquer agente com MCP.

## Git deste Pack

Desenhar o remoto como **público** (Q27). Primeiro commit com ficha real, “exemplo realista”, username em path, ou `[[pessoa]]` = incidente. História git não apaga leak.
