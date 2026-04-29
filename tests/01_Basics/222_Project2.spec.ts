import { test, expect } from '@playwright/test'


test("cura application", async ({ page }) => {
    await page.goto("https://katalon-demo-cura.herokuapp.com/");
    console.log("Title of the page is: " + await page.title());
    await expect(page).toHaveTitle("CURA Healthcare Service");

    let mke_apt = await page.locator('#btn-make-appointment');
    await mke_apt.click();


    let user_name = await page.locator('#txt-username');
    let password = await page.locator('#txt-password');

    await user_name.fill("John Doe");
    await password.fill("JohnDoe123");

    let loginbtn = await page.locator('#btn-login');
    await loginbtn.click();

    console.log("URL of the page is: " + page.url());
    await expect(page).toHaveTitle("CURA Healthcare Service");





});
