# Slug

Filename = ASCII lowercase hyphenated. Strip accents (`José` → `jose`). One token → `firstname.md`. Nickname stays in Compiled Truth, not in the slug.

On first homonym (file exists and the operator means someone else): ask for a short discriminator (middle name or role) and append it (`firstname-lastname-role.md`). Do not use a UUID.

If the operator has not chosen a discriminator, refuse `homonym-needs-discriminator` and do not write.
