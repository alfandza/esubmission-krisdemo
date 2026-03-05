import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login.page.ts';
import { DashboardPage } from './dashboard.page.ts';
import { ApprovalPage } from './approval.page.ts';

type MyFixtures = {
    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    approvalPage: ApprovalPage;
};

export const test = base.extend<MyFixtures>({
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },
    dashboardPage: async ({ page }, use) => {
        const dashboardPage = new DashboardPage(page);
        await use(dashboardPage);
    },
    approvalPage: async ({ page }, use) => {
        const approvalPage = new ApprovalPage(page);
        await use(approvalPage);
    }


});

export const expect = test.expect;