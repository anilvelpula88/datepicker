import { test, expect } from '@playwright/test';
test('amazonsearch', async ({ page }) => {
    await page.goto('https://www.amazon.in/');
    await page.locator('#twotabsearchtextbox').fill('iphone');
    await page.locator('#nav-search-submit-button').click();
    await page.locator('img.s-image').first().click();
    await page.screenshot({
        path : 'iphone.png',
        fullPage: false,
        timeout : 6000
    });
});