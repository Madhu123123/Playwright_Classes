import { test, expect } from '@playwright/test'


test("first test", async ({ page }) => {
    await page.goto("https://www.google.com", { timeout: 3000 })
    await page.goto("https://www.google.com", { waitUntil: "domcontentloaded" })
    await page.goto("https://www.google.com", { waitUntil: "load" })
    await page.goto("https://www.google.com", { waitUntil: "networkidle" })
    await expect(page).toHaveTitle("Google")
})


