import express from "express";
import { randomUUID } from "node:crypto";
import { serve } from "inngest/express";
import { inngest, functions } from "./inngest.js";
import { createReport, getReport, listReports } from "./store.js";

export const app = express();
app.use(express.json());

app.get("/health", (_req, res) => res.status(200).json({ status: "ok" }));

app.post("/reports", async (req, res, next) => {
  try {
    const topic = typeof req.body?.topic === "string" ? req.body.topic.trim() : "";
    if (!topic) return res.status(400).json({ error: "A non-empty topic is required." });
    const id = randomUUID();
    createReport(id, topic);
    await inngest.send({ name: "report/requested", data: { id, topic } });
    return res.status(202).json({ id, status: "pending" });
  } catch (error) { return next(error); }
});

app.get("/reports", (_req, res) => res.status(200).json({ reports: listReports() }));
app.get("/reports/:id", (req, res) => {
  const report = getReport(req.params.id);
  if (!report) return res.status(404).json({ error: "Report not found." });
  return res.status(200).json(report);
});

app.use("/api/inngest", serve({ client: inngest, functions }));
app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ error: "Internal server error." });
});

const port = Number(process.env.PORT) || 3000;
if (process.env.NODE_ENV !== "test") {
  app.listen(port, () => console.log(`Report API listening at http://localhost:${port}`));
}