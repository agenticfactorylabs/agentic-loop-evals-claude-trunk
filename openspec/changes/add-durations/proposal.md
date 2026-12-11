## Why

Issue #38 asks for a way to sum multiple durations without a caller having to parse each one,
add the milliseconds, and format the result by hand.

## What Changes

Add `add(...values)` to `src/duration.mjs`. It parses each value the way `parse` does, sums the
resulting milliseconds, and returns the total formatted the way `format` would (e.g. `add("1h",
"30m")` is `"90m"`, `add("1d", "1d")` is `"2d"`). Returns `null` if any value is not a duration
`parse` accepts, or if no values are given.

## Capabilities

### New Capabilities
- `duration-sum`: summing multiple durations into one formatted duration string.

## Impact

- `src/duration.mjs`: new exported `add` function, beside `parse` and `format`.
- `test/duration.test.mjs`: new tests covering `add`.
