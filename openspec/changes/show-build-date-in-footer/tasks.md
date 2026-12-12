# Tasks

- [ ] 1. Implement `src/build-date.mjs` exporting `formatBuildDate(date)` (UTC `DD/MM/YYYY`, zero-padded) and a pure HTML-rewriting function that takes a template string and a date and returns the string with the footer placeholder replaced by `"Built DD/MM/YYYY"` <!-- agent: , depends_on: [], touches: [src/build-date.mjs] -->
- [ ] 2. Add `test/build-date.test.mjs` with `node:test`/`assert.equal` unit tests for both functions using a fixed date (e.g. `new Date(Date.UTC(2026, 2, 5))` -> `"05/03/2026"`), including the single-digit day/month edge case <!-- agent: , depends_on: [1], touches: [test/build-date.test.mjs] -->
- [ ] 3. Add a `<footer>` placeholder to `public/index.html` as the last child of `<body>`, right-aligned and styled as small/muted text, reading `"Built --/--/----"` <!-- agent: , depends_on: [], touches: [public/index.html] -->
- [ ] 4. Add `scripts/build.mjs` that reads `public/index.html`, rewrites the footer using `formatBuildDate(new Date())`, and writes the result back; extend the `build` script in `package.json` to run it after the existing syntax check <!-- agent: , depends_on: [1,3], touches: [scripts/build.mjs, package.json] -->
- [ ] 5. Extend `verification/home/verification-plan.md`'s `expect` list to also check for `"Built"` text on the home page <!-- agent: , depends_on: [3], touches: [verification/home/verification-plan.md] -->
