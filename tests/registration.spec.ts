import { test, expect } from '@playwright/test';

test('registrationfrom', async ({ page }) => {
    await page.goto('https://demo.nopcommerce.com/register');
    await page.getByLabel('You are a human error').check();
    await page.getByLabel('Male').check();
    await page.getByLabel('First name:').fill('Arm');
    await page.getByLabel('Last name:').fill('tester');
    await page.getByLabel('Email:').fill('arm64test.143143@gmail.com');
    await page.getByLabel('Company name:').fill('tcs');
    await page.getByLabel('Newsletter').uncheck();
    await page.getByLabel('Password:').fill('Arm64@123');
    await page.getByLabel('Confirm password:').fill('Arm64@123');
    await page.getByRole('button', { name: 'Register' }).click();
    await page.waitForTimeout(5000);
    await expect(page.getByText('Your registration completed')).toBeVisible();


});