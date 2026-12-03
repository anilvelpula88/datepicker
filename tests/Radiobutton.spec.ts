import { test, expect } from '@playwright/test';
test('radiobutton', async ({ page }) => {

    page.goto('https://testautomationpractice.blogspot.com/?utm_source=chatgpt.com');
    await page.waitForTimeout(4000);
    // page.locator('#female').click();
    // await page.waitForTimeout(4000);
    // await page.getByLabel('Saturday').check()
    // // await page.getByRole('checkbox', { name: 'Saturday' }).check();
    // // await page.getByText('Saturday').click();
    // // await page.locator('#saturday').check();
    // await expect(page.getByLabel('Saturday')).toBeChecked();
    // await page.locator('#country').selectOption('India');
    // await page.locator('#datepicker').click();
    // await page.locator('.ui-icon-circle-triangle-e').click();
    await page.locator('#txtDate').click();
    await page.locator('.ui-datepicker-year').selectOption('2024');
    await page.locator('.ui-datepicker-month').selectOption('Jan');
    await page.locator('a[data-date="8"]').click();
    

    // <a class="ui-state-default ui-state-active" href="#" aria-current="true" data-date="8">8</a>
    // await page.locator('a[data-date="8"]').click();
    await page.waitForTimeout(4000);
    // await page.selectOption('#country', 'France');
    // await page.locator('#country').selectOption({``label: 'India'``});`



    await page.waitForTimeout(4000);

});

// <input class="form-check-input" id="male" name="gender" type="radio" value="male">