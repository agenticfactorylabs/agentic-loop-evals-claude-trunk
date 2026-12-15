# Architecture

`src/` holds six modules:

- `duration.mjs`: parses and formats the loop's own soak-interval durations (`5m`, `2h`, `1d`), tested under `test/`.
- `shared`: formatting helpers shared by the other TypeScript modules.
- `domain`: order domain logic.
- `web`: page rendering.
- `billing`: tax calculation.
- `legacy`: an older module kept around but not built on by anything else.

`src/tools/convert.rb` sits outside this module map: it is written in Ruby, a language no pack in this profile's stack reads, so it is also outside the layer rules below.

## Layer rules

`.agentic/profile.yml` (`audit.architecture.layers`) declares which module may import which:

- `web` may import `domain` and `shared`.
- `domain` may import `shared`.
- `billing` may import `shared`.
- `shared` may import nothing.
- `legacy` may import nothing.

The architecture audit enforces these rules against the actual imports under `src/`.
