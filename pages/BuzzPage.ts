import { Locator, Page } from '@playwright/test';

export class BuzzPage {
    private readonly page: Page;

    // Locators
    private readonly headingBuzzNewsfeed: Locator;
    private readonly txtPost: Locator;
    private readonly btnPost: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.headingBuzzNewsfeed = page.getByText('Buzz Newsfeed');
        this.txtPost = page.getByRole('textbox', { name: "What's on your mind?" });
        this.btnPost = page.getByRole('button', { name: 'Post', exact: true });
    }

    /** Verifies that the Buzz Newsfeed is displayed */
    async isBuzzNewsfeedDisplayed(): Promise<boolean> {
        await this.headingBuzzNewsfeed.waitFor({ state: 'visible' });
        return await this.headingBuzzNewsfeed.isVisible();
    }

    /** Creates a Buzz post */
    async createPost(message: string): Promise<void> {
        await this.txtPost.fill(message);
        await this.btnPost.click();
    }

    /** Verifies that a post appears in the feed */
    async isPostDisplayed(message: string): Promise<boolean> {
        const post = this.page.getByText(message, { exact: true }).first();
        await post.waitFor({ state: 'visible' });
        return await post.isVisible();
    }
}
