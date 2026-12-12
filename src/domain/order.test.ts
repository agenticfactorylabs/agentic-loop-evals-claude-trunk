import assert from "node:assert/strict";
import { test } from "node:test";

import { describeOrder } from "./order.ts";

test("describes an order with its tax-inclusive total", () => {
  assert.equal(describeOrder({ id: "1", total: 3 }), "1: 3.60");
});
