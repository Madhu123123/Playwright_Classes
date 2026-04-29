import {test, expect} from '@playwright/test'

test('should have the correct title', async ({page}) => {
  await page.goto('https://app.vwo.com')
  const title = await page.title()
  console.log('Page title:', title);
  await expect(title).toBe('Login - VWO')
  await expect(page).toHaveTitle('Login - VWO');
})