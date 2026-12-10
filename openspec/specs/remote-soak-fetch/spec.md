# remote-soak-fetch Specification

## Purpose
Lets a caller read a soak duration from a remote JSON endpoint instead of only from a local
value, returning the same parsed duration the rest of the app already works with.
## Requirements
### Requirement: Fetch a soak duration from a URL
The system SHALL expose an async function that GETs a URL, reads a JSON body shaped
`{ "soak": <value> }`, and returns the parsed duration for `<value>`.

#### Scenario: Valid soak value
- **WHEN** the URL responds with a JSON body `{ "soak": "5m" }`
- **THEN** the function resolves to the duration `parse("5m")` returns

### Requirement: Fail safe on an unusable response
The system SHALL resolve to `null`, never reject, when the response cannot be turned into a
duration.

#### Scenario: Request fails
- **WHEN** the GET request errors or the response is not ok
- **THEN** the function resolves to `null`

#### Scenario: Body is not JSON
- **WHEN** the response body cannot be parsed as JSON
- **THEN** the function resolves to `null`

#### Scenario: Soak value is not a duration
- **WHEN** the parsed JSON's `soak` value is not a string a duration parser accepts
- **THEN** the function resolves to `null`

