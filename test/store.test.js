import test from "node:test";
import assert from "node:assert/strict";
import { createReport, getReport, updateReport, listReports, reportCounts } from "../src/store.js";

test("stores a pending report and retrieves it by id", () => {
  const report = createReport("test-1", "cats");
  assert.equal(report.status, "pending");
  assert.equal(getReport("test-1").topic, "cats");
});
test("updates report status and returns list/count summaries", () => {
  updateReport("test-1", { status: "done", result: { ok: true } });
  assert.equal(getReport("test-1").status, "done");
  assert.ok(listReports().some((item) => item.id === "test-1"));
  assert.ok(reportCounts().done >= 1);
});
test("unknown report returns null", () => {
  assert.equal(getReport("does-not-exist"), null);
});