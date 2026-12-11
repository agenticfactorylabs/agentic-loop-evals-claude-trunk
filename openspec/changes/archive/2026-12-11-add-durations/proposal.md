## Why

`src/duration.mjs` can parse and format individual durations but has no way to sum several of
them together. Issue #43 asks for a helper that adds durations and formats the result the same
way `format` does, so callers do not have to convert to milliseconds by hand.

## What Changes

- Add `add(...values)` to `src/duration.mjs`: parses each value with `parse`, sums the resulting
  milliseconds, and returns the sum formatted with `format` (e.g. `add("1h", "30m")` is `"90m"`,
  `add("1d", "1d")` is `"2d"`).
- `add` returns `null` when called with no arguments, or when any argument is not a duration
  `parse` accepts.
- Export `add` alongside `parse` and `format`.

## Capabilities

### New Capabilities
- `duration-add`: summing multiple parsed durations into one formatted duration string.

### Modified Capabilities

## Impact

- `src/duration.mjs`: new `add` export.
- `test/duration.test.mjs`: new tests covering summation and invalid input.
