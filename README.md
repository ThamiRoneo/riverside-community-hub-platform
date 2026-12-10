# Riverside Community Hub

Riverside Community Hub is a community platform for programmes, room and
equipment bookings, donations, membership, and role-based staff dashboards.

The repository contains two independently installed apps:

- `riverside-frontend` — React, Vite, TypeScript, and Tailwind CSS.
- `riverside-backend` — Express and TypeScript, backed by Supabase Auth and
  Postgres.

## Repository layout

```text
riverside-frontend/          React web app and Playwright browser tests
riverside-backend/           Express API, SQL migrations, and seed script
riverside-backend/migrations Supabase schema migrations, applied in order
riverside-backend/seed.js    Demo users and demo content
```

## Local development

### Prerequisites

- Node.js with npm
- A Supabase project
- The project's environment variables (see below)

### 1. Apply the database migrations

Apply the files in `riverside-backend/migrations/` in numeric order to the
Supabase project. The migrations create the schema, RLS policies, notifications,
resource surface, and donation integrity rules.

### 2. Configure and run the backend

```sh
cd riverside-backend
npm install
cp .env.example .env
```

Fill in the backend values in `.env`, then apply the demo data:

```sh
SEED_PASSWORD='<local-demo-password>' node seed.js
```

The seed script requires `SEED_PASSWORD`, upserts the fixed demo users and
content, and resets only the rows owned by the seed. Use a local-only value and
never commit it.

Start the API:

```sh
npm run dev
```

The API listens on `http://localhost:4000` by default. `GET /health` returns a
simple health response.

### 3. Configure and run the frontend

```sh
cd riverside-frontend
npm install
cp .env.example .env
```

Fill in `VITE_API_URL` and the public Supabase URL and anon key, then start the
app:

```sh
npm run dev
```

## Demo test accounts

The seeded demo database contains five pre-confirmed accounts. They all use the
same seeded demo password, set when `seed.js` runs.

| Name | Email | Role | Lands on | Notes |
| --- | --- | --- | --- | --- |
| Aisha M. | `aisha@riverside.example` | member | `/member` | Default member account for Playwright. Has a pending booking. |
| David L. | `david@riverside.example` | member | `/member` | Has an approved booking and a read notification. |
| Nandi P. | `nandi@riverside.example` | member | `/member` | Has a rejected booking and an unread notification. |
| Riverside Staff | `staff@riverside.example` | staff | `/staff` | Staff operations; cannot use admin-only actions. |
| Riverside Admin | `admin@riverside.example` | admin | `/admin` | Admin operations, reports, exports, and staff management. |

### Password handling

- `SEED_PASSWORD` sets the shared password for all seeded demo accounts.
- `E2E_PASSWORD` supplies the same password to the Playwright suite.
- The actual password is intentionally not recorded in this repository.
- All demo addresses use the reserved `.example` domain and do not receive real
  email.

### Test-account safety

- Do not create accounts, send staff invites, or exercise sign-up in automated
  tests unless you intentionally set `RCH_EMAIL_TESTS=1`. Those flows send real
  email and consume the shared Supabase email quota.
- Do not run the seed script or the integration suite against a production
  database. The backend suite signs in as the demo users, creates rows, and
  removes them in cleanup hooks.
- Preserve the demo users and content when the seeded environment is meant to
  remain available for manual checks.

## Seeded demo data

The initial demo state contains:

- 5 confirmed user profiles
- 3 programmes
- 2 facilities and 2 equipment items
- 1 campaign, **Winter Food Parcels**
- 4 donations, including one cancelled donation
- 3 bookings, covering pending, approved, and rejected states
- 2 notifications, one read and one unread

The campaign goal is `R50,000`. The seeded total is `R34,450`, which is `69%`
of the goal. The browser suite asserts those values, so changing the demo
donations will also require updating the Playwright expectation.

## Logo

The brand mark — **The Bend** — is a negative‑space river‑fold symbolising connection and care.
The mark is produced in one colour (`#111111`, dark charcoal) with a white variant for
dark backgrounds. All assets are production‑ready:

![Riverside logo — The Bend, black on white](riverside-frontend/src/assets/logo/a-bend-black.svg)
![Riverside logo — The Bend, white on dark](riverside-frontend/src/assets/logo/a-bend-white.svg)

**SVG masters** (`riverside-frontend/src/assets/logo/`):
- `a-bend-black.svg` — black master (production‑ready, 98/100 audit score)
- `a-bend-white.svg` — white variant for dark backgrounds
- `a-bend-square.svg` — symbol centred with padding (social‑avatar/master)
- `a-bend-favicon.svg` — tight square for browser tabs
- `a-bend-app-icon.svg` — white on rounded‑square tile `#111111`

**Favicon & web‑icon set** (`riverside-frontend/public/`):
- `favicon.ico` / `favicon.svg` — browser tab
- `apple-touch-icon.png` — iOS Safari pinned icon
- `icon-192.png`, `icon-512.png`, `maskable-512.png` — app icons
- `site.webmanifest` + `head-snippet.html` — PWA support

For implementation details, see the generated [head snippet](riverside-frontend/public/head-snippet.html).

## Tests

### Backend integration tests

```sh
cd riverside-backend
npm test
```

This runs the typecheck and the backend suite against the configured Supabase
project. The suite is not read-only: it uses the seeded demo users and cleans up
the rows it creates. Email-sending signup and staff-invite cases are skipped by
default; setting `RCH_EMAIL_TESTS=1` opts into sending real email.

### Frontend unit tests

```sh
cd riverside-frontend
npm test
```

`npm run typecheck` checks the frontend without running the tests.

### Browser end-to-end tests

The Playwright suite covers public deep links, the seeded campaign total,
signed-out route guards, role-based login redirects, and protected-route reloads.

Run it locally with the backend and frontend configured:

```sh
cd riverside-frontend
E2E_PASSWORD='<seeded-demo-password>' npm run test:e2e
```

Playwright starts the local Vite server when `PLAYWRIGHT_BASE_URL` is unset.

Run the same suite against the deployed app:

```sh
cd riverside-frontend
PLAYWRIGHT_BASE_URL=https://riverside-community-hub-platform.vercel.app \
E2E_PASSWORD='<seeded-demo-password>' \
PLAYWRIGHT_CHROMIUM_PATH=/usr/bin/chromium \
npm run test:e2e
```

`PLAYWRIGHT_CHROMIUM_PATH` is optional and only needed when the bundled browser
is unavailable. The default accounts can be overridden with
`E2E_MEMBER_EMAIL`, `E2E_STAFF_EMAIL`, and `E2E_ADMIN_EMAIL`.

See [the E2E README](riverside-frontend/e2e/README.md) for suite-specific notes.

## Environment variables

### Backend

| Variable | Purpose |
| --- | --- |
| `PORT` | API port; defaults to `4000`. |
| `SUPABASE_URL` | Supabase project URL. |
| `SUPABASE_ANON_KEY` | Public Supabase anon key. |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only key used by the API and seed script. |
| `CORS_ORIGIN` | Comma-separated absolute origins allowed to call the API. |
| `REAUTH_SECRET` | Signs short-lived step-up tokens for sensitive admin actions. |
| `SEED_PASSWORD` | Shared password used by `seed.js`; not needed to run the API. |

### Frontend

| Variable | Purpose |
| --- | --- |
| `VITE_API_URL` | Backend API base URL, including the `/api` prefix. |
| `VITE_SUPABASE_URL` | Public Supabase project URL. |
| `VITE_SUPABASE_ANON_KEY` | Public Supabase anon key. |

Only `VITE_*` values are exposed to the browser. Never put a service-role key in
the frontend environment.

### Test-only variables

| Variable | Purpose |
| --- | --- |
| `E2E_PASSWORD` | Password for the seeded accounts used by Playwright. |
| `E2E_MEMBER_EMAIL` | Overrides the default member login email. |
| `E2E_STAFF_EMAIL` | Overrides the default staff login email. |
| `E2E_ADMIN_EMAIL` | Overrides the default admin login email. |
| `PLAYWRIGHT_BASE_URL` | Runs Playwright against a deployed app instead of local Vite. |
| `PLAYWRIGHT_CHROMIUM_PATH` | Uses a specific Chromium binary. |
| `RCH_EMAIL_TESTS` | Set to `1` to enable real-email backend tests. Leave unset normally. |

## Deployment

The live setup uses Vercel for the frontend, Render for the backend, and Supabase
for Auth and Postgres.

- Frontend: https://riverside-community-hub-platform.vercel.app
- API: https://riverside-community-hub-platform.onrender.com
- The frontend's `vercel.json` rewrites unmatched paths to `index.html` so
  client-side routes work on direct load and reload.

Configure the same variables listed above in the Vercel and Render dashboards.
Do not commit secret values.

GitHub Actions are intentionally not used for this project. Vercel deployment
checks are the CI signal, and the Playwright suite is run manually when a browser
smoke check is needed.
