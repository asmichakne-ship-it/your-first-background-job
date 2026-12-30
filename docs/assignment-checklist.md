# Assignment A7 submission checklist

Source: “Your first background job”, FlyRank Internship · Backend Track · Week 4 · Assignment A7 (11-page PDF supplied with the task).

## Required implementation

- [x] Stage 0 — Express server on port 3000; `GET /health` returns HTTP 200 and `{"status":"ok"}`.
- [x] Stage 1 — Inngest client id `report-api`; functions served at `/api/inngest`; `say-hello` responds to `test/hello`, sleeps 5 seconds, and returns the required greeting.
- [x] Stage 2 — In-memory report map; `POST /reports` saves id/topic/pending, sends `report/requested`, returns 202 immediately; `make-report` has an 8-second sleep step and a named build step; `GET /reports/:id` returns status/result; unknown id returns 404.
- [x] Stage 3 — `make-report` has `retries: 2`; topic `fail` throws `The report oven is broken!`; missing topic returns 400 without sending an event; final failure handler records `failed`.
- [x] Stage 4 — `heartbeat` runs on `* * * * *` and logs pending/done/failed counts.
- [x] Optional extra — `GET /reports` lists reports and statuses.
- [x] README documents two terminal commands, endpoints, all three required functions, polling, validation, retry behavior, and the two cron expressions.
- [x] More than six meaningful commits are already present on the public GitHub repository.

## Required proof still needs a local run

- [ ] Run the API and Inngest Dev Server using the README commands.
- [ ] Confirm `GET /health` returns 200.
- [ ] Confirm `POST /reports` returns 202 in under one second.
- [ ] Capture the actual first `GET /reports/:id` response as pending and a later response as done with result.
- [ ] Confirm missing topic returns 400 and no job is created.
- [ ] Confirm topic `fail` ends Failed after three total attempts in the Inngest dashboard.
- [ ] Observe at least two heartbeat runs one minute apart and their summary lines.
- [ ] Paste the real POST response and both poll responses into the README.
- [ ] Add a genuine dashboard screenshot at `docs/inngest-dashboard.png`.
- [x] Run the five dependency-free Node unit tests; all five passed in a local Node 22 run. GitHub Actions now runs `npm test` on pushes and pull requests.

## Bonus / stretch work

- [ ] AI rematch: the assignment explicitly asks the student to write their own prompt from memory, generate a quarantined AI version, run it, compare it, and write at least three concrete differences plus a prompt rematch. This is intentionally left for the student because the prompt and review are part of the learning exercise.
- [ ] Stretch: idempotency under duplicate events.
- [ ] Stretch: concurrency limit of two and a five-report queue demonstration.
- [ ] Stretch: restart/durability experiment with a three-step function and dashboard evidence.
- [ ] Optional extras: outbox file, cleanup cron, or a custom schedule.

## Evidence integrity

Unchecked items require execution or observations on the student's machine. Do not mark them complete based only on code being present.