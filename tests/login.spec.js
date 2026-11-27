
// @ts-check
import { test, expect } from '@playwright/test';


test.describe('Login Module', () =>{

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
  });

test('TC-LOGIN-001: Verify login with valid credentials', async ({ page }) => {

  

  // Step 2 - Enter username
  await page.getByPlaceholder('Username').fill('standard_user');

  // Step 3 - Enter password
  await page.getByPlaceholder('Password').fill('secret_sauce');

  // Step 4 - Click Login
  await page.getByRole('button', { name: 'Login' }).click();

  // Step 5 - Verify successful login
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

  // Step 6 - Verify Products page is visible
  await expect(page.getByText('Products', { exact: true })).toBeVisible();

});








test('TC-LOGIN-002: Verify login with incorrect password', async ({ page }) => {

 

  // Step 2 - Enter valid username
  await page.getByPlaceholder('Username').fill('standard_user');

  // Step 3 - Enter incorrect password
  await page.getByPlaceholder('Password').fill('incorrect123');

  // Step 4 - Click Login
  await page.getByRole('button', { name: 'Login' }).click();

  // Step 5 - Verify the error message
  await expect(page.locator('[data-test="error"]'))
    .toContainText('Username and password do not match any user in this service');

  // Step 6 - Verify user remains on the login page
  await expect(page).toHaveURL('https://www.saucedemo.com/');

});









test('TC-LOGIN-003: Verify login with empty username', async ({ page }) => {

  

  // Step 2 - Leave username empty
  await page.getByPlaceholder('Username').fill('');

  // Step 3 - Enter valid password
  await page.getByPlaceholder('Password').fill('secret_sauce');

  // Step 4 - Click Login
  await page.getByRole('button', { name: 'Login' }).click();

  // Step 5 - Verify the error message
  await expect(page.locator('[data-test="error"]'))
    .toContainText('Username is required');

  // Step 6 - Verify user remains on the login page
  await expect(page).toHaveURL('https://www.saucedemo.com/');

});








test('TC-LOGIN-004: Verify login with empty password', async ({ page }) => {

 

  // Step 2 - Enter valid username
  await page.getByPlaceholder('Username').fill('standard_user');

  // Step 3 - Leave password empty
  await page.getByPlaceholder('Password').fill('');

  // Step 4 - Click Login
  await page.getByRole('button', { name: 'Login' }).click();

  // Step 5 - Verify the error message
  await expect(page.locator('[data-test="error"]'))
    .toContainText('Password is required');

  // Step 6 - Verify user remains on the login page
  await expect(page).toHaveURL('https://www.saucedemo.com/');

});








test('TC-LOGIN-005: Verify login with a locked-out user', async ({ page }) => {

  

  // Step 2 - Enter locked-out username
  await page.getByPlaceholder('Username').fill('locked_out_user');

  // Step 3 - Enter valid password
  await page.getByPlaceholder('Password').fill('secret_sauce');

  // Step 4 - Click Login
  await page.getByRole('button', { name: 'Login' }).click();

  // Step 5 - Verify the error message
  await expect(page.locator('[data-test="error"]'))
    .toContainText('Sorry, this user has been locked out.');

  // Step 6 - Verify user remains on the login page
  await expect(page).toHaveURL('https://www.saucedemo.com/');

})
});
