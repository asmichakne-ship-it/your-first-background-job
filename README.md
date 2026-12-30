# Your first background job — FlyRank W4 A7

A JavaScript implementation of FlyRank Backend Track · Week 4 · Assignment A7. The Express API accepts report requests immediately, Inngest performs the slow work in durable background steps, clients poll for status, and a cron function runs without an HTTP request.

## Requirements

- Node.js 20+
- npm
- Inngest Dev Server (local CLI; no account or API key required for this assignment)

## Run locally

Terminal 1 — API:

```bash
npm install
npm start
```

Terminal 2 — Inngest Dev Server:

```bash
npx inngest-cli@latest dev -u http://localhost:3000/api/inngest
```

Open http://localhost:8288. Keep both terminals running.

## API

| Method | Endpoint | Behavior |
|---|---|---|
| GET | `/health` | Returns `200 { "status": "ok" }`. |
| POST | `/reports` | Requires a non-empty topic; emits `report/requested`; immediately returns `202` with an id and pending status. |
| GET | `/reports/:id` | Returns the saved report (pending, done, or failed); unknown id returns 404. |
| GET | `/reports` | Optional list endpoint returning all saved reports and statuses. |

## Inngest functions

| Function | Trigger | Behavior |
|---|---|---|
| `say-hello` | `test/hello` | Sleeps 5 seconds and returns “Hello from the background!”. |
| `make-report` | `report/requested` | Sleeps 8 seconds, then builds/saves a result in a named step; has 2 retries. After all attempts fail, its failure handler records status=failed. |
| `heartbeat` | `* * * * *` | Every minute logs pending, done, and failed counts. |

## Verify the API

Health:

```bash
curl -i http://localhost:3000/health
```

Create a report:

```bash
curl -i -X POST http://localhost:3000/reports \
  -H "Content-Type: application/json" \
  -d '{"topic":"cats"}'
```

Copy the returned id into both polling requests. The first should be pending; after roughly 8–10 seconds the later request should show done and the result:

```bash
curl -i http://localhost:3000/reports/REPLACE_WITH_ID
# wait about 10 seconds
curl -i http://localhost:3000/reports/REPLACE_WITH_ID
```

Missing topic must be rejected before any event is sent:

```bash
curl -i -X POST http://localhost:3000/reports \
  -H "Content-Type: application/json" -d '{}'
```

Expected response: HTTP 400.

To see retries, submit a report with topic `fail`:

```bash
curl -i -X POST http://localhost:3000/reports \
  -H "Content-Type: application/json" -d '{"topic":"fail"}'
```

The build step intentionally throws `The report oven is broken!`. With `retries: 2`, Inngest should show three total attempts (the initial attempt plus two retries), then a failed run. The failure handler records the report's failed status in the in-memory map.

## Cron answers (Stage 4)

- `0 8 * * *` means every day at 08:00.
- `0 22 * * 0` means every Sunday at 22:00 (Sunday is day 0 in the conventional five-field cron format).
- The implemented heartbeat uses `* * * * *`, every minute, for local verification.

## Tests

```bash
npm test
```

The Node test suite covers report creation, transitions to done/failed, listing, counts, and unknown ids. The actual HTTP response timing, Inngest retries, and cron executions must be verified with the local processes.

## Stage 3: validation versus retries

A missing topic is invalid input, so the API rejects it immediately with HTTP 400 and does not enqueue a job. A report failure is a runtime failure after valid input was accepted, so Inngest retries the background function twice before marking the run failed.

## Stage 4: cron

The heartbeat is started by the clock, not by an HTTP request or event. Its schedule is `* * * * *`, which runs every minute; the daily 08:00 and Sunday 22:00 expressions are documented above.

## Submission evidence — must be completed from a real local run

Do not treat the source code alone as proof. Before submitting:

1. Run both documented commands from a clean clone.
2. Paste the actual POST 202 response and the two actual GET polls (first pending, later done) below.
3. Capture a genuine Inngest dashboard screenshot showing a completed `make-report` and its steps, a failed run with three attempts, and at least two heartbeat runs. Save it as `docs/inngest-dashboard.png`.
4. Confirm `npm test` passes and include its actual terminal output.

### Terminal proof

_Paste your real terminal output here after running the steps above._

### Dashboard screenshot

_Add `docs/inngest-dashboard.png` after capturing the local Inngest dashboard._

## Design notes

- Report state is intentionally in memory, as specified in the assignment; it is lost when the API process restarts.
- Inngest persists function step/run state in its own Dev Server during local development. This repository does not claim database persistence.
- The optional list endpoint is included.
- The failure handler updates the API's report status only while the API process and its in-memory store are alive.

## Assignment source

The complete assignment title is “Your first background job”, FlyRank Internship · Backend Track · Week 4 · Assignment A7. A structured requirement-by-requirement checklist is in [docs/assignment-checklist.md](docs/assignment-checklist.md); the source PDF was supplied separately with the task.
