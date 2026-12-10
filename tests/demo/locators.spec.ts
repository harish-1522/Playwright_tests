import { test, expect } from '@playwright/test';

test.describe('Book Appointment Tests', () => {
  test.beforeEach(async ({ page }) => {
    //navigate to the homepage and take a screenshot of the homepage
    await page.goto('https://katalon-demo-cura.herokuapp.com/');
    await page.screenshot({ path: 'screenshots/homepage.png' });
    await expect(page).toHaveTitle('CURA Healthcare Service');
    await expect(page.locator('h1')).toHaveText('CURA Healthcare Service');
    //navigate to the login page and take a screenshot of the login page
    await page.screenshot({ path: 'screenshots/login-page.png' });
    //navigate to the login page and take a screenshot of the login page

   /**
    * 1. actions
    * 2. press
    * 3. single click
    * 4. double click
    * 5. hover
    * 6. timeout if slow 
    *     */

    await page.click('a#btn-make-appointment');
    
    await expect(page.locator('h2')).toHaveText('Login');
    //fill login form and submit
    await page.fill('input#txt-username', 'John Doe');
    await page.fill('input#txt-password', 'ThisIsNotAPassword');
    await page.click('button#btn-login');
    await page.screenshot({ path: 'screenshots/login-success.png' });
    //verify that the user is on the make appointment page
    //should i wait for proper screenshot as script is quick
    
    await page.screenshot({ path: 'screenshots/make-appointment-page.png' });
    await expect(page.locator('h2')).toHaveText('Make Appointment');
  });

  test('should book an appointment successfully', async ({ page }) => {
    //select facility, apply for hospital readmission, choose healthcare program, select visit date, and fill comment
    await page.locator('#combo_facility').selectOption('Hongkong CURA Healthcare Center');
    await page.locator('#chk_hospotal_readmission').check();
    await page.locator('#radio_program_medicaid').check();
    await page.locator('#txt_visit_date').click();
    await page.getByRole('cell', { name: '24' }).click();
    await page.locator('#txt_comment').fill('This is booking for medical checkup');
    await page.locator('#btn-book-appointment').click();

    //verify that the appointment confirmation page is displayed
    await page.screenshot({ path: 'screenshots/appointment-confirmation-page.png' });
    await expect(page.locator('h2')).toHaveText('Appointment Confirmation');
  });

});

