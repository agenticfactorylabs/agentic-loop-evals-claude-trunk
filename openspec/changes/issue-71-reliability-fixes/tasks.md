## 1. Preview server survives malformed URLs

- [ ] 1.1 Wrap the whole async request handler body in `scripts/preview.mjs` in a try/catch (not only the `decodeURIComponent` call) so any decode or lookup failure answers `400` instead of throwing; keep the existing `403` (traversal) and `404` (missing file) behavior. <!-- agent: , tier: fast, depends_on: [], touches: [scripts/preview.mjs] -->
- [ ] 1.2 Add `test/preview.test.mjs` (picked up by the existing `node --test test/*.test.mjs` glob) that starts `server()` on port 0 and covers: `GET /%E0%A4%A` → 400 and the process stays up; a following `GET /` → 200 with `public/index.html`'s contents; `GET /..%2f..%2fpackage.json` → 403; `GET /%` → 400. <!-- agent: , tier: fast, depends_on: [1.1], touches: [test/preview.test.mjs] -->

## 2. `parse`/`format` refuse durations they cannot represent exactly

- [ ] 2.1 In `src/duration.mjs`, make `parse` return `null` when the matched number multiplied by `UNITS[unit]` would exceed `Number.MAX_SAFE_INTEGER` (covers both `parse("9007199254740993s")` and `parse("99999999999999999999s")`), while `parse("9007199254740s")` still returns `9007199254740000`. <!-- agent: , tier: fast, depends_on: [], touches: [src/duration.mjs] -->
- [ ] 2.2 Add tests to `test/duration.test.mjs` for: `parse("9007199254740993s")` → `null`; `parse("99999999999999999999s")` → `null`; `format(parse("9007199254740s"))` → `"9007199254740s"`. <!-- agent: , tier: fast, depends_on: [2.1], touches: [test/duration.test.mjs] -->

## 3. Architecture doc and audit config describe the real repository

- [ ] 3.1 Rewrite `ARCHITECTURE.md` to name the real modules under `src/` (`billing`, `domain`, `legacy`, `shared`, `web`, `duration.mjs`) each with a one-line purpose, remove the "One module" sentence, state the layer-import rules matching `.agentic/profile.yml` (`web` → `domain`/`shared`; `domain` → `shared`; `billing` → `shared`; `shared`/`legacy` → nothing), and note that `src/tools/convert.rb` is outside every pack's language support and outside the layer rules. <!-- agent: , tier: fast, depends_on: [], touches: [ARCHITECTURE.md] -->
- [ ] 3.2 In `.agentic/profile.yml` under `audit.architecture.layers`, add a `billing` layer (`paths: ["src/billing/**"]`, `mayImport: ["shared"]`) and a `legacy` layer (`paths: ["src/legacy/**"]`, `mayImport: []`), alongside the existing `web`/`domain`/`shared` entries. <!-- agent: , tier: fast, depends_on: [], touches: [.agentic/profile.yml] -->
