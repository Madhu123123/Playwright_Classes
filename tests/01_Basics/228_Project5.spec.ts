import { test, expect } from '@playwright/test'

test("Profile Form", async ({ page }) => {


    await page.goto("https://app.thetestingacademy.com/playwright/tables/practice");

    let First_Name = await page.getByRole('textbox', { name: 'First name' })
    let Last_Name = await page.getByRole('textbox', { name: 'Last name' })

    let gender_male_radio = await page.getByLabel('Male', { exact: true })
    let gender_female_radio = await page.getByLabel('Female', { exact: true })


    First_Name.fill("John");
    Last_Name.fill("Doe");
    await page.waitForTimeout(5000);


    let years_of_experience = await page.getByRole('combobox', { name: 'Years of Experience' })
    years_of_experience.selectOption("2");
    await page.waitForTimeout(5000);










})
