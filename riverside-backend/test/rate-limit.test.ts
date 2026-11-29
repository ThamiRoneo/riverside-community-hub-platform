import assert from "node:assert/strict";
import express from "express";
import type { Server } from "node:http";
import type { AddressInfo } from "node:net";
import { after, describe, test } from "node:test";
import { createRateLimiter } from "../src/middleware/rate-limit";

let server: Server | undefined;

after(
  () =>
    new Promise<void>((resolve, reject) => {
      if (!server) return resolve();
      server.close((error) => (error ? reject(error) : resolve()));
    }),
);

describe("rate limiting", () => {
  test("returns a JSON 429 once the quota is exceeded", async () => {
    const app = express();
    app.use(createRateLimiter(2, 60_000));
    app.get("/ping", (_req, res) => res.json({ ok: true }));

    server = app.listen(0);
    await new Promise<void>((resolve) => server!.once("listening", resolve));
    const { port } = server!.address() as AddressInfo;

    const statuses: number[] = [];
    let limitedBody: unknown;
    for (let attempt = 0; attempt < 3; attempt += 1) {
      const response = await fetch(`http://127.0.0.1:${port}/ping`);
      statuses.push(response.status);
      if (response.status === 429) limitedBody = await response.json();
    }

    assert.deepEqual(statuses, [200, 200, 429]);
    assert.deepEqual(limitedBody, {
      error: "Too many requests, please try again later",
    });
  });
});
