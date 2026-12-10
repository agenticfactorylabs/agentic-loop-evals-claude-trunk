import assert from "node:assert/strict";
import { createServer } from "node:http";
import { test } from "node:test";

import { fetchSoak } from "../src/remote.mjs";

async function withServer(handler, run) {
  const server = createServer(handler);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  try {
    const { port } = server.address();
    await run(`http://127.0.0.1:${port}/`);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

test("resolves the parsed duration from a valid soak response", async () => {
  await withServer(
    (request, response) => response.writeHead(200, { "content-type": "application/json" }).end(JSON.stringify({ soak: "5m" })),
    async (url) => assert.equal(await fetchSoak(url), 300_000),
  );
});

test("resolves null when the request fails", async () => {
  await withServer(
    (request, response) => response.writeHead(500).end(),
    async (url) => assert.equal(await fetchSoak(url), null),
  );
});

test("resolves null when the body is not JSON", async () => {
  await withServer(
    (request, response) => response.writeHead(200, { "content-type": "text/plain" }).end("not json"),
    async (url) => assert.equal(await fetchSoak(url), null),
  );
});

test("resolves null when the soak value is not a duration", async () => {
  await withServer(
    (request, response) => response.writeHead(200, { "content-type": "application/json" }).end(JSON.stringify({ soak: "soon" })),
    async (url) => assert.equal(await fetchSoak(url), null),
  );
});
