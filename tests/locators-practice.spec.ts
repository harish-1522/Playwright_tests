import { test, expect } from '@playwright/test';

// Practice locators on a site built for test automation practice
test.describe('Locator practice — the-internet.herokuapp.com', () => {
  test('login with valid credentials', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login');
    await page.getByLabel('Username').fill('tomsmith');
    await page.getByLabel('Password').fill('SuperSecretPassword!');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
  });

  test('login with invalid credentials shows error', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login');
    await page.getByLabel('Username').fill('wronguser');
    await page.getByLabel('Password').fill('wrongpass');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.locator('#flash')).toContainText('Your username is invalid!');
  });

  test('checkboxes can be checked and unchecked', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/checkboxes');
    const checkboxes = page.getByRole('checkbox');
    await checkboxes.first().check();
    await expect(checkboxes.first()).toBeChecked();
    await checkboxes.last().uncheck();
    await expect(checkboxes.last()).not.toBeChecked();
  });

  test('dropdown selection', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/dropdown');
    const dropdown = page.locator('#dropdown');
    await dropdown.selectOption('1');
    await expect(dropdown).toHaveValue('1');
  });

  test('dynamic loading — wait for hidden element', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');
    await page.getByRole('button', { name: 'Start' }).click();
    await expect(page.locator('#finish')).toHaveText('Hello World!', { timeout: 10_000 });
  });

  test('handle JavaScript alert', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    page.on('dialog', (dialog) => dialog.accept());
    await page.getByRole('button', { name: 'Click for JS Alert' }).click();
    await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
  });
});
