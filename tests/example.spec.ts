import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://automationexercise.com/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle("Automation Exercise");
});

test('Verify product quantity in cart', async ({ page }) => {
  
// 1. Launch browser
// 2. Navigate to url 'http://automationexercise.com'
await page.goto('https://automationexercise.com/');

// 3. Verify that home page is visible successfully
await expect.soft(page).toHaveTitle("Automation Exercise");

// 4. Click 'View Product' for first product on home page
await page.locator('.features_items > div:nth-of-type(2) .choose').click()

// 5. Verify product detail is opened
await expect(page.locator('div.product-information h2')).toBeVisible()
await expect(page.locator('input#quantity')).toBeVisible()
await expect(page.locator('button.btn.btn-default.cart')).toBeVisible()
await expect(page).toHaveScreenshot('detail_product.png',{
  mask:[page.locator(".product-information>span>span")]
})

// 6. Increase quantity to 4
await page.locator('input#quantity').fill('4')

// 7. Click 'Add to cart' button
await page.locator('button.btn.btn-default.cart').click()

// 8. Click 'View Cart' button
await page.locator(".modal-content a[href='/view_cart']").click()

// 9. Verify that product is displayed in cart page with exact quantity
await expect(page.locator('button.disabled')).toHaveText('4')

});