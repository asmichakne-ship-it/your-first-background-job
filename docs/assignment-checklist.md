# Assignment A7 checklist

Based on “Your first background job”, FlyRank Internship · Backend Track · Week 4.

- [x] Express API on port 3000 and GET /health.
- [x] Inngest client id report-api and /api/inngest serving endpoint.
- [x] say-hello on test/hello with five-second sleep.
- [x] POST /reports validates topic, creates id, sends report/requested, and responds 202.
- [x] make-report has named eight-second sleep and build-report steps.
- [x] GET /reports/:id returns report state; unknown id returns 404.
- [x] Missing topic returns 400 before an event is sent.
- [x] make-report configured with retries: 2; topic fail throws the intentional error.
- [x] heartbeat cron is * * * * * and logs pending/done/failed counts.
- [x] Optional GET /reports list endpoint.
- [ ] Run both documented terminal commands locally.
- [ ] Verify POST returns in under one second and capture pending then done polls.
- [ ] Verify failed run shows three attempts in the dashboard.
- [ ] Verify at least two heartbeat runs in the dashboard.
- [ ] Add authentic dashboard screenshot at docs/inngest-dashboard.png.
- [ ] Paste actual terminal proof into README.

Unchecked items require real local execution; code presence alone does not prove them.