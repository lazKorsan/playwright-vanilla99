import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    await page.goto('https://qa.loyalfriendcare.com/en');
    await expect(page.getByRole('heading', { name: 'TOP-TIER ATTENTION FOR YOUR' })).toBeVisible();
    await page.getByRole('link', { name: ' Sign Up' }).click();
    await expect(page.getByRole('heading', { name: 'LoyalFriendCare' })).toBeVisible();

    await page.getByRole('textbox', { name: 'User Name' }).fill('ahmet');

    const mailID=Math.floor(Math.random()*1000000)+1111111;
    const mail=`ahmet${mailID}@loayalfriendcare.com`;


    await page.getByRole('textbox', { name: 'E-Mail Address' }).fill(mail);

    await page.getByRole('textbox', { name: 'Password must be at least 8' }).fill('Query.2026!');

    await page.getByRole('textbox', { name: 'Confirm Password' }).fill('Query.2026!');
    await page.getByRole('button', { name: 'Sign Up' }).click();
    await expect(page.locator('#top_menu')).toContainText('ahmet');
    await expect(page.getByText('ahmet', { exact: true })).toBeVisible();
});