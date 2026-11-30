import assert from "node:assert/strict";
import type { Server } from "node:http";
import type { AddressInfo } from "node:net";
import { after, describe, test } from "node:test";

// The app validates configuration at import time. These are inert stand-ins;
// no request in this test reaches Supabase because the body fails to parse.
process.env.SUPABASE_URL ??= "https://example.supabase.co";
process.env.SUPABASE_ANON_KEY ??= "anon-key";
process.env.SUPABASE_SERVICE_ROLE_KEY ??= "service-key";
process.env.REAUTH_SECRET ??= "reauth-secret";

const app = require("../src/app").default as import("express").Express;

let server: Server | undefined;

after(
  () =>
    new Promise<void>((resolve, reject) => {
      if (!server) return resolve();
      server.close((error) => (error ? reject(error) : resolve()));
    }),
);

describe("malformed JSON bodies", () => {
  test("returns a JSON 400 instead of Express's HTML error page", async () => {
    server = app.listen(0);
    await new Promise<void>((resolve) => server!.once("listening", resolve));
    const { port } = server!.address() as AddressInfo;

    const response = await fetch(`http://127.0.0.1:${port}/api/auth/login`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: "{not json",
    });

    assert.equal(response.status, 400);
    assert.match(
      response.headers.get("content-type") ?? "",
      /application\/json/,
    );
    assert.deepEqual(await response.json(), { error: "Malformed JSON body" });
  });
});
