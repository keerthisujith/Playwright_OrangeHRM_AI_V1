import dotenv from 'dotenv';
import { test, expect } from '../../fixtures/pageFixtures';

dotenv.config();

test('Valid login redirects to Dashboard @master @sanity @regression @web', async ({ loginPage, dashboardPage }) => {
    const username = process.env.APP_EMAIL || 'Admin';
    const password = process.env.APP_PASSWORD || 'admin123';

    await test.step('1) Enter valid credentials and login', async () => {
        await loginPage.login(username, password);
    });

    await test.step('2) Verify Dashboard is displayed', async () => {
        await expect(dashboardPage.isDashboardDisplayed()).resolves.toBeTruthy();
    });

    console.log('✅ Valid login completed successfully!');
});

test('Invalid username displays authentication warning @master @sanity @regression @web', async ({ loginPage }) => {
    await test.step('1) Enter invalid username and valid password', async () => {
        await loginPage.login('invalid-user', process.env.APP_PASSWORD || 'admin123');
    });

    await test.step('2) Verify authentication failure warning', async () => {
        const alertText = await loginPage.getAlertText();
        expect(alertText).toContain('Invalid credentials');
    });

    await test.step('3) Verify the login page remains displayed', async () => {
        expect(await loginPage.isLoginPageDisplayed()).toBeTruthy();
    });

    console.log('✅ Invalid username login validation completed successfully!');
});
