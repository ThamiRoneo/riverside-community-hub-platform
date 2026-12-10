# CI Checks — Riverside Community Hub

## Current status

**Vercel CI is not active in this repository.** No `turbo.json`, repository-root
package, or Vercel CI configuration is present. This checkout cannot prove the
state of an external Vercel team setting, but it contains no setup that would
enable Vercel CI. No GitHub Actions workflows are present in
`.github/workflows`.

The documented tasks below are **available checks, not claims that those checks
run on Vercel**. A connected Vercel project may independently run a deployment
build; inspect Vercel project settings to verify its build, checks, and root
directory.

### Repository structure

- `riverside-frontend` — independently installed frontend, deployed to Vercel;
  production output is `dist`.
- `riverside-backend` — independently installed backend, deployed to Render;
  production output is `dist`.
- No Turborepo. Do not add it without explicit maintainer approval. The
  project remains two independently installed applications with different
  deployment targets.

## Available frontend checks

Run these commands from `riverside-frontend`:

| Check | Command | Script | Requirements / notes |
|-------|---------|--------|----------------------|
| **Typecheck** | `npm run typecheck` | `tsc --noEmit` | No secrets. |
| **Lint** | `npm run lint` | `eslint src --ext ts,tsx` | No secrets. |
| **Build** | `npm run build` | `tsc && vite build` | No secrets; produces `dist`. |
| **Unit / component tests** | `npm test` | `vitest run` | `pretest` runs typecheck first; external API, Supabase, authentication, and server boundaries are mocked. |
| **End-to-end tests** | `npm run test:e2e` | `npm run typecheck:e2e && playwright test` | Requires seeded test accounts and `E2E_PASSWORD` for login tests; see E2E notes below. |

### Frontend unit-test notes

- Unit/component tests mock API, Supabase, authentication, and server
  boundaries; no real Supabase project, seeded data, email quota, or secrets
  are required.
- These are not end-to-end tests against Supabase. Never commit test passwords,
  API keys, or other secrets.

### Frontend E2E notes

- Tests use pre-confirmed seeded demo accounts.
- `E2E_PASSWORD` supplies the shared seeded-account password and is required
  for login tests. Public-page tests do not call `e2ePassword`, but the full
  suite still requires `E2E_PASSWORD`. If it is unset, login tests fail with a
  clear error; nothing reads it from a committed file.
- Optional account overrides: `E2E_MEMBER_EMAIL`, `E2E_STAFF_EMAIL`, and
  `E2E_ADMIN_EMAIL`.
- By default, Playwright starts a local Vite server and uses
  `http://127.0.0.1:5173`. The appropriate backend and Supabase test data must
  be available.
- To test a deployed app, set `PLAYWRIGHT_BASE_URL`; no local Vite server is
  started. `PLAYWRIGHT_CHROMIUM_PATH` can select a Chromium executable.
- Tests share seeded users and run serially. Do not run them concurrently
  against the same test database.
- Browser binaries must be installed. Playwright failures may generate
  `test-results` output; test-results directories are not source changes.

## Available backend checks

Run these commands from `riverside-backend`, separately from frontend checks:

```bash
npm run typecheck
npm run lint
npm run build
npm test
```

- `pretest` runs backend typechecking before `npm test`.
- Backend typecheck, lint, and build do not require Supabase secrets.
- **Full `npm test` requires real Supabase infrastructure**, not mocks. Use a
  dedicated test project, not production, seeded according to repository
  instructions. Required environment variables are `SUPABASE_URL`,
  `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and `REAUTH_SECRET`.
- Backend integration tests sign in as seeded demo users and create/remove test
  data. No sign-up/email flows are exercised when `RCH_EMAIL_TESTS` is unset
  (the default); set `RCH_EMAIL_TESTS=1` only if you intend to send real email
  and consume shared Supabase email quota. Never commit credentials.
- Backend tests are separate from frontend tests. Do not run the suite
  concurrently against shared test data. Backend deployment installation,
  build, and startup remain Render concerns; this document does not verify
  Render dashboard settings.

## Simple local checks

Frontend:

```bash
cd riverside-frontend
npm run typecheck
npm run lint
npm run build
npm test
npm run test:e2e   # only when E2E_PASSWORD and test infrastructure are ready
```

Backend:

```bash
cd riverside-backend
npm run typecheck
npm run lint
npm run build
npm test
```

## Excluded checks

- `dev`, `preview`, and `test:watch` are not CI checks; development servers
  and watchers do not exit normally.
- Checks requiring `E2E_PASSWORD`, `RCH_EMAIL_TESTS=1`, real email delivery,
  running backend services, or Supabase test data require those prerequisites
  to be provisioned explicitly.
- Tasks requiring secrets must read them from CI/provider secret storage,
  never from committed files or logs.

## If Vercel CI is reconsidered

The currently documented Vercel CI setup **cannot** be enabled for this repo
as-is. Instructions pointing only to **Settings → CI & CD → Enable Vercel CI**
are outdated; they are not sufficient setup steps.

Current Vercel CI prerequisites include:

1. A GitHub repository with admin or write access.
2. **Turborepo 2.11.7 or later**.
3. **Vercel CLI 64.3.1 or later**.
4. A repository-root `turbo.json`.
5. CI-intended tasks tagged with `"tags": ["ci"]`.
6. No repository connections to Vercel projects on multiple teams.
7. Explicit maintainer approval; adding Turborepo conflicts with the current
   project restriction.

If those constraints are intentionally changed, convert suitable packages,
tag only checks whose dependencies, secrets, external services, caching, and
test isolation are ready, run `npx vercel@latest ci enable`, add provider CI
environment variables/secrets, and push. Verify actual runs with
`npx vercel@latest ci ls`, `npx vercel@latest ci inspect --wait`, and
`npx vercel@latest ci logs --failed`. Consider GitHub branch protection or
Vercel Deployment Checks only after a real Vercel CI run succeeds.

Source for current Vercel CI requirements:
<https://vercel.com/docs/ci> and <https://vercel.com/docs/cli/ci>.

## Validation performed

- Frontend typecheck, lint, production build, and unit/component tests:
  passed; all BrandMark and Footer checks passed, along with the 61-test set in 12 files.
- Backend typecheck, lint, and production build: passed.
- Backend full test suite: attempted but not complete. Required Supabase
  environment variables are not set in this shell. `test/auth-membership.test.ts`
  could not start; 35 tests in other test files passed and the attempted run
  reported one failed test file. This is a missing test environment, not a
  claim that backend tests pass or that application code failed.
- Frontend E2E tests: not run; `E2E_PASSWORD` and seeded test infrastructure
  are not confirmed. Backend `RCH_EMAIL_TESTS` remains unset.
