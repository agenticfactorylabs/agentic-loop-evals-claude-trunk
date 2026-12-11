# duration-sum Specification

## Purpose
Summing multiple duration strings into one, formatted the same way `format` would.
## Requirements
### Requirement: Sum durations into a formatted string
The system SHALL provide `add(...values)` that parses each value the way `parse` does, sums
their millisecond values, and returns the sum formatted the way `format` would.

#### Scenario: Summing durations in different units
- **WHEN** `add("1h", "30m")` is called
- **THEN** it returns `"90m"`

#### Scenario: Summing values that promote to a larger unit
- **WHEN** `add("1d", "1d")` is called
- **THEN** it returns `"2d"`

#### Scenario: Any value is not a duration `parse` accepts
- **WHEN** `add` is called with any argument `parse` would reject
- **THEN** it returns `null`

#### Scenario: No values given
- **WHEN** `add` is called with no arguments
- **THEN** it returns `null`

