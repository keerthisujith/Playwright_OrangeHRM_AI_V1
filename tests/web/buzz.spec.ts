import dotenv from 'dotenv';
import { test, expect } from '../../fixtures/pageFixtures';

dotenv.config();

test('Buzz post appears in the feed @master @sanity @regression @web', async ({ loginPage, dashboardPage, buzzPage }) => {
    const message = 'Excited for testing!';

    await test.step('1) Login to OrangeHRM', async () => {
        await loginPage.login(process.env.APP_EMAIL || 'Admin', process.env.APP_PASSWORD || 'admin123');
        expect(await dashboardPage.isDashboardDisplayed()).toBeTruthy();
    });

    await test.step('2) Open Buzz and verify the newsfeed', async () => {
        await dashboardPage.openBuzz();
        expect(await buzzPage.isBuzzNewsfeedDisplayed()).toBeTruthy();
    });

    await test.step('3) Create and verify a Buzz post', async () => {
        await buzzPage.createPost(message);
        expect(await buzzPage.isPostDisplayed(message)).toBeTruthy();
    });

    console.log('✅ Buzz post flow completed successfully!');
});
