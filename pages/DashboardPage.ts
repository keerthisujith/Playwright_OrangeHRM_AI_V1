import { Locator, Page } from '@playwright/test';

export class DashboardPage {
    private readonly page: Page;

    // Locators
    private readonly headingDashboard: Locator;
    private readonly lnkPim: Locator;
    private readonly lnkAdmin: Locator;
    private readonly lnkBuzz: Locator;
    private readonly profileMenu: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.headingDashboard = page.getByRole('heading', { name: 'Dashboard' });
        this.lnkPim = page.getByRole('link', { name: 'PIM' });
        this.lnkAdmin = page.getByRole('link', { name: 'Admin' });
        this.lnkBuzz = page.getByRole('link', { name: 'Buzz' });
        this.profileMenu = page.locator('.oxd-userdropdown-tab');
    }

    /** Verifies that the dashboard is displayed */
    async isDashboardDisplayed(): Promise<boolean> {
        try {
            await this.headingDashboard.waitFor({ state: 'visible' });
            return await this.headingDashboard.isVisible();
        } catch (error) {
            console.log(`Error checking dashboard page: ${error}`);
            return false;
        }
    }

    /** Opens the PIM module */
    async openPim(): Promise<void> {
        await this.lnkPim.click();
    }

    /** Opens the Admin module */
    async openAdmin(): Promise<void> {
        await this.lnkAdmin.click();
    }

    /** Opens the Buzz module */
    async openBuzz(): Promise<void> {
        await this.lnkBuzz.click();
    }

    /** Logs out through the profile menu */
    async logout(): Promise<void> {
        await this.profileMenu.click();
        await this.page.getByRole('menuitem', { name: 'Logout' }).click();
    }
}
