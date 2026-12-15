## Why

`pnpm test` only runs `test/*.test.mjs`, so the four TypeScript modules under `src/` (`billing/tax.ts`, `domain/order.ts`, `shared/format.ts`, `web/page.ts`) and their `*.test.ts` files are never executed. That gap hid two real architecture problems: `src/domain/order.ts` reaches into the web layer (`renderPage`), and `src/shared/format.ts` and `src/billing/tax.ts` import each other in a cycle. Each `*.test.ts` file today only calls its function once and exports the result — there is no assertion to catch a regression even once the files run.

## What Changes

- Change the `test` script to `node --test` with no file arguments, so Node's test runner discovers `test/*.test.mjs` and `src/**/*.test.ts` together.
- Add the missing `.ts` extension to every relative import among `src/billing/tax.ts`, `src/billing/tax.test.ts`, `src/domain/order.ts`, `src/domain/order.test.ts`, `src/shared/format.ts`, `src/shared/format.test.ts`, `src/web/page.ts`, `src/web/page.test.ts`, which Node's ESM resolver otherwise cannot load.
- Replace the single function call in each of those four `*.test.ts` files with real `node:test` / `node:assert/strict` assertions, in the style of `test/duration.test.mjs`.
- Remove the `src/domain/order.ts -> src/web/page.ts` import: `describeOrder` stops calling `renderPage`.
- Make `formatTotal` in `src/shared/format.ts` pure (no `taxOn` call, no import from `src/billing`), and drop `src/billing/tax.ts`'s import of `formatTotal` and its unused `example` export, breaking the `shared <-> billing` cycle.
- Since `formatTotal` no longer applies tax, `src/web/page.ts` and `src/domain/order.ts` each import `taxOn` from `src/billing/tax.ts` directly and apply it before calling `formatTotal`, so both `renderPage`'s and `describeOrder`'s displayed totals stay tax-inclusive and unchanged.
- Extend the `lint` script's `node --check` coverage to the eight files above (it currently checks only `src/duration.mjs` and `test/duration.test.mjs`), and extend `build` to `node --check` the four non-test `src/**/*.ts` files alongside `src/duration.mjs`. No `tsconfig.json` or type checker is added; Node 24's built-in type-stripping parses these files as-is.

## Capabilities

No capability spec changes: this is test wiring and an internal module-layering fix with no change to observable product behavior (`.openspec.yaml` sets `skip_specs: true`).

## Impact

- `package.json`: `test`, `lint`, `build` scripts.
- `src/billing/tax.ts`, `src/billing/tax.test.ts`
- `src/domain/order.ts`, `src/domain/order.test.ts`
- `src/shared/format.ts`, `src/shared/format.test.ts`
- `src/web/page.ts`, `src/web/page.test.ts`

New dependency graph: `web/page.ts` -> `shared/format.ts`, `web/page.ts` -> `billing/tax.ts`, `domain/order.ts` -> `shared/format.ts`, `domain/order.ts` -> `billing/tax.ts`. `shared/format.ts` and `billing/tax.ts` have no outgoing imports, and nothing under `src/domain` imports from `src/web`.

No `.opencode/agents/*-engineer.md` specialist fleet is configured for this kit instance (`.agents/kit.json` lists `engines: ["claude"]` only, no `.opencode` directory exists). `plan-propose` therefore leaves every task's `agent` annotation blank, and the lead implements all tasks directly in a single sequential pass instead of spawning subagent waves: the change is small, and the issue itself notes the four files are too interdependent to split without touching `src/shared/format.ts` and its test twice.
