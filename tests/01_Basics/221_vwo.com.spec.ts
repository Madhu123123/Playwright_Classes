import { test, expect } from '@playwright/test'


test("first test", async ({ page }) => {
    await page.goto("https://app.vwo.com/#/login");
    console.log("Title of the page is: " + await page.title());
    await expect(page).toHaveTitle("Login - VWO");

    let Email_id = await page.locator('#login-username')
    let pwd = await page.locator('[name="password"]');
    let loginbtn = await page.locator('#js-login-btn')
    let error_msg = await page.locator('#js-notification-box-msg');

    await Email_id.fill("[EMAIL_ADDRESS]");
    await pwd.fill("M@123");
    await loginbtn.click();

    console.log("The error message is: " + await error_msg.textContent());

    await expect(error_msg).toContainText("Your email, password, IP address or location did not match")


})  