const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

test('valid login', async ({ page }) => {

    const login = new LoginPage(page);

    await login.open();

    await login.login('student', 'Password123');

    await expect(page).toHaveURL(/logged-in-successfully/);
});