// import { test, expect } from '@playwright/test';

// test('Verify title', async ({ page }) => {
//   await page.goto('https://www.google.com');

//   await page.waitForTimeout(4000);

//   await expect(page).toHaveTitle('Google');
//   await page.getByRole('combobox',{name : 'search'}).fill('Devi');
//   await page.getByRole('button',{name : 'Google search'}).click();
//   await page.getByRole('checkbox', { name: ' I'm not a robot' }).check();

//   await page.waitForTimeout(4000);

// });


// import { test, expect } from '@playwright/test';

// test('Verify title', async ({ page }) => {

//     await page.goto('https://www.google.com');

//     await page.waitForTimeout(4000);

//     // Verify page title
//     await expect(page).toHaveTitle('Google');

//     // Enter search text
//     await page.getByRole('combobox', { name: 'Search' }).fill('Devi');

//     // Click Google Search button
//     await page.getByRole('button', { name: 'Google Search' }).click();

//     await page.waitForTimeout(4000);

// });

import { test, expect } from '@playwright/test';

test('Verify Google search box', async ({ page }) => {

    await page.goto('https://www.google.com');

    await expect(page).toHaveTitle('Google');

    // Enter search text
    const searchBox = page.getByRole('combobox', { name: 'Search' });

    await searchBox.fill('Devi');

    // Verify entered text
    await expect(searchBox).toHaveValue('Devi');

});