# Architecture

`src/duration.mjs` parses and formats durations. `src/build-date.mjs` formats the build date and
stamps it into `public/index.html`'s footer; `scripts/build.mjs` runs it as part of `pnpm run
build`. Tests live under `test/`.
