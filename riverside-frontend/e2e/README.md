# Playwright smoke tests

These tests cover the browser flows verified during deployment: direct deep links,
the seeded campaign total, signed-out route guards, role-based login redirects,
and the protected-route reload regression.

## Running locally

```sh
npm run test:e2e
```

Playwright starts the Vite dev server when `PLAYWRIGHT_BASE_URL` is unset.

## Running against the deployed app

```sh
PLAYWRIGHT_BASE_URL=https://riverside-community-hub-platform.vercel.app \
E2E_PASSWORD=<seeded-demo-password> \
npm run test:e2e
```

Only pre-confirmed seeded demo users are used; the suite never registers an
account or sends an email. Supply the password through `E2E_PASSWORD` and never
commit it. The seeded email addresses default to `aisha@riverside.example`,
`staff@riverside.example`, and `admin@riverside.example`; override them with
`E2E_MEMBER_EMAIL`, `E2E_STAFF_EMAIL`, and `E2E_ADMIN_EMAIL` if needed.

If Playwright's bundled Chromium is unavailable, set
`PLAYWRIGHT_CHROMIUM_PATH` to an existing Chromium binary (for example
`/usr/bin/chromium`).
