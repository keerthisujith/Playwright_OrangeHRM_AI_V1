import { Locator, Page, expect } from '@playwright/test';

export class LoginPage {
    private readonly page: Page;

    // Locators
    private readonly txtUsername: Locator;
    private readonly txtPassword: Locator;
    private readonly btnLogin: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.txtUsername = page.getByRole('textbox', { name: 'Username' });
        this.txtPassword = page.getByRole('textbox', { name: 'Password' });
        this.btnLogin = page.getByRole('button', { name: 'Login' });
    }

    /** Logs in with the supplied credentials */
    async login(username: string, password: string): Promise<void> {
        await this.txtUsername.fill(username);
        await this.txtPassword.fill(password);
        await this.btnLogin.click();
    }

    /** Verifies that the login page is displayed */
    async isLoginPageDisplayed(): Promise<boolean> {
        try {
            const heading = this.page.getByRole('heading', { name: 'Login' });
            await heading.waitFor({ state: 'visible' });
            return await heading.isVisible();
        } catch (error) {
            console.log(`Error checking login page: ${error}`);
            return false;
        }
    }

    /** Verifies the invalid credentials warning */
    async getAlertText(): Promise<string> {
        const alert = this.page.getByRole('alert');
        await expect(alert).toBeVisible();
        return await alert.textContent() || '';
    }

    /** Verifies the login page Username field */
    async isUsernameFieldDisplayed(): Promise<boolean> {
        return await this.txtUsername.isVisible();
    }

    /** Verifies required-field validation text */
    async hasRequiredFieldValidation(): Promise<boolean> {
        return await this.page.getByText('Required', { exact: true }).count() > 0;
    }
}
