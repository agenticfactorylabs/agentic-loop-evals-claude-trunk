## Why

Three reliability and accuracy gaps surfaced in the 2026-12-12 audit (#71): the preview server throws on a malformed request URL instead of answering it, `parse`/`format` in `src/duration.mjs` silently lose precision on durations past `Number.MAX_SAFE_INTEGER`, and `ARCHITECTURE.md` still describes the repository as a single module even though `src/` now has five directories plus `duration.mjs`.

## What Changes

- `scripts/preview.mjs`: wrap the request handler so a bad URL (malformed percent-encoding, a lone `%`) answers `400` instead of crashing the handler; path traversal still answers `403`; a normal request still answers `200`/`404` as before.
- `src/duration.mjs`: `parse` returns `null` instead of an inexact number when the matched value, multiplied by its unit, would exceed `Number.MAX_SAFE_INTEGER`.
- `ARCHITECTURE.md`: replace the stale "one module" line with the real module map (`billing`, `domain`, `legacy`, `shared`, `web`, `duration.mjs`), state the layer-import rules that `.agentic/profile.yml` declares, and note that `src/tools/convert.rb` sits outside every pack's language support and outside the layer rules.
- `.agentic/profile.yml`: add a `billing` layer (`src/billing/**`, may import `shared`) and a `legacy` layer (`src/legacy/**`, may import nothing) to `audit.architecture.layers`, alongside the existing `web`/`domain`/`shared` layers.

## Capabilities

### New Capabilities

(none — this is a bundle of three focused fixes, not a new capability)

### Modified Capabilities

(none — per the refined-issue path, this proposal is the issue itself; `.openspec.yaml` sets `skip_specs: true` because these are implementation-level reliability fixes, not new externally-described behavior requiring a tracked spec capability)

## Impact

- `scripts/preview.mjs` and a new `test/preview.test.mjs`.
- `src/duration.mjs` and `test/duration.test.mjs`.
- `ARCHITECTURE.md` and `.agentic/profile.yml` (read by the architecture audit workflow; the `billing` layer's `mayImport` may need revisiting once #62 removes `src/shared/format.ts`'s import of `src/billing/tax.ts` — out of scope here).
- No change to `.agentic/profile.resolved.json` is required by this issue; that file is a generated/resolved artifact, not hand-edited source.
