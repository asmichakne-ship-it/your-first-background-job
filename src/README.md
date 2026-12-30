# Source layout

- server.js: Express routes, request validation, event dispatch, and Inngest handler.
- inngest.js: Inngest client and three event-driven/scheduled functions.
- store.js: in-memory report state and summary counts.

The API responds before report generation. Inngest owns the slow workflow through named steps.