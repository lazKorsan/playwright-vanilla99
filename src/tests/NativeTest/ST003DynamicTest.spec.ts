import { test, expect } from '@playwright/test';

// Dosyadaki BÜTÜN describe ve test bloklarından önce çalışır
test.beforeEach(async ({ page }) => {
    await page.goto('https://qa.loyalfriendcare.com/en');
});

test.afterEach(async ({ page }) => {
    // BÜTÜN testlerden sonra çalışır
});

test.describe('Grup 1', () => {
    test('Test A', async ({ page }) => {
        // Test A kodları buraya
    });
});

test.describe('Grup 2', () => {
    test('Test B', async ({ page }) => {
        // Test B kodları buraya
    });
});