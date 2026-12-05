import dotenv from 'dotenv';
import { test, expect } from '../../fixtures/pageFixtures';

dotenv.config();

test('Logout returns to login page @master @sanity @regression @web', async ({ loginPage, dashboardPage }) => {
    await test.step('1) Login to OrangeHRM', async () => {
        await loginPage.login(process.env.APP_EMAIL || 'Admin', process.env.APP_PASSWORD || 'admin123');
        expect(await dashboardPage.isDashboardDisplayed()).toBeTruthy();
    });

    await test.step('2) Open profile menu and logout', async () => {
        await dashboardPage.logout();
    });

    await test.step('3) Verify login page and Username field', async () => {
        expect(await loginPage.isLoginPageDisplayed()).toBeTruthy();
        expect(await loginPage.isUsernameFieldDisplayed()).toBeTruthy();
    });

    console.log('✅ Logout flow completed successfully!');
});
