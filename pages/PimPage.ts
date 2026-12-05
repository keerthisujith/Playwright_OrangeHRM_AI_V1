import { Locator, Page, expect } from '@playwright/test';

export class PimPage {
    private readonly page: Page;

    // Locators
    private readonly headingEmployeeInformation: Locator;
    private readonly btnAdd: Locator;
    private readonly headingAddEmployee: Locator;
    private readonly txtFirstName: Locator;
    private readonly txtMiddleName: Locator;
    private readonly txtLastName: Locator;
    private readonly txtEmployeeId: Locator;
    private readonly btnSave: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.headingEmployeeInformation = page.getByRole('heading', { name: 'Employee Information' });
        this.btnAdd = page.getByRole('button', { name: 'Add' });
        this.headingAddEmployee = page.getByRole('heading', { name: 'Add Employee' });
        this.txtFirstName = page.getByRole('textbox', { name: 'First Name' });
        this.txtMiddleName = page.getByRole('textbox', { name: 'Middle Name' });
        this.txtLastName = page.getByRole('textbox', { name: 'Last Name' });
        this.txtEmployeeId = page.locator('.oxd-input-group').filter({ has: page.getByText('Employee Id', { exact: true }) }).locator('input');
        this.btnSave = page.getByRole('button', { name: 'Save' });
    }

    /** Verifies the Employee Information page */
    async isEmployeeInformationDisplayed(): Promise<boolean> {
        await this.headingEmployeeInformation.waitFor({ state: 'visible' });
        return await this.headingEmployeeInformation.isVisible();
    }

    /** Opens the Add Employee form */
    async openAddEmployee(): Promise<void> {
        await this.btnAdd.click();
    }

    /** Verifies the Add Employee page */
    async isAddEmployeeDisplayed(): Promise<boolean> {
        await this.headingAddEmployee.waitFor({ state: 'visible' });
        return await this.headingAddEmployee.isVisible();
    }

    /** Creates an employee and saves it */
    async createEmployee(firstName: string, middleName: string, lastName: string, employeeId: string): Promise<void> {
        await this.txtFirstName.fill(firstName);
        await this.txtMiddleName.fill(middleName);
        await this.txtLastName.fill(lastName);
        await this.txtEmployeeId.fill(employeeId);
        await this.btnSave.click();
    }

    /** Verifies that Personal Details are displayed */
    async isPersonalDetailsDisplayed(): Promise<boolean> {
        const heading = this.page.getByRole('heading', { name: 'Personal Details' });
        await heading.waitFor({ state: 'visible' });
        return await heading.isVisible();
    }

    /** Verifies the created employee values */
    async getPersonalDetails(): Promise<{ firstName: string; middleName: string; lastName: string; employeeId: string }> {
        const firstName = this.page.getByRole('textbox', { name: 'First Name', exact: true }).first();
        const middleName = this.page.getByRole('textbox', { name: 'Middle Name', exact: true }).first();
        const lastName = this.page.getByRole('textbox', { name: 'Last Name', exact: true }).first();
        const employeeId = this.page.locator('.oxd-input-group').filter({ has: this.page.getByText('Employee Id', { exact: true }) }).locator('input');
        await firstName.waitFor({ state: 'visible' });
        await middleName.waitFor({ state: 'visible' });
        await lastName.waitFor({ state: 'visible' });
        await expect(firstName).toHaveValue(/.+/);
        await expect(middleName).toHaveValue(/.+/);
        await expect(lastName).toHaveValue(/.+/);
        await expect(firstName).not.toHaveValue('');
        await expect(middleName).not.toHaveValue('');
        await expect(lastName).not.toHaveValue('');
        await expect(employeeId).toHaveValue(/.+/);
        return {
            firstName: await firstName.inputValue(),
            middleName: await middleName.inputValue(),
            lastName: await lastName.inputValue(),
            employeeId: await employeeId.inputValue(),
        };
    }
}
