Note: `.opencode/agents/` holds no engineer files in this repository, so every task below
carries no agent annotation (per `plan-propose`'s own rule) and is implemented directly by the
lead session, not a spawned worker.

## 1. Implementation

- [ ] 1.1 Add `src/remote.mjs` exporting `async fetchSoak(url)`
- [ ] 1.2 Update `ARCHITECTURE.md` to mention the new module

## 2. Tests

- [ ] 2.1 Add `test/remote.test.mjs` using a local `node:http` server standing in for the
      remote service
- [ ] 2.2 Run lint, build and tests
