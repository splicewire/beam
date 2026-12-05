---
'@splicewire/beam-ingest': minor
'@splicewire/beam-resources': minor
---

beam-ingest types against the public Beam projection instead of the private `@splicewire/_resources` bundle (fail-closed-guards 04).
- **beam-resources:** ships `types/ingest.d.ts`, the `IngestRunData` wire generated from laravel-beam's `Splicewire\Beam\Data\IngestRunData` (11 keys, `status` a string). Its contract check now requires it.
- **beam-ingest:** imports `IngestRunData` from `@splicewire/beam-resources/types/ingest` and drops its runtime `@splicewire/_resources` dependency, so installing it no longer needs GitHub access to a private repository. It peer-depends on `@splicewire/beam-resources`. That supersedes the `_resources` release pin the canonical JS repin note gives for beam-ingest. The import gate refuses `_resources` and `Splicewire.Tower` names, and `checks/public-resources.mjs` holds the manifest and projection to that.
