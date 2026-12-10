import { test, expect } from '@playwright/test';

test.describe('CURA Healthcare Service Login Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://katalon-demo-cura.herokuapp.com/');
    await expect(page).toHaveTitle('CURA Healthcare Service');
    await expect(page.locator('h1')).toHaveText('CURA Healthcare Service');

    await page.click('a#btn-make-appointment');
    await expect(page.locator('h2')).toHaveText('Login');
  });

  test('should login successfully', async ({ page }) => {
    await page.fill('input#txt-username', 'John Doe');
    await page.fill('input#txt-password', 'ThisIsNotAPassword');
    await page.click('button#btn-login');

    await expect(page.locator('h2')).toHaveText('Make Appointment');
    await expect(page.locator('select#combo_facility')).toBeVisible();
    await expect(page.locator('input#txt_visit_date')).toBeVisible();
  });

  test('should show error for invalid login', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://katalon-demo-cura.herokuapp.com/');
    await page.click('a#btn-make-appointment');
    await expect(page.locator('h2')).toHaveText('Login');

    await page.fill('input#txt-username', 'Invalid User');
    await page.fill('input#txt-password', 'InvalidPassword');
    await page.click('button#btn-login');

    await expect(page.locator('.text-danger')).toHaveText('Login failed! Please ensure the username and password are valid.');
    await expect(page.locator('h2')).toHaveText('Login');
    await expect(page.locator('.text-danger')).toBeVisible();

    await context.close();

  });

  
});