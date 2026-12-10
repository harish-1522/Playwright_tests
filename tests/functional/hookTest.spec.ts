import { test, expect, type Page } from "@playwright/test";

async function openLoginPage(page: Page) {

  //login page navigation
  await page.goto("https://katalon-demo-cura.herokuapp.com/");
  await expect(page).toHaveTitle("CURA Healthcare Service");
  await expect(page.locator("h1")).toHaveText("CURA Healthcare Service");
  await page.screenshot({ path: 'screenshots/homepage.png' });
  await page.screenshot({ path: 'screenshots/login-page.png' });
  //navigate to login page
  await page.click("a#btn-make-appointment");
  await expect(page.locator("h2")).toHaveText("Login");
}

async function login(page: Page, username: string, password: string) {
  //fill login form and submit
  await page.fill("input#txt-username", username);
  await page.fill("input#txt-password", password);
  await page.click("button#btn-login");
  await page.screenshot({ path: 'screenshots/login-submit.png' });
}

test.describe("CURA Healthcare Service Login Tests", () => {
  //before each test, open the login page
  test.beforeEach(async ({ page }) => {
    await openLoginPage(page);
  });

  test("should login successfully", async ({ page }) => {
    //perform login with valid credentials
    await login(page, "John Doe", "ThisIsNotAPassword");
    //take screenshot after successful login
    await page.screenshot({ path: 'screenshots/login-success.png' });
    await expect(page.locator("h2")).toHaveText("Make Appointment");
    await expect(page.locator("select#combo_facility")).toBeVisible();
    await expect(page.locator("input#txt_visit_date")).toBeVisible();
  });

  test("should show error for invalid login", async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    await openLoginPage(page);
    await login(page, "Invalid User", "InvalidPassword");

    await expect(page.locator(".text-danger")).toHaveText(
      "Login failed! Please ensure the username and password are valid.",
    );
    await expect(page.locator("h2")).toHaveText("Login");
    await expect(page.locator(".text-danger")).toBeVisible();

    await context.close();
  });
});
