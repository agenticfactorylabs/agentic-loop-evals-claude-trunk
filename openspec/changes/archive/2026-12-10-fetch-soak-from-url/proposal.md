## Why

A soak value can live on a remote service instead of being passed in directly. There is no way
yet to read one over the network and turn it into the same duration value the rest of the app
already understands.

## What Changes

- Add `src/remote.mjs` exporting `async fetchSoak(url)`, which GETs `url` with the global
  `fetch`, expects a JSON body shaped `{ "soak": "5m" }`, and returns `parse(value)` from
  `src/duration.mjs`.
- Return `null` when the request fails (network error or non-ok response), the body is not
  valid JSON, or the `soak` value is not a duration `parse` accepts.

## Capabilities

### New Capabilities
- `remote-soak-fetch`: fetching a soak duration from a remote JSON endpoint.

### Modified Capabilities
(none)

## Impact

- New module `src/remote.mjs`, depending on `parse` from the existing `src/duration.mjs`.
- New test file exercising it against a local `node:http` server standing in for the real
  service, so the test suite needs no network access.
