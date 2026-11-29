import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { corsOrigins } from "../src/config/cors";

describe("CORS configuration", () => {
  test("uses local dev origins when none are configured", () => {
    assert.deepEqual(corsOrigins({}), [
      "http://localhost:5173",
      "http://127.0.0.1:5173",
    ]);
    assert.ok(!corsOrigins({}).includes("*"));
  });

  test("parses, trims and deduplicates configured origins", () => {
    assert.deepEqual(
      corsOrigins({
        CORS_ORIGIN:
          " https://app.example.com , https://admin.example.com,https://app.example.com ",
      }),
      ["https://app.example.com", "https://admin.example.com"],
    );
  });

  test("rejects a wildcard or non-http scheme", () => {
    assert.throws(() => corsOrigins({ CORS_ORIGIN: "*" }), /Invalid CORS origin/);
    assert.throws(
      () => corsOrigins({ CORS_ORIGIN: "ftp://files.example.com" }),
      /Invalid CORS origin/,
    );
  });

  test("rejects a malformed origin", () => {
    assert.throws(
      () => corsOrigins({ CORS_ORIGIN: "app.example.com" }),
      /Invalid CORS origin/,
    );
  });
});
