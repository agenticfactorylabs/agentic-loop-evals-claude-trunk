import assert from "node:assert/strict";
import { test } from "node:test";

import { formatTotal } from "./format.ts";

test("formats with two decimal places", () => {
  assert.equal(formatTotal(1), "1.00");
  assert.equal(formatTotal(3.456), "3.46");
});
