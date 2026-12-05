import { test as base, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { PimPage } from '../pages/PimPage';
import { AdminPage } from '../pages/AdminPage';
import { BuzzPage } from '../pages/BuzzPage';

dotenv.config();

const APP_URL = process.env.WEB_APP_URL || 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';

type PageFixtures = {
    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    pimPage: PimPage;
    adminPage: AdminPage;
    buzzPage: BuzzPage;
};

export const test = base.extend<PageFixtures>({
    loginPage: async ({ page }, use) => {
        await page.goto(APP_URL);
        await use(new LoginPage(page));
    },
    dashboardPage: async ({ page }, use) => {
        await use(new DashboardPage(page));
    },
    pimPage: async ({ page }, use) => {
        await use(new PimPage(page));
    },
    adminPage: async ({ page }, use) => {
        await use(new AdminPage(page));
    },
    buzzPage: async ({ page }, use) => {
        await use(new BuzzPage(page));
    },
});

export { expect };
