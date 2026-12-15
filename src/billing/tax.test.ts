import assert from "node:assert/strict";
import { test } from "node:test";

import { taxOn } from "./tax.ts";

test("applies the tax rate", () => {
  assert.equal(taxOn(10), 2);
  assert.equal(taxOn(0), 0);
});
