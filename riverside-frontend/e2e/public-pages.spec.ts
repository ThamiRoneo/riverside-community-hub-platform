import { expect, test } from "@playwright/test";

test.describe("public deployed flows", () => {
  const pages = [
    ["/", "A hub for learning, connection, and care."],
    ["/programmes", "Programmes"],
    ["/facilities", "Rooms & Equipment"],
    ["/donate", "Support the campaign"],
  ] as const;

  for (const [path, heading] of pages) {
    test(`deep link ${path} resolves and renders`, async ({ page }) => {
      const response = await page.goto(path);

      expect(response?.status()).toBe(200);
      await expect(page.getByRole("heading", { name: heading })).toBeVisible();
    });
  }

  test("donate page shows the seeded campaign total and progress", async ({
    page,
  }) => {
    await page.goto("/donate");

    await expect(page.getByText("R34,450")).toBeVisible();
    await expect(page.getByRole("progressbar")).toHaveAttribute(
      "aria-valuetext",
      /69% of the R50,000 goal/,
    );
  });
});
