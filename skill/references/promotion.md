# Promotion

Own turn, after any Profile write has already finished.

Payload: a **process** claim that stays true with the name removed. Abstract Tier taxonomy MAY. Instantiated Tier, Compiled Truth, Timeline, Open Threads, Citation wikilinks, quasi-IDs, and profile titles stay in the vault. Nero `isCompliant` is not people-DLP.

## Preview

Show this **before** any `nero_register_*`. Done when every field is `none` / process-only:

```markdown
## Promotion preview (deny-clear)
Claim: <process text>
Kind: pattern | snapshot | decision | business-rule
Identifiers: none
Wikilinks: none
Profile excerpts: none
To accept, say exactly: aceito este preview
```

If a field still points at a person → `promotion-not-deny-clear`. Rewrite the preview; the operator does not clean it.

## Accept

Done when the operator says **aceito este preview** (or names this preview). Then call existing `$nero` writers. Silence, “ok”, and “podes registar” → `promotion-no-accept`. Extract-from-Profile → `promotion-extract-profile`.
