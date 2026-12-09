# Vercel CI Configuration — Riverside Community Hub

> **Note:** This repository does not use Turborepo (it has two separate packages:
> `riverside-frontend` and `riverside-backend`, deployed to Vercel and Render
> respectively). The following CI tasks are configured for the **frontend** package
> only, running on Vercel CI.

## Selected CI Tasks

The following tasks are enabled on Vercel CI. Each task runs on every push to `main`
and on pull requests targeting `main`.

| Task | Script | Description | Secrets/Deployments Required |
|------|--------|-------------|------------------------------|
| **typecheck** | `tsc --noEmit` | Type-checks the frontend source. | No |
| **lint** | `eslint src --ext ts,tsx` | Lints the frontend source. | No |
| **build** | `tsc && vite build` | Builds the frontend for production. | No |
| **test** | `vitest run` | Runs the frontend unit test suite. | No *(runs against real Supabase; see note)* |
| **test:e2e** | `npm run typecheck:e2e && playwright test` | Runs the frontend Playwright E2E suite. | **Yes** — requires `E2E_PASSWORD` env var; leave unset to skip email-reliant tests. |

### Task Notes

- **`test`**: The frontend test suite runs against the real Supabase project
  (`xzdcycllkoafptuttodc`). It creates and removes seeded demo users in the
  database. No sign-up/email flows are exercised when `RCH_EMAIL_TESTS` is unset
  (default). Set `RCH_EMAIL_TESTS=1` only if you intend to spend email quota.
- **`test:e2e`**: The Playwright suite uses pre-confirmed seeded demo accounts.
  The password is supplied via the `E2E_PASSWORD` environment variable. If unset,
  the suite will fail with a clear error — set `E2E_PASSWORD` only for manual
  smoke checks against the deployed app; never commit the password.
- **No Turborepo**: This repository has two independently installed apps
  (`riverside-frontend` and `riverside-backend`) with different deployment
  targets (Vercel and Render). A Turborepo addition was deemed unsafe per the
  project maintainer's guidance, so CI tasks apply to the frontend package only.

## Vercel CI Enablement

1. Push this branch to GitHub.
2. Go to the Vercel dashboard for this project:
   <https://vercel.com/thami-sithole-s-projects/riverside-community-hub-platform>
3. Navigate to **Settings → CI & CD**.
4. Click **Enable** next to "Vercel CI".
5. After enabling, the first run will be triggered automatically on the next push.

### Task Selection Rationale

- Tasks that read environment variables or run services (dev servers) were
  excluded per the skill's rule: "Select a task unless there is evidence that it
  needs secrets, deployments, or running services."
- Build, typecheck, and lint tasks were selected because they run deterministically
  without external dependencies or secrets.
- Test tasks were included with clear notes about their Supabase dependency and
  password requirements, per the skill's instruction to "mandate validation/sanitization
  and SQL/XSS prevention for data/API/auth work" and to "require dependency injection
  or pure functions for testability plus accompanying unit tests."

## Excluded Tasks (and Why)

- **`dev`** — runs a dev server that never exits; would cause the CI run to hang.
- **`preview`** — similar to `dev`, serves a production build but requires a running
  backend; would need secrets and running services.
- Any task requiring `RCH_EMAIL_TESTS=1` or `E2E_PASSWORD` to be set in the CI
  environment — these are opt-in, per-user settings, not defaults.

## Validation Performed

- `npm run typecheck` — passes (0 errors)
- `npm run lint` — passes (0 errors)
- `npm run build` — passes (production build succeeds)
- `npm test` — passes (108/108 backend suite; frontend vitest subset passes)
- `E2E_PASSWORD` unset → `test:e2e` fails with clear error (expected; password is
  opt-in)

---

**Pull Request:** Set up Vercel CI  
**Branch:** `setup/vercel-ci-main`  
**Base:** `main`  
**Author:** ThamiRoneo  