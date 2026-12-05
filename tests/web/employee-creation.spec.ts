import dotenv from 'dotenv';
import { test, expect } from '../../fixtures/pageFixtures';

dotenv.config();

test('End-to-end employee creation flow @master @sanity @regression @e2e @web', async ({ loginPage, dashboardPage, pimPage }) => {
    const username = process.env.APP_EMAIL || 'Admin';
    const password = process.env.APP_PASSWORD || 'admin123';
    const firstName = `Keerthi${Date.now().toString().slice(-5)}`;
    const middleName = 'Automation';
    const lastName = 'Employee';
    const employeeId = Date.now().toString().slice(-6);

    await test.step('1) Login to OrangeHRM', async () => {
        await loginPage.login(username, password);
        expect(await dashboardPage.isDashboardDisplayed()).toBeTruthy();
    });

    await test.step('2) Open PIM and Employee Information', async () => {
        await dashboardPage.openPim();
        expect(await pimPage.isEmployeeInformationDisplayed()).toBeTruthy();
    });

    await test.step('3) Open Add Employee', async () => {
        await pimPage.openAddEmployee();
        expect(await pimPage.isAddEmployeeDisplayed()).toBeTruthy();
    });

    await test.step('4) Enter employee details and save', async () => {
        await pimPage.createEmployee(firstName, middleName, lastName, employeeId);
    });

    await test.step('5) Verify Personal Details and created values', async () => {
        await expect(pimPage.isPersonalDetailsDisplayed()).resolves.toBeTruthy();
        const details = await pimPage.getPersonalDetails();
        expect(details.firstName).toBe(firstName);
        expect(details.middleName).toBe(middleName);
        expect(details.lastName).toBe(lastName);
        expect(details.employeeId).toBe(employeeId);
    });

    console.log('✅ Employee creation end-to-end flow completed successfully!');
});
