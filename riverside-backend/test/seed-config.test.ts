import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
import { describe, test } from "node:test";

// Plain CommonJS module so the seed script can use it without a TS loader.
const { readSeedPassword } = require("../seed-config") as {
  readSeedPassword: (env: Record<string, string | undefined>) => string;
};

describe("seed password configuration", () => {
  test("reads the password from the environment", () => {
    assert.equal(
      readSeedPassword({ SEED_PASSWORD: "a-local-seed-password" }),
      "a-local-seed-password",
    );
  });

  test("refuses a missing or blank password", () => {
    assert.throws(
      () => readSeedPassword({}),
      /Missing SEED_PASSWORD/,
    );
    assert.throws(
      () => readSeedPassword({ SEED_PASSWORD: "   " }),
      /Missing SEED_PASSWORD/,
    );
  });

  test("refuses a password shorter than the API minimum", () => {
    assert.throws(
      () => readSeedPassword({ SEED_PASSWORD: "short" }),
      /at least 8 characters/,
    );
  });

  test("seed.js exits before doing any work when the password is missing", () => {
    const result = spawnSync(process.execPath, ["seed.js"], {
      cwd: resolve(__dirname, ".."),
      encoding: "utf8",
      // Keep a local .env from supplying the password during this check.
      env: {
        ...process.env,
        SUPABASE_URL: "https://example.supabase.co",
        SUPABASE_SERVICE_ROLE_KEY: "not-a-real-key",
        SEED_PASSWORD: "",
        DOTENV_CONFIG_PATH: resolve(__dirname, "missing-seed-env"),
      },
    });

    assert.equal(result.status, 1);
    assert.match(result.stderr, /Missing SEED_PASSWORD/);
  });
});
