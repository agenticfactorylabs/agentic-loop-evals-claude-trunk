## Why

A reviewer opening the duration page via `pnpm run preview` has no way to tell how fresh the
build is without digging through git log or CI output. Showing the build date in the footer
lets them tell at a glance.

## What Changes

- Add a pure `formatBuildDate(date)` function (new `src/build-date.mjs`) that formats a `Date`
  as `DD/MM/YYYY` using UTC fields, zero-padded.
- Add a pure HTML-rewriting function (same module) that takes a template string and a date and
  returns a new string with the footer's placeholder replaced by `"Built DD/MM/YYYY"`.
- Add a small build script (`scripts/build.mjs`) that reads `public/index.html`, rewrites it
  with `formatBuildDate(new Date())`, and writes it back.
- Extend `public/index.html` with a `<footer>` placeholder (`"Built --/--/----"`), right-aligned
  and styled as small/muted text, as the last child of `<body>`.
- Extend `package.json`'s `build` script to run the new build step after the existing syntax
  check.
- Add unit tests (`test/build-date.test.mjs`) for both pure functions using a fixed date.
- Extend `verification/home/verification-plan.md`'s `expect` list to also check for `"Built"`
  text on the home page.

## Capabilities

### New Capabilities

(none — this is pure tooling/UI output, no spec-level behavior contract beyond what the
acceptance criteria already describe as implementation)

### Modified Capabilities

(none)

## Impact

- `src/build-date.mjs` (new)
- `test/build-date.test.mjs` (new)
- `scripts/build.mjs` (new)
- `public/index.html` (modified)
- `package.json` (modified: `build` script)
- `verification/home/verification-plan.md` (modified)
