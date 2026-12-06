---
'@splicewire/beam-calendar': minor
'@splicewire/beam-ingest': minor
---

beam-calendar and beam-ingest peer-depend on `@splicewire/beam-resources` at `>=0.11.0` (was `>=0.5.0` and `*`). 0.11.0 is the first release that ships `types/cell.d.ts`, `types/calendar.d.ts` and `types/ingest.d.ts`, the public projection they type against (fail-closed-guards 04).
