import { test, expect, type Page } from '@playwright/test';

async function openLoginPage(page: Page) {
  await page.goto('https://katalon-demo-cura.herokuapp.com/');
  await expect(page).toHaveTitle('CURA Healthcare Service');
  await expect(page.locator('h1')).toHaveText('CURA Healthcare Service');

  await page.click('a#btn-make-appointment');
  await expect(page.locator('h2')).toHaveText('Login');
}

async function login(page: Page) {
  await page.fill('input#txt-username', 'John Doe');
  await page.fill('input#txt-password', 'ThisIsNotAPassword');
  await page.click('button#btn-login');
  await expect(page.locator('h2')).toHaveText('Make Appointment');
}

test.describe('Book Appointment Tests', () => {
  test.beforeEach(async ({ page }) => {
    await openLoginPage(page);
    await login(page);
  });

  test('should book an appointment successfully', async ({ page }) => {
    //asssert default option
// one value 
    //expect(await page.locator('#combo_facility').inputValue()).toBe('Tokyo CURA Healthcare Center');
    //await expect(page.locator('#combo_facility')).toHaveValue('Tokyo CURA Healthcare Center');

    // how to get all the elements from dropdown
    const options = await page.locator('#combo_facility option').allTextContents();
    console.log(options);
    // and then select the desired option from the dropdown and select Tokyo CURA Healthcare Center
    await page.locator('#combo_facility').selectOption('Tokyo CURA Healthcare Center');
    await expect(page.locator('#combo_facility')).toHaveValue('Tokyo CURA Healthcare Center');
    // assert the selected option is now 'Tokyo CURA Healthcare Center'
    const selectedOption = await page.locator('#combo_facility').inputValue();
    console.log('Selected option:', selectedOption);
    expect(selectedOption).toBe('Tokyo CURA Healthcare Center');
    // assert if the selected option is correct then true
    expect(selectedOption === 'Tokyo CURA Healthcare Center').toBe(true);
    // assert if the selected option is not correct then false
    expect(selectedOption !== 'Tokyo CURA Healthcare Center').toBe(false);
    // make scre
    await page.screenshot({ path: 'selected_option.png' });
    

    // await page.locator('#combo_facility').selectOption('Hongkong CURA Healthcare Center');
    await page.locator('#chk_hospotal_readmission').check();
    await page.locator('#radio_program_medicaid').check();
    await page.locator('#txt_visit_date').click();
    await page.getByRole('cell', { name: '24' }).click();
    await page.locator('#txt_comment').fill('This is booking for medical checkup');
    await page.locator('#btn-book-appointment').click();

    await expect(page.locator('h2')).toHaveText('Appointment Confirmation');
  });
});

    