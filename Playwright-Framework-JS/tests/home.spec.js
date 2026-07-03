const { test, expect } = require('@playwright/test');

const { HomePage } = require('../pages/HomePage');

test('Verify Home Page', async ({ page }) => {

    const home = new HomePage(page);

    await home.openHomePage();

    await expect(page).toHaveURL(/opaleyes/);

    await expect(page).toHaveTitle(/Opal/i);

});