// Run with Node 24: node --test tests/analytics.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { event, safeTag, batch } from "../src/lib/analytics/model.ts";
import {
  cell,
  range,
  previous,
  measure,
  trend,
} from "../src/lib/analytics/reports.ts";

test("raw data, conversions and non-public paths are rejected", () => {
  const hit = { id: crypto.randomUUID(), type: "visit", page: "/work/example" };
  assert(event.safeParse(hit).success);
  for (const patch of [
    { email: "client@example.org" },
    { type: "contact_submission" },
    { page: "/admin" },
    { page: "/contact?token=private" },
    { type: "engagement", seconds: 100 },
    { project: "invalid" },
  ]) {
    assert(!event.safeParse({ ...hit, ...patch }).success);
  }
  const input = {
    sid: crypto.randomUUID(),
    visitor: crypto.randomUUID(),
    referring: "",
    campaign: ["", "", "", "", ""],
    events: [hit],
  };
  assert(batch.safeParse(input).success);
  assert(!batch.safeParse({ ...input, events: Array(26).fill(hit) }).success);
  for (const value of [
    "x@example.org",
    "https://example.org",
    "auth_token",
    "123456789",
  ])
    assert.equal(safeTag(value), "");
  assert.equal(safeTag("LinkedIn"), "linkedin");
});
test("periods use inclusive dates, including a leap year", () => {
  assert.deepEqual(range("2024-03-28", "Previous month"), {
    from: "2024-02-01",
    to: "2024-02-29",
  });
  assert.deepEqual(previous({ from: "2024-03-01", to: "2024-03-07" }), {
    from: "2024-02-23",
    to: "2024-02-29",
  });
  const day = { from: "2024-03-01", to: "2024-03-01" };
  assert.equal(
    trend({ rows: [], step: "hour", available: day.from }, day).length,
    24,
  );
  assert.equal(
    trend({ rows: [], step: "hour", available: "2024-04-01" }, day).length,
    0,
  );
});
test("conversion uses distinct sessions and completion uses measurable starts", () => {
  assert.equal(measure({ sessions: 0 }, "rate"), undefined);
  assert.equal(
    measure(
      { sessions: 10, converted: 2, conversions: 4, inquiries: 12 },
      "rate",
    ),
    20,
  );
  assert.equal(
    measure({ plays: 8, measured: 4, completed: 3 }, "completion"),
    75,
  );
  assert.equal(measure({ plays: 5, measured: 0 }, "completion"), undefined);
});
test("CSV neutralizes formula prefixes and quotes embedded delimiters", () => {
  for (const s of ["=cmd", " +foo", "-1", "@name", "\tcmd"])
    assert(cell(s).startsWith("\"'"));
  assert.equal(cell('A, "B"'), '"A, ""B"""');
});
