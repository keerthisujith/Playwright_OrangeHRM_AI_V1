import path from 'path';
import { test, expect } from '../../fixtures/pageFixtures';
import { DataProvider } from '../../utils/DataReader';

type LoginDataRow = {
    testName: string;
    username: string;
    password: string;
    expected: 'success' | 'failure';
};

const loginData = DataProvider.readJson(path.join(process.cwd(), 'testdata', 'OrangeHRM_logindata.json')) as LoginDataRow[];

for (const [index, row] of loginData.entries()) {
    test(`${row.testName} row ${index + 1} - ${row.expected} @master @datadriven @regression @web`, async ({ loginPage, dashboardPage }) => {
        await test.step('1) Open login page and enter external test data', async () => {
            await loginPage.login(row.username, row.password);
        });

        await test.step('2) Validate login result', async () => {
            if (row.expected === 'success') {
                expect(await dashboardPage.isDashboardDisplayed()).toBeTruthy();
            } else {
                expect(await loginPage.isLoginPageDisplayed()).toBeTruthy();

                if (row.username.trim() === '' || row.password.trim() === '') {
                    const hasRequiredValidation = await loginPage.hasRequiredFieldValidation();
                    if (hasRequiredValidation) {
                        expect(hasRequiredValidation).toBeTruthy();
                    } else {
                        const alertText = await loginPage.getAlertText();
                        expect(alertText).toContain('Invalid credentials');
                    }
                } else {
                    const alertText = await loginPage.getAlertText();
                    expect(alertText).toContain('Invalid credentials');
                }
            }
        });

        console.log(`✅ Data-driven login row completed: ${row.testName}`);
    });
}
