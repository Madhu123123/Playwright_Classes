import { test, expect } from '@playwright/test'


test("first test", async ({ page }) => {
    await page.goto("https://app.vwo.com/#/login");
    console.log("Title of the page is: " + await page.title());

    await expect(page).toHaveTitle("Login - VWO");
})  