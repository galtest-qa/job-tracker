# Job Tracker API

Use `islo components start --repo galtest-qa/job-tracker --component api`.
The repository's `node server.js` (the `npm start` command) binds port 3001.
`GET http://127.0.0.1:3001/api/columns` must return the SQLite kanban columns.

To demonstrate the goal, POST `/api/jobs` with a disposable company and role,
then GET `/api/jobs/<returned id>` and check those fields. DELETE the job when done.
For example use `{"company":"Machine fixture","role":"Verification"}`.
Do not call AI or Telegram endpoints during this check. Both integrations are optional.
The SQLite database is the repository's ignored `jobs.db`; no external DB is needed.

Use the component `status` and `stop` commands to inspect and stop it. Runtime PID
and startup logs live under `/workspace/.islo/machine/pr-delivery-reader/job-tracker/api/`.
This is an internal API, so no web Surface is published.
