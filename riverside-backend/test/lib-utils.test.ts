import assert from "node:assert/strict";
import type { PostgrestError } from "@supabase/supabase-js";
import { describe, test } from "node:test";
import { wrapAsync } from "../src/lib/async-handler";
import { dayBounds, overlaps } from "../src/lib/dates";
import { csvCell, csvDocument } from "../src/lib/csv";
import { isExclusionViolation, isForeignKeyViolation } from "../src/lib/http";
import { fetchAllRows, pagination } from "../src/lib/pagination";

const dbError = (code: string) =>
  ({ code, message: "db error", details: "", hint: "" }) as unknown as PostgrestError;

describe("dates", () => {
  test("dayBounds returns UTC bounds for valid date", () => {
    const bounds = dayBounds("2026-10-26");
    assert.ok(bounds);
    assert.equal(bounds.start, "2026-10-26T00:00:00.000Z");
    assert.equal(bounds.end, "2026-10-27T00:00:00.000Z");
  });

  test("dayBounds rejects invalid date", () => {
    assert.equal(dayBounds("2026-02-31"), null);
    assert.equal(dayBounds("not-a-date"), null);
    assert.equal(dayBounds("2026/10/26"), null);
  });

  test("overlaps detects overlap correctly", () => {
    assert.equal(
      overlaps("2026-10-26T09:00:00Z", "2026-10-26T10:00:00Z", "2026-10-26T09:30:00Z", "2026-10-26T10:30:00Z"),
      true,
    );
    assert.equal(
      overlaps("2026-10-26T09:00:00Z", "2026-10-26T10:00:00Z", "2026-10-26T10:00:00Z", "2026-10-26T11:00:00Z"),
      false,
    );
  });
});

describe("csv", () => {
  test("csvCell escapes quotes", () => {
    assert.equal(csvCell('hello "world"'), '"hello ""world"""');
  });

  test("csvCell neutralizes formula injection", () => {
    assert.equal(csvCell("=SUM(A1)"), '"\'=SUM(A1)"');
    assert.equal(csvCell("+123"), '"\'+123"');
    assert.equal(csvCell("-123"), '"\'-123"');
    assert.equal(csvCell("@cmd"), '"\'@cmd"');
  });

  test("csvCell handles null/undefined", () => {
    assert.equal(csvCell(null), '""');
    assert.equal(csvCell(undefined), '""');
  });

  test("csvDocument joins rows", () => {
    const doc = csvDocument(["a", "b"], ['"1","2"']);
    assert.equal(doc, 'a,b\n"1","2"');
  });
});

describe("wrapAsync", () => {
  test("forwards a rejected async handler to next", async () => {
    const failure = new Error("db down");
    const forwarded = await new Promise<unknown>((resolve) => {
      const handler = wrapAsync(async () => {
        throw failure;
      });
      handler(
        {} as any,
        {} as any,
        ((error: unknown) => resolve(error)) as any,
      );
    });
    assert.equal(forwarded, failure);
  });

  test("does not call next when the handler resolves", async () => {
    let called = false;
    const handler = wrapAsync(async () => {});
    handler(
      {} as any,
      {} as any,
      (() => {
        called = true;
      }) as any,
    );
    await new Promise((resolve) => setImmediate(resolve));
    assert.equal(called, false);
  });

  test("leaves synchronous handlers unchanged", () => {
    const sync = () => {};
    assert.equal(wrapAsync(sync), sync);
  });
});

/** Stands in for a Supabase builder whose range() replaces offset/limit. */
class PagedQuery {
  constructor(private readonly total: number) {}

  async range(from: number, to: number) {
    const count = Math.min(to - from + 1, Math.max(0, this.total - from));
    return {
      data: Array.from({ length: count }, (_, index) => ({ id: from + index })),
      error: null,
    };
  }
}

describe("fetchAllRows", () => {
  test("pages past the 1000-row PostgREST cap", async () => {
    const result = await fetchAllRows<{ id: number }>(new PagedQuery(2500));
    assert.equal(result.error, null);
    assert.equal(result.data.length, 2500);
    assert.equal(result.data[0].id, 0);
    assert.equal(result.data[2499].id, 2499);
  });

  test("stops on a short page and surfaces query errors", async () => {
    const empty = await fetchAllRows<{ id: number }>(new PagedQuery(0));
    assert.equal(empty.data.length, 0);

    const failed = await fetchAllRows<{ id: number }>({
      range: async () => ({ data: null, error: dbError("500") }),
    });
    assert.ok(failed.error);
    assert.deepEqual(failed.data, []);
  });
});

describe("postgres error mapping", () => {
  test("23P01 is an availability conflict, not a server failure", () => {
    assert.equal(isExclusionViolation(dbError("23P01")), true);
    assert.equal(isExclusionViolation(dbError("23503")), false);
    assert.equal(isExclusionViolation(null), false);
  });

  test("foreign key and exclusion violations stay distinct", () => {
    assert.equal(isForeignKeyViolation(dbError("23503")), true);
    assert.equal(isForeignKeyViolation(dbError("23P01")), false);
    assert.equal(isForeignKeyViolation(null), false);
  });
});

describe("pagination", () => {
  test("defaults to page 1 page_size 10", () => {
    const p = pagination({});
    assert.equal(p.page, 1);
    assert.equal(p.pageSize, 10);
    assert.equal(p.offset, 0);
  });

  test("caps page_size at 100", () => {
    const p = pagination({ page_size: "200" });
    assert.equal(p.pageSize, 100);
  });

  test("falls back to defaults for invalid values", () => {
    const p = pagination({ page: "0", page_size: "0" });
    assert.equal(p.page, 1);
    assert.equal(p.pageSize, 10);
  });
});
