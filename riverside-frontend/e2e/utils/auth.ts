import { expect, type Page } from "@playwright/test";

export const accounts = {
  member: {
    email: process.env.E2E_MEMBER_EMAIL ?? "aisha@riverside.example",
    home: "/member",
    heading: "Member dashboard",
  },
  staff: {
    email: process.env.E2E_STAFF_EMAIL ?? "staff@riverside.example",
    home: "/staff",
    heading: "Staff dashboard",
  },
  admin: {
    email: process.env.E2E_ADMIN_EMAIL ?? "admin@riverside.example",
    home: "/admin",
    heading: "Admin dashboard",
  },
} as const;

export type Role = keyof typeof accounts;

/**
 * The password is deliberately not stored in the repo. Supply it with
 * E2E_PASSWORD when running against the seeded Supabase project.
 */
function e2ePassword(): string {
  const password = process.env.E2E_PASSWORD;
  if (!password) {
    throw new Error(
      "E2E_PASSWORD is required for the seeded demo accounts. Do not commit it.",
    );
  }
  return password;
}

export async function login(page: Page, role: Role) {
  const account = accounts[role];

  await page.goto("/login");
  await page.getByPlaceholder("Email address").fill(account.email);
  await page.getByPlaceholder("Password").fill(e2ePassword());
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL((url) => url.pathname === account.home);

  return account;
}

export async function expectRedirectToLogin(page: Page, path: string) {
  await page.goto(path);
  await expect(page).toHaveURL((url) => url.pathname === "/login");
  await expect(page.getByRole("heading", { name: "Log in" })).toBeVisible();
}
