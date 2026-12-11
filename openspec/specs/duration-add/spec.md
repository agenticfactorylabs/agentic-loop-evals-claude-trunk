# duration-add Specification

## Purpose
Lets callers combine several durations into a single total without converting to milliseconds
by hand, reusing the same textual duration format the module already parses and formats.
## Requirements
### Requirement: Sum parsed durations
The system SHALL provide `add(...values)`, which parses each value the same way `parse` does,
sums the resulting millisecond values, and returns the sum formatted the same way `format` does.

#### Scenario: Summing two durations in different units
- **WHEN** `add("1h", "30m")` is called
- **THEN** it returns `"90m"`

#### Scenario: Summing durations that roll up to a larger unit
- **WHEN** `add("1d", "1d")` is called
- **THEN** it returns `"2d"`

### Requirement: Reject invalid or empty input
The system SHALL return `null` from `add` when called with no arguments, or when any argument is
not a duration `parse` accepts.

#### Scenario: No arguments
- **WHEN** `add()` is called
- **THEN** it returns `null`

#### Scenario: One argument is not a parseable duration
- **WHEN** `add("1h", "nope")` is called
- **THEN** it returns `null`

