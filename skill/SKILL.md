---
name: people-crm
description: Profiles in the operator vault (Compiled Truth, Timeline, Open Threads, Tier). Load when the operator names a person, a meeting, or a 1:1; asks to update a Profile; or asks to promote a process insight.
---

# People CRM

## 1. Branch

Pick one. Done when the branch is named in the turn.

- **brief** — how to work with X, no write asked → read the Profile if it exists; stop
- **write** — explicit create/update → §2
- **promote** — process insight to the Knowledge Repo → [promotion](references/promotion.md)

## 2. Gate

On **write**, apply every class in [refusals](references/refusals.md). Done when: `Recusa people-crm: <classe>. Profile inalterado.` **and** Profile bytes unchanged (or file still absent) — or every class passed.

## 3. Corpus

Find `people-crm.local.json` (workspace root, then skill dir, then this pack). Fields: `corpusRoot`, `corpusRel` (default `people`). Missing file → ask for `corpusRoot`, write the json locally ([install](install.md)), stop the write.

Done when: `corpusRoot` and `corpusRel` are known. Write waits until the local json exists.

## 4. Slug

[slug](references/slug.md). Done when: ASCII slug chosen and `{corpusRoot}/{corpusRel}/{slug}.md` is the target, or `homonym-needs-discriminator` with no write.

## 5. Stub or enrich

**Stub** (file absent): one Compiled Truth line, one Timeline bullet, each with Citation, **Tier:** `stub`. Shape = [template](references/template.md).

**Enrich** (file exists): append Timeline (prior bytes identical); mutate Compiled Truth only with cited claims; Open Threads for uncertainty; set **Tier** from distinct citable `[[note]]`s on the file — `stub` 1, `moderate` 3+, `full` a meeting note or 8+. A spoken meeting without `[[note]]` stays off the file.

Done when: `node scripts/stitch_profile.mjs <path>` prints `PASS`. Enrich also: Timeline prefix byte-identical to the pre-write file.

## 6. Report

Same turn as the write. Shape and counts: [report](references/report.md). Done when: numbers match the Profile diff.
