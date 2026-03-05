import { test, expect } from './pages/test-fixtures.ts';


//dotenv
require('dotenv').config();

test.describe('Requester Tests', () => {
    
    test.beforeEach(async ({ loginPage, dashboardPage }) => {
        await loginPage.login(process.env.requester_username!, process.env.requester_password!);
        await dashboardPage.verifylogin(process.env.requester_username!);
        await dashboardPage.approvalSection.click();
    });

    test('Create Submission Approval', async ({ approvalPage }) => {
        await approvalPage.initiateNewApprovalSubmission();
    });


});