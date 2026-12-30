# Your first background job — FlyRank W4 A7

Express API that accepts report requests immediately, delegates slow work to **Inngest**, exposes report status for polling, and runs a scheduled heartbeat. This implements the JavaScript path in the supplied assignment brief.

## Requirements
- Node.js 20+
- npm
- Inngest CLI / local Dev Server

## Run locally

Terminal 1:
```bash
npm install
npm start
```

Terminal 2:
```bash
npx inngest-cli@latest dev -u http://localhost:3000/api/inngest
```

Open the local Inngest dashboard at http://localhost:8288. Keep both processes running.

## API

| Method | Endpoint | Behavior |
|---|---|---|
| GET | `/health` | Returns `200 { "status": "ok" }`. |
| POST | `/reports` | Requires JSON `{ "topic": "cats" }`; emits `report/requested`, returns `202` with id and pending status. |
| GET | `/reports/:id` | Returns pending then done with result; unknown ids return 404. |
| GET | `/reports` | Lists reports and statuses. |

## Inngest functions

| Function | Trigger | Behavior |
|---|---|---|
| `say-hello` | `test/hello` | Sleeps 5 seconds and returns a greeting. |
| `make-report` | `report/requested` | Sleeps 8 seconds, builds report in a named step, configured with 2 retries. |
| `heartbeat` | `* * * * *` | Logs pending, done, and failed report counts every minute. |

## Test a report

```bash
curl -i -X POST http://localhost:3000/reports \
  -H "Content-Type: application/json" \
  -d '{"topic":"cats"}'
```

Copy the returned id and poll:

```bash
curl -i http://localhost:3000/reports/REPLACE_WITH_ID
# wait about 10 seconds
curl -i http://localhost:3000/reports/REPLACE_WITH_ID
```

Expected: POST returns HTTP 202 promptly; first poll is pending; later poll is done with result data. Empty topic returns HTTP 400 and does not emit an event:

```bash
curl -i -X POST http://localhost:3000/reports -H "Content-Type: application/json" -d '{}'
```

To inspect retry behavior, submit `{"topic":"fail"}`. The build step intentionally throws `The report oven is broken!`; Inngest retries twice (three total attempts). Leave the Dev Server running for at least two minutes to inspect multiple heartbeat runs.

## Stage 3 and Stage 4 cron examples

The daily 08:00 cron is `0 8 * * *`; Sunday at 22:00 is `0 22 * * 0` (Sunday is day 0). The registered heartbeat in this implementation runs every minute for easy local verification.

## Tests

```bash
npm test
```

Tests cover the report store. HTTP timings, retry attempts, and scheduled runs must also be verified with the local processes.

## Submission evidence still to add

The assignment requires actual terminal output and an Inngest dashboard screenshot. They are not fabricated here. After running locally:
1. Paste the real POST 202 response and pending/done GET responses here.
2. Save a real dashboard screenshot showing a completed `make-report` with its steps, a failed run with retries, and at least two heartbeat runs as `docs/inngest-dashboard.png`.
3. Confirm the run commands from a clean clone.

## Notes

Report state is held in memory and is lost when the API process restarts. This implementation does not claim database-backed persistence or verified restart durability. A failed run is visible in Inngest; the failure checkpoint is the run ending Failed.

Assignment: FlyRank Internship · Backend Track · Week 4 · Assignment A7 — “Your first background job”.
