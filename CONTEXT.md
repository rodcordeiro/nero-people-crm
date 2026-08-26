# People CRM

Pack complementar do nero-core for progressive profiles of people you work with. Compiled Truth and Timeline live in the vault; the Core stays shippable with zero Packs.

## Language

**Pack**:
Optional complementary product (skill + template + user corpus) outside canonical Nero. The Core does not depend on any Pack.
_Avoid_: plugin, Core feature, `skills/nero/` Domain Skill

**Compiled Truth**:
Current best understanding of a person, at the top of the profile. Updated when new evidence changes the picture.
_Avoid_: dossier, biography, summary that replaces Timeline

**Timeline**:
Append-only reverse-chronological history of cited observations. Past entries are never rewritten.
_Avoid_: changelog rewrite, activity feed, git log of the Pack repo

**Tier**:
Density of evidence for a profile: stub (1 mention) → moderate (3+ cross-source mentions) → full (direct meeting or 8+ mentions). The skill proposes the Tier; it does not invent empty fields.
_Avoid_: COG 3/2/1 as primary names; “complete profile” on first mention

**Open Threads**:
Visible uncertain claims. Doubt stays here instead of becoming fact in Compiled Truth.
_Avoid_: gossip queue, private notes, backlog of judgments

**Citation**:
Every claim carries `[Source: [[note]] | date | confidence]`. Without a citable source, the skill does not persist the claim.
_Avoid_: “the model remembers”, unsourced inference

**Confidence**:
`high` (direct observation or explicit statement), `medium` (pattern across sources), `low` (single or secondhand). Pack convention on the vault profile until Core primitives exist; then alignment is only on promoted Knowledge Repo artifacts, never on the profile itself.
_Avoid_: mixing inference into high; using Confidence to excuse gossip

**Promotion**:
Human-gated proposal of a non-PII collaboration insight to the Knowledge Repo via `$nero`. The profile never becomes a Schema type or `nero_*` person tool.
_Avoid_: registering a person, copying Compiled Truth, auto-`nero_register_*`

**Vault corpus**:
Markdown profiles and their source notes in the operator’s vault. This is the operational truth for people.
_Avoid_: Knowledge Repo as home for profiles; packing real profiles into this git repo

**Capture Zone**:
Generic Nero primitive (inbox in the Knowledge Repo) consumed when it exists. It is not the people inbox and does not hold profiles.
_Avoid_: unifying profile files with Capture Zone

**`$people-crm`**:
Pack skill, loaded when the operator talks about people or meetings and asks for an update. Not a Domain Skill inside `skills/nero/`.
_Avoid_: always-on CRM; `brief-people-updater` as the product name
