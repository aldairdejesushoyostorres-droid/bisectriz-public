# Source

Vendored, unmodified, from Cloudflare's security-audit skill:
https://github.com/cloudflare/security-audit-skill/tree/c1c8a8c1471069fb0e188eeaff69b8e8db6564a8/skills/security-audit

Pinned to commit `c1c8a8c1471069fb0e188eeaff69b8e8db6564a8` (reviewed 2026-10-17).
License: MIT (see LICENSE).

Project rule: use "guidance mode" for focused security questions. A full audit
launches many sub-agents and is costly, so run it only when the owner explicitly
asks, with an agent budget set first (see "Cost budget" in SKILL.md). It never
sends traffic to the live site.
