import { Locator, Page } from '@playwright/test';

export class AdminPage {
    private readonly page: Page;

    // Locators
    private readonly headingSystemUsers: Locator;
    private readonly btnAdd: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.headingSystemUsers = page.getByRole('heading', { name: 'System Users' });
        this.btnAdd = page.getByRole('button', { name: 'Add' });
    }

    /** Verifies that the System Users page is displayed */
    async isSystemUsersDisplayed(): Promise<boolean> {
        await this.headingSystemUsers.waitFor({ state: 'visible' });
        return await this.headingSystemUsers.isVisible();
    }

    /** Verifies that the Add button is visible */
    async isAddButtonVisible(): Promise<boolean> {
        return await this.btnAdd.isVisible();
    }
}
