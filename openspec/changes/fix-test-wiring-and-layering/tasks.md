## 1. Fix the import cycle and the domain/web layering

- [ ] 1.1 Make `formatTotal` in `src/shared/format.ts` pure: drop the `taxOn` import and call, format its input only <!-- agent: , depends_on: [], touches: [src/shared/format.ts] -->
- [ ] 1.2 Drop `src/billing/tax.ts`'s import of `formatTotal` and its unused `example` export; `taxOn` is unchanged <!-- agent: , depends_on: [], touches: [src/billing/tax.ts] -->
- [ ] 1.3 Remove `src/domain/order.ts`'s import of `renderPage` and its usage; `describeOrder` imports `taxOn` from `src/billing/tax.ts` and applies it before calling `formatTotal` so its displayed total stays tax-inclusive <!-- agent: , depends_on: [1.1,1.2], touches: [src/domain/order.ts] -->
- [ ] 1.4 `src/web/page.ts` imports `taxOn` from `src/billing/tax.ts` and applies it before calling `formatTotal` so `renderPage`'s rendered price stays unchanged <!-- agent: , depends_on: [1.1,1.2], touches: [src/web/page.ts] -->

## 2. Add explicit `.ts` extensions to relative imports

- [ ] 2.1 Add the `.ts` extension to every relative import in `src/billing/tax.ts`, `src/billing/tax.test.ts`, `src/domain/order.ts`, `src/domain/order.test.ts`, `src/shared/format.ts`, `src/shared/format.test.ts`, `src/web/page.ts`, `src/web/page.test.ts` <!-- agent: , depends_on: [1.1,1.2,1.3,1.4], touches: [src/billing/tax.ts, src/billing/tax.test.ts, src/domain/order.ts, src/domain/order.test.ts, src/shared/format.ts, src/shared/format.test.ts, src/web/page.ts, src/web/page.test.ts] -->

## 3. Replace each `*.test.ts` file's single call with real assertions

- [ ] 3.1 `src/billing/tax.test.ts`: assert `taxOn(10)` equals `2`, using `node:test` / `node:assert/strict` in the style of `test/duration.test.mjs` <!-- agent: , depends_on: [2.1], touches: [src/billing/tax.test.ts] -->
- [ ] 3.2 `src/shared/format.test.ts`: assert `formatTotal`'s pure, two-decimal output <!-- agent: , depends_on: [2.1], touches: [src/shared/format.test.ts] -->
- [ ] 3.3 `src/web/page.test.ts`: assert `renderPage`'s tax-inclusive rendered output <!-- agent: , depends_on: [2.1], touches: [src/web/page.test.ts] -->
- [ ] 3.4 `src/domain/order.test.ts`: assert `describeOrder`'s new, web-free, tax-inclusive output <!-- agent: , depends_on: [2.1], touches: [src/domain/order.test.ts] -->

## 4. Wire the test runner and lint/build coverage

- [ ] 4.1 Change `package.json`'s `test` script to `node --test` (no file arguments) so it discovers `test/*.test.mjs` and `src/**/*.test.ts` together <!-- agent: , depends_on: [], touches: [package.json] -->
- [ ] 4.2 Extend `package.json`'s `lint` script to `node --check` the eight files from task 2.1 alongside the existing two, and extend `build` to `node --check` the four non-test `src/**/*.ts` files alongside `src/duration.mjs` <!-- agent: , depends_on: [], touches: [package.json] -->

## 5. Verify

- [ ] 5.1 Run `pnpm run lint`, `pnpm run build`, and `pnpm test`; confirm all pass, including a deliberate `taxOn` break-then-revert to confirm the suite actually fails on a wrong assertion <!-- agent: , depends_on: [1.1,1.2,1.3,1.4,2.1,3.1,3.2,3.3,3.4,4.1,4.2], touches: [] -->
