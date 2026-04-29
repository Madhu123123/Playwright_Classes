import { test, expect } from '@playwright/test'

test("Verify Error Message- test", async ({ page }) => {
    await page.goto("https://vwo.com/free-trial/?utm_medium=website&utm_source=login-page&utm_campaign=mof_eg_loginpage");

    let email_input = await page.locator('#page-v1-step1-email');

    await email_input.pressSequentially("test@gmail.com", { delay: 100 });

    await page.waitForTimeout(5000);

    let validation_text = await page.locator("//small[@class='text-danger']");

    let err_msg = await validation_text.textContent();

    await expect(page.getByText('gmail.com doesn\'t look like a')).toBeVisible();

    await expect(page.locator('#page-free-trial-signup-form-step1')).toContainText('gmail.com doesn\'t look like a business domain. Please use your business email.');

    console.log("Error Message: " + err_msg);


})
