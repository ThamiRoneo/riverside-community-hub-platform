import { expect, test } from "@playwright/test";
import { accounts, expectRedirectToLogin, login, type Role } from "./utils/auth";

test.describe("authentication and route guards", () => {
  for (const path of ["/member", "/staff", "/admin"]) {
    test(`signed-out ${path} redirects to login`, async ({ page }) => {
      await expectRedirectToLogin(page, path);
    });
  }

  const roles: Role[] = ["member", "staff", "admin"];

  for (const role of roles) {
    test(`${role} signs in to the correct dashboard`, async ({ page }) => {
      const account = await login(page, role);

      await expect(page).toHaveURL((url) => url.pathname === account.home);
      await expect(
        page.getByRole("heading", { name: account.heading }),
      ).toBeVisible();
    });
  }

  test("a protected route survives reload and still blocks role escalation", async ({
    page,
  }) => {
    const member = await login(page, "member");
    await expect(
      page.getByRole("heading", { name: member.heading }),
    ).toBeVisible();

    // Regression for the async session restore bug: a hard reload must not
    // bounce a signed-in member back to /login.
    await page.reload();
    await expect(page).toHaveURL((url) => url.pathname === "/member");
    await expect(
      page.getByRole("heading", { name: accounts.member.heading }),
    ).toBeVisible();

    await page.goto("/admin");
    await expect(page).toHaveURL((url) => url.pathname === "/member");
    await expect(
      page.getByRole("heading", { name: accounts.member.heading }),
    ).toBeVisible();
  });
});
