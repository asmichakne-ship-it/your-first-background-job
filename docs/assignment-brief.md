# Assignment A7 — requirement map

This file summarizes the supplied 11-page brief “Your first background job” (FlyRank Internship · Backend Track · Week 4 · Assignment A7). It is a navigation aid, not a replacement for the original PDF.

## Goal
Build a small API whose slow report-generation work happens outside the HTTP request. The client gets an immediate acceptance response, can poll for progress, and a scheduled task runs independently of requests.

## Chosen lane and tools
- JavaScript lane: Node.js, Express, Inngest.
- Local Inngest Dev Server and dashboard at http://localhost:8288.
- Testing through curl, browser, and dashboard.
- Public GitHub repository with at least six meaningful commits.

## Six stages
0. **Hello, server:** Express on port 3000; `GET /health` returns `{"status":"ok"}`.
1. **Connect Inngest:** client id `report-api`; `say-hello` listens for `test/hello`, sleeps five seconds, and returns “Hello from the background!”; serve at `/api/inngest`.
2. **Fast door:** `POST /reports` accepts `{"topic":"cats"}`, creates an id and pending record, sends `report/requested`, and returns HTTP 202 without doing slow work. `make-report` sleeps eight seconds, then runs a named build step and saves the result. `GET /reports/:id` returns pending then done plus result; unknown id is 404.
3. **Retries and validation:** topic `fail` deliberately throws “The report oven is broken!”; set `retries: 2` (three total attempts); missing topic returns 400 and does not enqueue a job. Explain why invalid input is rejected rather than retried.
4. **Cron:** `heartbeat` runs every minute (`* * * * *`) and logs pending/done/failed counts. README explains `0 8 * * *` (daily 08:00) and `0 22 * * 0` (Sunday 22:00).
5. **Publish:** public repository; README has two run commands, endpoint/function table, real 202-plus-poll proof, Stage 3 and Stage 4 explanations, and dashboard screenshot.

## Required completion proof
- API and Dev Server each start using one documented command.
- POST returns 202 plus id in under one second.
- Status is pending first and done with result later.
- make-report has at least two durable steps and visible dashboard runs.
- topic fail shows three attempts and ends Failed.
- Cron runs every minute and logs a summary.
- Public repo has at least six meaningful commits and required README evidence.

## Optional / stretch
- Optional list endpoint `GET /reports`.
- Optional outbox file, cleanup cron, custom schedule, and restart experiment.
- Stretch idempotency, concurrency limit of two, durable restart demonstration.
- Bonus AI rematch: student-authored prompt, separate AI version, execution, diff, three concrete comparisons, and one improved prompt/rematch.

See [assignment-checklist.md](assignment-checklist.md) for current implementation and proof status.