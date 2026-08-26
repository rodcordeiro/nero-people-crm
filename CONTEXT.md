# People CRM

Pack complementar do nero-core for progressive profiles of people you work with. Compiled Truth and Timeline live in the vault; the Core stays shippable with zero Packs.

## Language

**Pack**:
Optional complementary product (skill + template + user corpus) outside canonical Nero. The Core does not depend on any Pack.
_Avoid_: plugin, Core feature, `skills/nero/` Domain Skill

**Profile**:
The Markdown person note in the vault. Filename is an ASCII hyphenated slug (`firstname-lastname.md`, or `firstname.md` for one token). On first homonym the operator appends a short discriminator; nickname stays in Compiled Truth. Body language is the operator’s.
_Avoid_: UUID in the filename; packing a real profile into this git

**Compiled Truth**:
Current best understanding of a person, at the top of the profile. Updated when new evidence changes the picture.
_Avoid_: dossier, biography, summary that replaces Timeline

**Timeline**:
Append-only reverse-chronological history of cited observations. The skill never rewrites or deletes past entries; the operator may edit the vault by hand.
_Avoid_: changelog rewrite; skill-performed erase/anonymize; activity feed; git log of the Pack repo

**Tier**:
Density of evidence from distinct citable source notes: stub (1) → moderate (3+) → full (a citable meeting note, or 8+). Written on the Profile as those names. The skill proposes the Tier; it does not invent empty fields.
_Avoid_: COG 3/2/1 as primary names; counting name hits in one note; treating a chat “I met them” as a meeting

**Open Threads**:
Visible uncertain claims. Doubt stays here instead of becoming fact in Compiled Truth.
_Avoid_: gossip queue, private notes, backlog of judgments

**Citation**:
Every claim carries `[Source: [[note]] | date | confidence]`. Without a citable source, the skill does not persist the claim. Citations stay on the vault profile.
_Avoid_: “the model remembers”, unsourced inference, copying `[[note]]` into the Knowledge Repo

**Confidence**:
`high` (direct observation or explicit statement), `medium` (pattern across sources), `low` (single or secondhand). Pack convention on the vault profile until Core primitives exist; then alignment is only on promoted Knowledge Repo artifacts, never on the profile itself.
_Avoid_: mixing inference into high; using Confidence to excuse gossip

**Promotion**:
Human-gated proposal of a process-level, non-identifying collaboration insight to the Knowledge Repo via `$nero`. The profile never becomes a Schema type or `nero_*` person tool.
_Avoid_: registering a person; copying Compiled Truth, Timeline, Open Threads, or Citation; auto-`nero_register_*`; treating `isCompliant` as people-DLP; promoting an instantiated Tier

**Deny-clear**:
A Promotion preview that already contains no NEVER-list items before the operator sees it. Accept is an explicit utterance that names that preview; silence is not accept.
_Avoid_: dirty diff for the human to clean; “ok”; “you may register”

**Quasi-identifier**:
A detail that still points at a person after the name is stripped (wikilink, unique role in a small set, 1:1 quote, vault path).
_Avoid_: “anonymized therefore safe”

**Vault corpus**:
Markdown profiles and their source notes in the operator’s vault. This is the operational truth for people. Folder convention (default `people/`) and filesystem path live in untracked config. Whether the vault is a git repo is outside this Pack.
_Avoid_: Knowledge Repo as home for profiles; packing real profiles into this git repo; committing the vault path; hardcoding `people/` in the Pack git

**Capture Zone**:
Generic Nero primitive (inbox in the Knowledge Repo) consumed when it exists. It is not the people inbox; two inboxes is intentional.
_Avoid_: unifying profile files with Capture Zone

**`$people-crm`**:
Pack skill whose source is this git and whose install path is the agent’s skills directory. Loaded when the operator talks about people or meetings and asks for an update. The blank template is canonical here; a vault copy is the operator’s habit, not the product.
_Avoid_: always-on CRM; `brief-people-updater` as the product name; installing under `skills/nero/`
