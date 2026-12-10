import { test, expect } from '@playwright/test';

// Browser testing practice on https://practicesoftwaretesting.com (Toolshop demo)
test.describe('Toolshop browser tests', () => {

  // Runs automatically BEFORE EVERY test in this describe block.
  // '/' resolves against baseURL from playwright.config.ts
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('homepage loads and shows products', async ({ page }) => {
    await expect(page).toHaveTitle(/Practice Software Testing/);
    // Wait for product cards to appear
    const products = page.locator('a.card');
    await expect(products.first()).toBeVisible();
    const count = await products.count();
    console.log(`Found ${count} products on the homepage`);
    expect(count).toBeGreaterThan(0);
  });

  test('search for a product', async ({ page }) => {
    await page.getByTestId('search-query').fill('Hammer');
    await page.getByTestId('search-submit').click();
    await expect(page.getByTestId('search-caption')).toContainText('Hammer');
    const results = page.locator('a.card');
    await expect(results.first()).toBeVisible();
  });


  test('increase quantity and click on add-to-cart', async ({ page }) => {
    // Click the first product card
    await page.locator('a.card').first().click();
    // Increase quantity
    const quantityInput = page.getByTestId('quantity');
    await quantityInput.fill('2');
    // Click add-to-cart
    await page.getByTestId('add-to-cart').click();
    // Verify cart quantity
    await expect(page.getByTestId('cart-quantity')).toHaveText('2');

    // search if 2 quantity is reflected in the cart and take screenshot
    await page.getByTestId('nav-cart').click();
    await expect(page.getByTestId('cart-quantity')).toHaveText('2');
    await page.screenshot({ path: 'cart-quantity.png' });
  });

  // and user clicks on continue shopping
  test('continue shopping from cart', async ({ page }) => {
    // cart icon only appears when the cart has something in it — add an item first
    await page.locator('a.card').first().click();
    await page.getByTestId('add-to-cart').click();
    await expect(page.getByTestId('cart-quantity')).toHaveText('1');

    await page.getByTestId('nav-cart').click();
    await page.getByTestId('continue-shopping').click();
    await expect(page).toHaveURL(/practicesoftwaretesting\.com\/?$/);
  });

  
  // test('open product details and add to cart', async ({ page }) => {
  //   await page.goto(baseURL);
  //   // Click the first product card
  //   await page.locator('a.card').first().click();
  //   // Product detail page shows name, price and add-to-cart button
  //   await expect(page.getByTestId('product-name')).toBeVisible();
  //   await expect(page.getByTestId('unit-price')).toBeVisible();
  //   await page.getByTestId('add-to-cart').click();
  //   // Cart badge shows 1 item
  //   await expect(page.getByTestId('cart-quantity')).toHaveText('1');
  // });

  // test('navigate to contact page via menu', async ({ page }) => {
  //   await page.goto(baseURL);
  //   await page.getByTestId('nav-contact').click();
  //   await expect(page.getByRole('heading', { name: 'Contact' })).toBeVisible();
  // });

  // test('has correct page title', async ({ page }) => {
  //   await page.goto('https://practicesoftwaretesting.com');
  //   await expect(page).toHaveTitle(/Practice Software Testing - Toolshop/);
  // });

  // test('search hammer, add to cart and verify item in cart', async ({ page }) => {
  //   // Step 1: open the home page
  //   await page.goto(baseURL);

  //   // Step 2: search for "Hammer"
  //   await page.getByTestId('search-query').fill('Hammer');
  //   await page.getByTestId('search-submit').click();

  //   // Step 3: wait until the search results have actually loaded
  //   await expect(page.getByTestId('search-caption')).toContainText(/hammer/i);
  //   // Select the first card whose name contains "Hammer" (waits until one appears)
  //   const hammerCard = page.locator('a.card').filter({ hasText: /hammer/i }).first();
  //   await hammerCard.click();

  //   // Step 4: on the product page, remember the product name
  //   const productName = (await page.getByTestId('product-name').textContent())?.trim() ?? '';
  //   console.log(`Selected product: ${productName}`);
  //   expect(productName.toLowerCase()).toContain('hammer');

  //   // Step 5: add it to the cart
  //   await page.getByTestId('add-to-cart').click();

  //   // Step 6: wait for the cart badge to show 1 item
  //   await expect(page.getByTestId('cart-quantity')).toHaveText('1');

  //   // Step 7: click on the cart icon
  //   await page.getByTestId('nav-cart').click();

  //   // Step 8: verify the same product is listed in the cart with quantity 1
  //   await expect(page.getByTestId('product-title')).toContainText(productName);
  //   await expect(page.getByLabel(`Quantity for ${productName}`)).toHaveValue('1');
  // });

  // test('user scroll to handtools and filter by hammer', async ({ page }) => {
  //   // Step 1: open the home page
  //   await page.goto(baseURL);

  //   // Step 2: scroll to the "Hammer" category filter in the left sidebar and tick it
  //   const hammerFilter = page.getByLabel('Hammer', { exact: true });
  //   await hammerFilter.scrollIntoViewIfNeeded();
  //   await hammerFilter.check();

  //   // Step 3: wait for the filtered results and verify they are hammers
  //   const firstProduct = page.locator('a.card').first();
  //   await expect(firstProduct).toBeVisible();
  //   await expect(firstProduct.getByTestId('product-name')).toContainText(/hammer/i);
  // });

  // // One continuous flow: the user is already on the site — no need to re-open URLs between steps.
  // // (Each Playwright test starts a FRESH session with an empty cart, so "remove item" and
  // //  "verify cart empty" must continue from the same test, not start from scratch.)
  // test('add item to cart, remove it and verify cart is empty', async ({ page }) => {
  //   // Step 1: open the home page (only once!)
  //   await page.goto(baseURL);

  //   // Step 2: open the first product and add it to the cart
  //   await page.locator('a.card').first().click();
  //   await page.getByTestId('add-to-cart').click();
  //   await expect(page.getByTestId('cart-quantity')).toHaveText('1');

  //   // Step 3: user is already on the site — just click the cart icon
  //   await page.getByTestId('nav-cart').click();
  //   await expect(page.getByTestId('product-title')).toBeVisible();

  //   // Step 4: click the red X (remove/cancel) button on the cart line
  //   await page.locator('tbody tr .btn-danger').first().click();

  //   // Step 5: verify the item was removed and the cart is empty
  //   await expect(page.getByRole('alert', { name: 'Product deleted.' })).toBeVisible();
  //   await expect(page.getByText('The cart is empty. Nothing to display.')).toBeVisible();
  // });

});
