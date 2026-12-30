import { Inngest } from "inngest";
import { reportCounts, updateReport } from "./store.js";

export const inngest = new Inngest({ id: "report-api" });

const sayHello = inngest.createFunction(
  { id: "say-hello" },
  { event: "test/hello" },
  async ({ step }) => {
    await step.sleep("wait-five-seconds", "5s");
    return "Hello from the background!";
  }
);

const makeReport = inngest.createFunction(
  { id: "make-report", retries: 2 },
  { event: "report/requested" },
  async ({ event, step }) => {
    const { id, topic } = event.data;
    await step.sleep("do-the-slow-work", "8s");
    return await step.run("build-report", async () => {
      if (topic === "fail") throw new Error("The report oven is broken!");
      const result = {
        title: `Report about ${topic}`,
        summary: `This report was generated in the background for "${topic}".`,
        generatedAt: new Date().toISOString()
      };
      updateReport(id, { status: "done", result });
      return result;
    });
  }
);

const heartbeat = inngest.createFunction(
  { id: "heartbeat" },
  { cron: "* * * * *" },
  async () => {
    const counts = reportCounts();
    const summary = `Heartbeat — pending: ${counts.pending}, done: ${counts.done}, failed: ${counts.failed}`;
    console.log(summary);
    return { summary, at: new Date().toISOString() };
  }
);

export const functions = [sayHello, makeReport, heartbeat];