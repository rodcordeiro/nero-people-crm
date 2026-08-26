# Promotion

Não no mesmo fôlego que um write de Profile.

O payload é um claim de **processo** que continua verdadeiro sem o nome. Sem identificadores, quasi-IDs, `[[wikilink]]`, título de ficha, Compiled Truth, Timeline, Open Threads, ou Tier instanciado. Taxonomia abstrata de Tier MAY. `isCompliant` Nero não é people-DLP.

## Preview

Mostrar **antes** de qualquer `nero_register_*`:

```markdown
## Promotion preview (deny-clear)
Claim: <texto sem identificadores>
Kind: pattern | snapshot | decision | business-rule
Identifiers: none
Wikilinks: none
Profile excerpts: none
To accept, say exactly: aceito este preview
```

Se o preview ainda não está deny-clear → `promotion-not-deny-clear`. Não mostrar um diff sujo para o humano limpar.

## Accept

Só a utterance **aceito este preview** (ou equivalente que nomeie este preview). Silêncio ≠ accept. “ok” / “podes registar” → `promotion-no-accept`. Pedido para extrair da ficha → `promotion-extract-profile`.

Depois do accept: chamar tools `$nero` já existentes. Não criar Person. Não pôr `links:` para um humano.
