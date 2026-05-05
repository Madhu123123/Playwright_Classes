import { test, expect } from "@playwright/test";

test("TTA_Bank signup Verify the Balance", async ({ page }) => {
    await page.goto("https://tta-bank-digital-973242068062.us-west1.run.app/");
    await page.getByRole('button', { name: 'Sign Up' }).click();

    let first_name = await page.getByRole('textbox', { name: 'John Doe' })
    let email = await page.getByRole('textbox', { name: 'you@example.com' })
    let password = await page.locator('input[type="password"]')
    let create_Account = await page.getByRole('button', { name: 'Create Account' })

    await first_name.fill("John");
    await email.fill("john.doe@example.com");
    await password.fill("password123");
    await create_Account.click();

    let balance_Text = await page.locator(".mt-2.text-3xl.font-bold").textContent();
    console.log("Balance Text : " + balance_Text);

    await page.waitForTimeout(5000);

    await page.locator("//button[normalize-space()='Transfer Funds']").click();
    await page.waitForTimeout(5000);

    await page.locator('input[type="number"]').fill("5000");
    await page.locator(':text-is("Continue")').click();
    await page.waitForTimeout(5000);


    await page.locator(':text-is("Confirm Transfer")').click();
    await page.locator('button').filter({ hasText: 'Dashboard' }).click();


    const After_Transfer_Balance = await page.locator(".mt-2.text-3xl.font-bold").textContent();
    console.log("After Transfer Balance Text : " + After_Transfer_Balance);





})