import { expect, test } from "@playwright/test";

test("Playwright Asserts", async ({ page }) => {
  await page.goto(
    "https://tredgate-training-qa-hub-74e558f9052f.herokuapp.com/login",
  );
  await page.locator("#username").fill("admin");
  await page.locator("#password").fill("admin123");
  await page.locator('[data-testid="login-btn-submit"]').click();
  await expect(
    page.locator('[data-testid="dashboard-card-total-defects"]'),
    "Moje zpráva",
  ).toBeVisible();
  await expect(
    page.locator('[data-testid="sidebar-link-dashboard"]'),
  ).toHaveText("Dashboard");
  await expect(page).toHaveScreenshot("dashboard_page.png");
});
