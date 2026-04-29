import { test, expect } from '@playwright/test'

test("Print Swiggy restaurant names above 4.5 rating", async ({ page }) => {

    // Step 1: Go to Swiggy search page
    await page.goto("https://www.swiggy.com/search?query=Roll");

    // Step 2: Click on the "Restaurants" tab
    await page.locator('button:has-text("Restaurants")').click();

    // Step 3: Wait for restaurant cards to load
    await page.waitForTimeout(3000);

    // Step 4: Get all restaurant card links that have aria-label starting with "Restaurant name:"
    const restaurantCards = page.locator('a[aria-label^="Restaurant name:"]');
    const count = await restaurantCards.count();
    console.log(`Total restaurants found: ${count}`);

    // Step 5: Loop through each card and filter by rating > 4.5
    for (let i = 0; i < count; i++) {

        const ariaLabel = await restaurantCards.nth(i).getAttribute('aria-label');

        if (ariaLabel) {
            // Extract restaurant name from aria-label
            const nameMatch = ariaLabel.match(/Restaurant name: ([^,]+)/);
            // Extract rating from aria-label
            const ratingMatch = ariaLabel.match(/Rating: ([0-9.]+)/);

            if (nameMatch && ratingMatch) {
                const name = nameMatch[1].trim();
                const rating = parseFloat(ratingMatch[1]);

                if (rating > 4.5) {
                    console.log(`⭐ Restaurant: ${name} | Rating: ${rating}`);
                }
            }
        }
    }
});
