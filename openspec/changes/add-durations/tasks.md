## 1. Implementation

- [ ] 1.1 Add `add(...values)` to `src/duration.mjs`: parse each value, sum the milliseconds, and format the result; return `null` for no arguments or any unparseable value <!-- agent: , depends_on: [], touches: [src/duration.mjs] -->

## 2. Tests

- [ ] 2.1 Add tests in `test/duration.test.mjs` covering summation across units, roll-up to a larger unit, no arguments, and an invalid value <!-- agent: , depends_on: [1.1], touches: [test/duration.test.mjs] -->
