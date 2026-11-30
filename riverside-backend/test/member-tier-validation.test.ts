import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { MemberTierUpdateSchema } from "../src/validation/schemas";

const EXPIRY = "2027-01-01T00:00:00.000Z";

describe("admin membership tier update", () => {
  test("accepts an ordinary tier and an ISO expiry, trimming whitespace", () => {
    const result = MemberTierUpdateSchema.safeParse({
      membership_tier: "  Premium Plus  ",
      membership_expires_at: EXPIRY,
    });

    assert.equal(result.success, true);
    if (result.success) {
      assert.equal(result.data.membership_tier, "Premium Plus");
      assert.equal(result.data.membership_expires_at, EXPIRY);
    }
  });

  test("rejects a missing, blank or oversized tier", () => {
    for (const membership_tier of [undefined, "", "   ", "x".repeat(41)]) {
      assert.equal(
        MemberTierUpdateSchema.safeParse({
          membership_tier,
          membership_expires_at: EXPIRY,
        }).success,
        false,
      );
    }
  });

  test("rejects control characters and injection-looking tier names", () => {
    for (const membership_tier of ["free\nadmin", "<script>", "free;drop", "123"]) {
      assert.equal(
        MemberTierUpdateSchema.safeParse({
          membership_tier,
          membership_expires_at: EXPIRY,
        }).success,
        false,
      );
    }
  });

  test("rejects an expiry that is not a real ISO timestamp", () => {
    for (const membership_expires_at of ["tomorrow", "2027-13-45", 123, ""]) {
      assert.equal(
        MemberTierUpdateSchema.safeParse({
          membership_tier: "free",
          membership_expires_at,
        }).success,
        false,
      );
    }
  });
});
