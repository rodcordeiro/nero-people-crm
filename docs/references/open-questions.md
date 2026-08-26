# Open questions — People CRM

Grill 2026-08-26. Rounds 1–3 confirmed. **Frontier empty.** Shared understanding confirmed; implementation of `$people-crm` is a later session.

Reference: [spec-people-crm-pack.md](./spec-people-crm-pack.md)

---

## Closed this session

| ID | Decision |
| --- | --- |
| **Q1** | This git is the Pack product (skill + blank template + docs). Vault = corpus. |
| **Q2** | Capture Zone is **not** the people inbox. Two inboxes is the price of a closed Schema. |
| **Q3** | Promotion payload = process-level claim only. |
| **Q4** | Human accept does **not** authorize extraction from the profile. |
| **Q5** | Vault path is **not** in this git nor in the Knowledge Repo. |
| **Q6** | Nero `isCompliant` is **not** people-DLP. |
| **Q7** | Abstract Tier taxonomy MAY go to the KR. Instantiated Tier NEVER. |
| **Q8** | Refusal oracle = named class in chat **and** unchanged profile bytes. ADR 0004. |
| **Q9** | Mention counts are **distinct citable source notes**. |
| **Q10** | Direct meeting for full = citable meeting note, not a spoken claim. |
| **Q11** | Batch report must match the profile diff. Core-unchanged = git/filesystem. ADR 0004. |
| **Q12** | Blank template canonical **only** in this git. Vault copy is operator habit. ADR 0005. |
| **Q13** | Synthetic placeholder fixtures **yes**; realistic or real profiles **never**. ADR 0005. |
| **Q14** | ASCII slug; nickname in Compiled Truth; one token → `firstname.md`; homonym → short discriminator; no UUID. ADR 0006. |
| **Q15** | Tier is **visible** on the Profile as stub / moderate / full. |
| **Q16** | Promotion accept = deny-clear preview + explicit utterance that names it. Not “ok”. ADR 0003. |
| **Q17** | Source this git; install in the agent skills path; **never** `skills/nero/`. ADR 0005. |
| **Q18** | Vault folder convention is configurable and untracked (default suggested `people/`). |
| **Q19** | v0 skill **refuses** Timeline rewrite/delete; operator may edit the vault by hand. |
| **Q20** | Git of the vault is **outside** this Pack. |
| **Q21** | Operator chooses profile language; spec/skill PT-BR; glossary terms in English. |
| **Q22** | Fact: `origin` → `git@github.com:rodcordeiro/nero-people-crm.git` tracking `origin/main`. |
| **Q23** | Content Factory relation is **out of v0**. |
| **Q24** | Multi-vault is **out of v0**. |
| **Q25** | LGPD/retention beyond vault + refuse-rewrite is **out of v0**. Skill is not a DPO. |
| **Q26** | Obsidian sync is **out of v0**. Local Markdown; sync is operator habit. |
| **Q27** | Treat this Pack’s GitHub as **public** — zero PII in git. |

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
| Filename `firstname-lastname.md` | Closed (ADR 0006) |
| No automated suite in v0; stitch = the note | Closed (ADR 0004) |
| Issues on this Pack’s GitHub + Nero Scrum #14 | Closed |
| Pack may exist before Core Fase 8 | Closed |

---

## Frontier

Empty. v0 scope is the closed table above.
