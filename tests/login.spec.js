
import { test, expect } from '@playwright/test';

test('Login page should load', async ({ page }) => {

    await page.goto('file://' + process.cwd() + '/index.html');

    await expect(page.locator('h2')).toHaveText('MedScript');

});

test('Login with valid credentials', async ({ page }) => {

    await page.goto('file://' + process.cwd() + '/index.html');

    await page.locator('#email').fill('test@gmail.com');
    await page.locator('#password').fill('123456');

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.locator('#message'))
        .toHaveText('Login Successful!');

});

test('Login with invalid credentials', async ({ page }) => {

    await page.goto('file://' + process.cwd() + '/index.html');

    await page.locator('#email').fill('wrong@gmail.com');
    await page.locator('#password').fill('wrong123');

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.locator('#message'))
        .toHaveText('Invalid Email or Password');

});

test('Login with empty fields', async ({ page }) => {

    await page.goto('file://' + process.cwd() + '/index.html');

    await page.getByRole('button', { name: 'Login' }).click();

    const email = page.locator('#email');

    const isInvalid = await email.evaluate(
        element => !element.checkValidity()
    );

    expect(isInvalid).toBe(true);

});

test('Login with invalid email format', async ({ page }) => {

    await page.goto('file://' + process.cwd() + '/index.html');

    await page.locator('#email').fill('invalidemail');
    await page.locator('#password').fill('123456');

    await page.getByRole('button', { name: 'Login' }).click();

    const isInvalid = await page.locator('#email').evaluate(
        element => !element.checkValidity()
    );

    expect(isInvalid).toBe(true);

});
