import assert from "node:assert/strict";
import { test } from "node:test";

import { formatBuildDate, withBuildDate } from "../src/build-date.mjs";

test("formats a fixed date as DD/MM/YYYY", () => {
  assert.equal(formatBuildDate(new Date(Date.UTC(2026, 2, 5))), "05/03/2026");
});

test("zero-pads single-digit day and month", () => {
  assert.equal(formatBuildDate(new Date(Date.UTC(2026, 0, 1))), "01/01/2026");
});

test("reads UTC fields, not local time", () => {
  assert.equal(formatBuildDate(new Date(Date.UTC(2026, 11, 31, 23, 59))), "31/12/2026");
});

test("replaces the footer placeholder with the built date", () => {
  const html = "<footer>Built --/--/----</footer>";
  const date = new Date(Date.UTC(2026, 2, 5));
  assert.equal(withBuildDate(html, date), "<footer>Built 05/03/2026</footer>");
});
