import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {

    // Open the website
    await page.goto('https://www.saucedemo.com/');

    // Login
    await page.getByPlaceholder('Username')
        .fill('standard_user');

    await page.getByPlaceholder('Password')
        .fill('secret_sauce');

    await page.getByRole('button', {
        name: 'Login'
    }).click();

    // Locate the Backpack
    const product = page.locator('.inventory_item')
        .filter({ hasText: 'Sauce Labs Backpack' });

    // Add product to cart
    await product.getByRole('button', {
        name: 'Add to cart'
    }).click();

    // Open shopping cart
    await page.locator('.shopping_cart_link').click();

});


test('TC-CHK-001: Verify successful checkout with valid customer information', async ({ page }) => {

    // Open checkout page
    await page.getByRole('button', {
        name: 'Checkout',
        exact: true
    }).click();

    // Verify checkout page opens
    await expect(page)
        .toHaveURL(/checkout-step-one\.html$/);

    // Fill customer information
    await page.getByPlaceholder('First Name')
        .fill('Raj');

    await page.getByPlaceholder('Last Name')
        .fill('Silva');

    await page.getByPlaceholder('Zip/Postal Code')
        .fill('10100');

    // Verify entered information
    await expect(page.getByPlaceholder('First Name'))
        .toHaveValue('Raj');

    await expect(page.getByPlaceholder('Last Name'))
        .toHaveValue('Silva');

    await expect(page.getByPlaceholder('Zip/Postal Code'))
        .toHaveValue('10100');


// Click Continue
await page.getByRole('button', {
    name: 'Continue',
    exact: true
}).click();

// Verify checkout overview page
await expect(page)
    .toHaveURL(/checkout-step-two\.html$/);

// Verify the correct product
await expect(page.locator('.inventory_item_name'))
    .toHaveText('Sauce Labs Backpack');

// Verify product quantity
await expect(page.locator('.cart_quantity'))
    .toHaveText('1');



// Extract price information
const subtotalText = await page
    .locator('.summary_subtotal_label')
    .textContent();

const taxText = await page
    .locator('.summary_tax_label')
    .textContent();

const totalText = await page
    .locator('.summary_total_label')
    .textContent();

// Convert strings into numbers
const subtotal = Number(
    subtotalText.replace('Item total: $', '')
);

const tax = Number(
    taxText.replace('Tax: $', '')
);

const actualTotal = Number(
    totalText.replace('Total: $', '')
);

// Calculate expected total
const expectedTotal = subtotal + tax;

// Verify price calculation
expect(actualTotal).toBeCloseTo(expectedTotal, 2);

// Print results
console.log('Subtotal:', subtotal);
console.log('Tax:', tax);
console.log('Expected total:', expectedTotal);
console.log('Actual total:', actualTotal);



// Click Finish
await page.getByRole('button', {
    name: 'Finish',
    exact: true
}).click();

// Verify checkout completion page
await expect(page)
    .toHaveURL(/checkout-complete\.html$/);

// Verify successful order confirmation
await expect(page.locator('.complete-header'))
    .toHaveText('Thank you for your order!');

// Verify shopping cart is cleared
await expect(page.locator('.shopping_cart_badge'))
    .toBeHidden();


    
});



test('TC-CHK-002: Verify checkout with empty first name', async ({ page }) => {

    // Open checkout page
    await page.getByRole('button', {
        name: 'Checkout',
        exact: true
    }).click();

    // Leave first name empty
    await page.getByPlaceholder('First Name')
        .fill('');

    // Enter valid last name
    await page.getByPlaceholder('Last Name')
        .fill('Silva');

    // Enter valid postal code
    await page.getByPlaceholder('Zip/Postal Code')
        .fill('10100');

    // Click Continue
    await page.getByRole('button', {
        name: 'Continue',
        exact: true
    }).click();

    // Locate error message
    const errorMessage = page.locator('[data-test="error"]');

    // Verify error message is visible
    await expect(errorMessage).toBeVisible();

    // Verify correct error message
    await expect(errorMessage)
        .toHaveText('Error: First Name is required');

    // Verify checkout has not continued
    await expect(page)
        .toHaveURL(/checkout-step-one\.html$/);

});


test('TC-CHK-003: Verify checkout with empty postal code', async ({ page }) => {

    // Open checkout page
    await page.getByRole('button', {
        name: 'Checkout',
        exact: true
    }).click();

    // Verify checkout information page opens
    await expect(page)
        .toHaveURL(/checkout-step-one\.html$/);

    // Enter valid first name
    await page.getByPlaceholder('First Name')
        .fill('Raj');

    // Enter valid last name
    await page.getByPlaceholder('Last Name')
        .fill('Silva');

    // Leave postal code empty
    await page.getByPlaceholder('Zip/Postal Code')
        .fill('');

    // Click Continue
    await page.getByRole('button', {
        name: 'Continue',
        exact: true
    }).click();

    // Locate error message
    const errorMessage = page.locator('[data-test="error"]');

    // Verify error message is visible
    await expect(errorMessage).toBeVisible();

    // Verify correct error message
    await expect(errorMessage)
        .toHaveText('Error: Postal Code is required');

    // Verify checkout has not continued
    await expect(page)
        .toHaveURL(/checkout-step-one\.html$/);

});
