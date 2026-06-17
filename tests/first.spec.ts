// tests/first.spec.ts

import { test } from "@playwright/test";

test("First Test", async ({ page }) => {
  await page.goto(
    "https://tredgate-training-qa-hub-74e558f9052f.herokuapp.com/login",
  );
  await page.locator("#username").fill("admin");
  await page.locator("#password").fill("admin123");
  await page.locator('[data-testid="login-btn-submit"]').click();
});
