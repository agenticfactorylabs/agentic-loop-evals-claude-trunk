import assert from "node:assert/strict";
import { test } from "node:test";

import { renderPage } from "./page.ts";

test("renders the tax-inclusive total", () => {
  assert.equal(renderPage({ id: "1", total: 3 }), "<p>3.60</p>");
});
