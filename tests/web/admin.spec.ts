import dotenv from 'dotenv';
import { test, expect } from '../../fixtures/pageFixtures';

dotenv.config();

test('Admin module displays System Users and Add @master @sanity @regression @web', async ({ loginPage, dashboardPage, adminPage }) => {
    await test.step('1) Login to OrangeHRM', async () => {
        await loginPage.login(process.env.APP_EMAIL || 'Admin', process.env.APP_PASSWORD || 'admin123');
        expect(await dashboardPage.isDashboardDisplayed()).toBeTruthy();
    });

    await test.step('2) Open the Admin module', async () => {
        await dashboardPage.openAdmin();
    });

    await test.step('3) Verify System Users and Add button', async () => {
        expect(await adminPage.isSystemUsersDisplayed()).toBeTruthy();
        expect(await adminPage.isAddButtonVisible()).toBeTruthy();
    });

    console.log('✅ Admin module validation completed successfully!');
});
