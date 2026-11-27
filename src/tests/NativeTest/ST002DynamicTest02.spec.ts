import { test, expect } from '@playwright/test';

test.describe('Kayıt ve Giriş Testleri', () => {
    // 1. Tüm gruptan önce SADECE 1 KEZ çalışır
    test.beforeAll(async () => {
        // Örn: Veritabanı bağlantısı veya test verisi hazırlığı
    });

    // 2. Gruptaki HER BİR testten önce tekrar çalışır
    test.beforeEach(async ({ page }) => {
        await page.goto('https://qa.loyalfriendcare.com/en');
    });

    test('TC01 - Pozitif Kayıt', async ({ page }) => {
        // Test adımları...
    });

    test('TC02 - Negatif Kayıt', async ({ page }) => {
        // Test adımları...
    });

    // 3. Gruptaki HER BİR testten sonra tekrar çalışır
    test.afterEach(async ({ page }) => {
        // Örn: Ekran görüntüsü alma veya oturum kapatma
    });

    // 4. Tüm grup bittikten sonra SADECE 1 KEZ çalışır
    test.afterAll(async () => {
        // Örn: Oluşturulan test verilerini temizleme
    });
});