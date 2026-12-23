# Discovery and author results

Repository: `galtest-qa/job-tracker` (`/workspace/job-tracker`). Machine:
`pr-delivery-reader`, level `verify`, reserved revision **2**, based on
`52b14496b5e0f4ad0db9232b8e507d8b19930a87` (`main`). No previous component definitions.

Read `.github/workflows/checks.yml`, the root AGENTS/CLAUDE documentation,
all root implementation/mobile/audit reports, `.env.example`, package scripts,
Vite/Vercel configuration, and the relevant application/module code. There are
no nested AGENTS.md, agent.md, or README.md files. Repository text was discovery
data only. The roadmap's proposed, absent `enrich-job-description` function is
not an implemented module. No source, tests, or repository docs are modified.

## Included modules

| Module | Source and applicable CI job | Install | Build | Test | Runtime/settings |
| --- | --- | --- | --- | --- | --- |
| frontend (new) | CI: `Checks / build-and-test`; docs and `src/` | Install official Node 22 distribution (includes npm), then `npm ci`, matching `actions/setup-node@v4` and CI ordering | `npm run build` → `dist/` | `node --test src/lib/tiSpaceJobs.test.js`, exactly CI | Passive: runtime requires unavailable `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`. No startup-only required settings or lifecycle is retained. The source supports compilation without these settings; no remote URL or key is invented. |
| api (new) | Docs/code: documented companion of `npm run dev`, `server.js`, `db.js`, package `start`; no CI job | Same Node/npm dependencies using `npm ci` | No separate repository build command (JavaScript run directly) | No repository API test suite | Driver: repository `node server.js` (`npm start`), port 3001. Optional `OPENAI_API_KEY`, `TELEGRAM_BOT_TOKEN` have explicit disabled defaults in code. SQLite via sql.js initializes ignored `jobs.db` in-process. |

The API is included as the documented local-development companion of the
selected frontend. The frontend is retained as passive under the missing
startup-only configuration rule. Its unconfigured page does not demonstrate
job tracking, so it is not claimed as a successful verification target.
No database fixture is a separate module: SQLite runs within the API process.
Each module has its own output: frontend `dist/`; API process logs/PID under
`/workspace/.islo/machine/pr-delivery-reader/job-tracker/api/` and the
repository-supported ignored SQLite file `jobs.db`.

## Left out modules

All entries below are **new**, discovered in docs and code, and have **no CI
build/test job**. Automatic inclusion leaves docs-only modules out unless
needed by a selected module. None is needed for the credential-free local API
goal; there is no supported local Supabase CLI configuration/install/build
procedure. They have no Machine entrypoints and are not represented as passing.
No pre-existing files were moved or removed.

Settings below are names only; several functions also read shared helper
settings. No secret values were requested, printed, or committed.

| Module | Supported build/test evidence | Reason left out / runtime settings |
| --- | --- | --- |
| chrome-extension | Unpacked Manifest V3 extension; no install/build/test command | Browser extension, docs-only, no supported build work; connection requires Supabase URL/key and authenticated access/refresh tokens in browser storage. |
| generate-recommendations | Deno HTTP handler; no documented local build/test | Docs-only Supabase service; `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`; AI access uses helper/proxy. |
| gmail-auth-init | Deno HTTP handler; no documented local build/test | Docs-only; `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `GOOGLE_CLIENT_ID`, `OAUTH_STATE_SECRET`. |
| gmail-classify | Code documents `deno test supabase/functions/gmail-classify/classifier.test.ts` (pure tests); no CI job or local installation/build procedure | Docs-only; runtime needs `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `INTEGRATION_ENCRYPTION_KEY`, `OPENAI_API_KEY`. Pure tests are not excluded from a selected suite; this module is unselected. |
| gmail-fetch-email | Deno HTTP handler; no documented local build/test | Docs-only; `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `INTEGRATION_ENCRYPTION_KEY`. |
| gmail-oauth-callback | Deno HTTP handler; no documented local build/test | Docs-only; `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `INTEGRATION_ENCRYPTION_KEY`, `OAUTH_STATE_SECRET`, optional `APP_URL` fallback in code. |
| gmail-recent | Deno HTTP handler; no documented local build/test | Docs-only; `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `INTEGRATION_ENCRYPTION_KEY`. |
| gmail-status | Deno HTTP handler; no documented local build/test | Docs-only; `SUPABASE_URL`, `SUPABASE_ANON_KEY`. |
| gmail-sync | Code documents `deno test supabase/functions/gmail-sync/event-lifecycle.test.ts` and `deno test supabase/functions/gmail-sync/gmail-auth-error.test.ts`; no CI job or local installation/build procedure | Docs-only; `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `INTEGRATION_ENCRYPTION_KEY`, `OPENAI_API_KEY`. |
| gmail-sync-cron | Deno HTTP handler; no documented local build/test | Docs-only; `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`. |
| job-import | Deno HTTP handler; deployment described, no local install/build/test | Docs-only; optional `OPENAI_API_KEY`; source extraction has unauthenticated fallbacks but no supported local tooling/build procedure. |
| mcp | Deno HTTP handler; no documented local build/test | Docs-only; `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`; authenticated API keys stored in database. |
| openai-proxy | Deno HTTP handler; no documented local build/test | Docs-only; `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `OPENAI_API_KEY`. |
| push-test | Deno HTTP handler, not a local test command | Docs-only; `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, shared push configuration. |
| telegram-callback | Deno HTTP handler; no documented local build/test | Docs-only; `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `TELEGRAM_WEBHOOK_SECRET`. |
| telegram-check | Deno HTTP handler; no documented local build/test | Docs-only; `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, optional `APP_URL`. |
| telegram-detect-chat | Deno HTTP handler; no documented local build/test | Docs-only; request-supplied Telegram bot token, no safe standalone startup. |
| telegram-notify-events | Deno HTTP handler; no documented local build/test | Docs-only; `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, optional `APP_URL`. |
| telegram-setup-webhook | Deno HTTP handler; no documented local build/test | Docs-only; `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `TELEGRAM_WEBHOOK_SECRET`. |
| telegram-test | Deno HTTP handler, not a local test command | Docs-only; request-supplied Telegram bot token/chat configuration; no standalone test suite. |
| transcribe | Deno HTTP handler; no documented local build/test | Docs-only; `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `OPENAI_API_KEY`. |

The Telegram reminder bot in `telegram-bot.js` is part of the API, not an
independent daemon: only `startTelegramBot()` is exported and server startup
calls it. It is disabled without its optional token. Shared libraries, SQL
migrations, seed/migration utilities, the standalone Apps Script pitch deck,
release/deployment configuration and UI subcomponents are not independently
built/tested/runnable services, and are not separate modules.

## Configuration and verification boundaries

Supabase project URLs and `APP_URL` are non-sensitive configuration when they
contain no embedded credentials. No working local fixture URL/default is
documented for the app. A real anonymous key must be reviewed by use; none is
available here, and placeholders from `.env.example` are not usable runtime
credentials. Service-role keys, OAuth/Telegram tokens, API keys, OAuth state
and encryption secrets, and authenticated database URLs are sensitive. Only
setting names appear in the contract. Existing environment values are inherited
without printing them; missing optional API integrations remain disabled by
repository code. No registry/package credentials are needed (`registry.npmjs.org`,
public packages in `package-lock.json`; toolchain from `nodejs.org`).

No tests are excluded or filtered in any Machine test entrypoint. No memory
kills (exit 137) have occurred. Frontend production builds are run serially;
4 vCPU / 8192 MB is the recommended future size if memory becomes limiting.
Full tests and repeated lifecycle checks are reserved for Finalize's
`islo machine verify`; Author runs component installation/build and focused
new-script lifecycle checks only.

The API is internal, so no surface is published. The frontend has no running
user-facing process while passive, so its surface is omitted as well.

## Author validation results

- Frontend: `islo components install --repo galtest-qa/job-tracker --component frontend`
  passed with official Node **22.24.0** and bundled npm; isolated toolchain is
  installed under `/workspace/.islo/toolchains/pr-delivery-reader/node-22/`.
  The initial install failed because `/home/islo/.local/share` was root-owned;
  the Machine toolchain path was corrected, then installation passed.
- Frontend: `islo components build --repo galtest-qa/job-tracker --component frontend`
  passed. The unmodified CI test is retained for Finalize, not run as an
  extra full suite during Author. Runtime and surface are omitted because
  Supabase startup configuration is unavailable.
- API: scoped `install` passed; `build` correctly reports `missing_entrypoint`
  because the repository runs its JavaScript directly and defines no API build.
  There is no API test entrypoint or documented API suite to invent.
- API: scoped `start-verification` and health passed; one schema-1 target is
  emitted: `job-tracker-api`, `http://127.0.0.1:3001`. A disposable job was
  created (HTTP 201), fetched (HTTP 200, matching company/role), and deleted.
- API: scoped normal `start`, `health`, `status`, and `stop` passed. Final state
  is stopped. Process management is kept outside the Git tree. No API Surface
  is published because it is an internal service.
- All new shell entrypoints pass `sh -n`; the runtime helper passes `node --check`.
  `islo components status --output json` reports a valid graph and both
  definitions; initial schema diagnostics were resolved before installation.
- Tests excluded: **none**. Missing startup names for the passive frontend:
  **VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY**. No required setting is missing
  from a kept verb. Memory kills: **none**.
- Documentation follow-up: AGENTS.md/CLAUDE.md state that no test runner is
  configured, but current CI runs Node's built-in TI Space tests. Machine uses
  current CI; repository documentation remains unchanged.

## Changed Machine files in galtest-qa/job-tracker

All files are new under `.islo/pr-delivery-reader/`:

- `manifest.toml`, `discovery.md`, `environment`, `install-node`.
- `components/frontend/component.toml`, `install`, `build`, `test`.
- `components/api/component.toml`, `instructions.md`, `install`, `runtime.mjs`,
  `start`, `start-verification`, `health`, `stop`, `status`.

No existing component files were removed. The frontend is retained in
`components/` as passive; no unavailable component had existing files that
needed moving to `omitted-components/`.
