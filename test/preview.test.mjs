import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { after, before, test } from "node:test";

import { server } from "../scripts/preview.mjs";

const indexHtml = await readFile(fileURLToPath(new URL("../public/index.html", import.meta.url)), "utf8");

let instance;
let base;

before(async () => {
  instance = server();
  await new Promise((resolve) => instance.listen(0, "127.0.0.1", resolve));
  const { port } = instance.address();
  base = `http://127.0.0.1:${port}`;
});

after(() => {
  instance.close();
});

test("malformed percent-encoding is rejected, not thrown", async () => {
  const response = await fetch(`${base}/%E0%A4%A`);
  assert.equal(response.status, 400);
});

test("the server still serves after a bad request", async () => {
  await fetch(`${base}/%E0%A4%A`);
  const response = await fetch(`${base}/`);
  assert.equal(response.status, 200);
  assert.equal(await response.text(), indexHtml);
});

test("path traversal stays forbidden", async () => {
  const response = await fetch(`${base}/..%2f..%2fpackage.json`);
  assert.equal(response.status, 403);
});

test("a lone percent sign is also rejected", async () => {
  const response = await fetch(`${base}/%`);
  assert.equal(response.status, 400);
});
