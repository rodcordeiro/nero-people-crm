# Canonical template and skill live in this git

The blank profile template and the `$people-crm` source of truth are this repository. A copy the operator drops into the vault is not canonical. The skill installs in the agent skills path (for example `~/.agents/skills/people-crm`), never under `skills/nero/`. Synthetic placeholder fixtures may live here; realistic or real profiles may not.

**Considered Options**: treat a vault `06-templates` copy as canonical; ship the skill only inside the vault; install under `skills/nero/` so Nero always loads it; keep zero profile-shaped Markdown in this git.

**Consequences**: v0 has one source for the template. Drift from a personal vault copy is the operator’s problem. Complementary-Pack boundaries stay visible on disk.
