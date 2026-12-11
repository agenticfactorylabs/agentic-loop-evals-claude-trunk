import assert from "node:assert/strict";
import { test } from "node:test";

import { add, format, parse } from "../src/duration.mjs";

test("parses each unit", () => {
  assert.equal(parse("30s"), 30_000);
  assert.equal(parse("5m"), 300_000);
  assert.equal(parse("2h"), 7_200_000);
  assert.equal(parse("1d"), 86_400_000);
  assert.equal(parse("2w"), 1_209_600_000);
});

test("refuses anything else", () => {
  assert.equal(parse("5"), null);
  assert.equal(parse("0m"), null);
  assert.equal(parse("5 m"), null);
  assert.equal(parse("1x"), null);
});

test("formats in the largest unit that divides exactly", () => {
  assert.equal(format(300_000), "5m");
  assert.equal(format(90_000), "90s");
  assert.equal(format(86_400_000), "1d");
  assert.equal(format(1_209_600_000), "2w");
});

test("prefers weeks over days when a value divides exactly", () => {
  assert.equal(format(parse("14d")), "2w");
  assert.equal(format(parse("10d")), "10d");
});

test("round-trips everything it parses", () => {
  for (const value of ["45s", "5m", "90m", "2h", "3d", "2w"]) assert.equal(format(parse(value)), value);
});

test("sums durations in different units", () => {
  assert.equal(add("1h", "30m"), "90m");
});

test("sums durations that roll up to a larger unit", () => {
  assert.equal(add("1d", "1d"), "2d");
});

test("add refuses no arguments or an invalid value", () => {
  assert.equal(add(), null);
  assert.equal(add("1h", "nope"), null);
});
