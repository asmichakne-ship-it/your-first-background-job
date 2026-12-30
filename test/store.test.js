import test from "node:test";
import assert from "node:assert/strict";
import { createReport, getReport, updateReport, listReports, reportCounts } from "../src/store.js";

test("report lifecycle can move from pending to done", () => {
  const id = "test-done";
  createReport(id, "cats");
  assert.equal(getReport(id).status, "pending");
  updateReport(id, { status: "done", result: { title: "Cats" } });
  assert.equal(getReport(id).status, "done");
  assert.deepEqual(getReport(id).result, { title: "Cats" });
});

test("failed reports are represented in status and heartbeat counts", () => {
  const id = "test-failed";
  createReport(id, "fail");
  updateReport(id, { status: "failed", error: "The report oven is broken!" });
  assert.equal(getReport(id).status, "failed");
  assert.equal(reportCounts().failed >= 1, true);
});

test("updates preserve original report fields", () => {
  const id = "test-preserve";
  createReport(id, "birds");
  const updated = updateReport(id, { status: "done", result: "ok" });
  assert.equal(updated.topic, "birds");
  assert.equal(updated.status, "done");
});

test("list and counts reflect current reports", () => {
  const id = "test-list";
  createReport(id, "books");
  assert.equal(listReports().some((report) => report.id === id), true);
  assert.equal(reportCounts().pending >= 1, true);
});

test("unknown reports return null and cannot be updated", () => {
  assert.equal(getReport("missing"), null);
  assert.equal(updateReport("missing", { status: "done" }), null);
});