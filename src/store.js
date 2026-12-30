const reports = new Map();

export function createReport(id, topic) {
  const report = { id, topic, status: "pending", createdAt: new Date().toISOString() };
  reports.set(id, report);
  return report;
}
export function getReport(id) { return reports.get(id) ?? null; }
export function updateReport(id, patch) {
  const current = reports.get(id);
  if (!current) return null;
  const next = { ...current, ...patch, updatedAt: new Date().toISOString() };
  reports.set(id, next);
  return next;
}
export function listReports() { return [...reports.values()]; }
export function reportCounts() {
  return listReports().reduce((counts, report) => {
    counts[report.status] = (counts[report.status] ?? 0) + 1;
    return counts;
  }, { pending: 0, done: 0, failed: 0 });
}