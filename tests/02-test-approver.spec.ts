import { test, expect } from './pages/test-fixtures.ts';


//dotenv
require('dotenv').config();

test.describe('Approver Tests', () => {
    
    test.beforeEach(async ({ page, loginPage, dashboardPage }) => {
        await loginPage.login(process.env.approver_username!, process.env.approver_password!);
        await dashboardPage.verifylogin(process.env.approver_username!);

        await dashboardPage.approvalSection.click();

        await page.waitForLoadState('load')
    });

    test('Create Submission Approval', async ({ page, dashboardPage, approvalPage }) => {
        await approvalPage.selectSubmissionToApprove('Test Submission Active Approval');

        await page.waitForLoadState('load');

        await approvalPage.approveSubmission('Approved');

    });


});