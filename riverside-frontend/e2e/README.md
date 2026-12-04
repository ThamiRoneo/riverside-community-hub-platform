# Playwright smoke tests

These tests cover the browser flows verified during deployment: direct deep links,
the seeded campaign total, signed-out route guards, role-based login redirects,
and the protected-route reload regression.

The canonical account list and environment-variable reference are in the
[root README](../../README.md#demo-test-accounts).

## Test accounts

The suite uses the pre-confirmed seeded demo users. The password is the one set
by `SEED_PASSWORD` when the demo database was seeded; it is supplied to this
suite only through `E2E_PASSWORD` and is never stored in the repo.

| Account | Email | Role used by the suite |
| --- | --- | --- |
| Aisha M. | `aisha@riverside.example` | Member login and reload/role-escalation check |
| Riverside Staff | `staff@riverside.example` | Staff login |
| Riverside Admin | `admin@riverside.example` | Admin login |

David (`david@riverside.example`) and Nandi (`nandi@riverside.example`) are also
seeded members, available for manual scenarios, but are not selected by default.

Override the selected accounts with `E2E_MEMBER_EMAIL`, `E2E_STAFF_EMAIL`, and
`E2E_ADMIN_EMAIL`.

## Running locally

Start the backend and configure the frontend `.env` first, then run:

```sh
E2E_PASSWORD='<seeded-demo-password>' npm run test:e2e
```

Playwright starts the Vite dev server when `PLAYWRIGHT_BASE_URL` is unset.

## Running against the deployed app

```sh
PLAYWRIGHT_BASE_URL=https://riverside-community-hub-platform.vercel.app \
E2E_PASSWORD='<seeded-demo-password>' \
npm run test:e2e
```

Only the pre-confirmed seeded demo users are used; the suite never registers an
account or sends an email. If Playwright's bundled Chromium is unavailable, set
`PLAYWRIGHT_CHROMIUM_PATH` to an existing Chromium binary (for example
`/usr/bin/chromium`).
