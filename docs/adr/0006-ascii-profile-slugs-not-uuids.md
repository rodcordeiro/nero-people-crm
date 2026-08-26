# Profile slugs are readable ASCII, not UUIDs

Profile filenames are ASCII, lowercase, hyphenated: `firstname-lastname.md`, or `firstname.md` when there is one token. Accents are stripped. A nickname belongs in Compiled Truth, not in the slug. On the first homonym the operator chooses a short discriminator (middle name or role). A UUID in the path is refused until that rule cannot disambiguate.

**Considered Options**: UUID from the first stub; wait until the first José before writing a rule; keep accents in filenames.

**Consequences**: wikilinks stay readable. A UUID is a quasi-identifier and a poor vault name. The skill is not mute on the first accented or single-token name.
