import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { assertRequiredEnv, missingEnvVars } from "../src/config/env";

const completeEnv = {
  SUPABASE_URL: "https://example.supabase.co",
  SUPABASE_ANON_KEY: "anon-key",
  SUPABASE_SERVICE_ROLE_KEY: "service-key",
  REAUTH_SECRET: "reauth-secret",
};

describe("startup environment validation", () => {
  test("accepts a fully configured environment", () => {
    assert.deepEqual(missingEnvVars(completeEnv), []);
    assert.doesNotThrow(() => assertRequiredEnv(completeEnv));
  });

  test("reports every missing variable", () => {
    assert.deepEqual(missingEnvVars({}), [
      "SUPABASE_URL",
      "SUPABASE_ANON_KEY",
      "SUPABASE_SERVICE_ROLE_KEY",
      "REAUTH_SECRET",
    ]);
  });

  test("treats blank values as missing", () => {
    assert.deepEqual(
      missingEnvVars({ ...completeEnv, SUPABASE_URL: "  ", REAUTH_SECRET: "" }),
      ["SUPABASE_URL", "REAUTH_SECRET"],
    );
  });

  test("names the missing variables in the thrown error", () => {
    assert.throws(
      () => assertRequiredEnv({ ...completeEnv, REAUTH_SECRET: undefined }),
      /Missing required environment variables: REAUTH_SECRET/,
    );
  });
});
