import { test, expect } from './pages/test-fixtures.ts';


//dotenv
require('dotenv').config();

test.describe('Requester Tests', () => {
    
    test.beforeEach(async ({ page, loginPage, dashboardPage }) => {
        await loginPage.login(process.env.requester_username!, process.env.requester_password!);
        await dashboardPage.verifylogin(process.env.requester_username!);
        await dashboardPage.approvalSection.click();

        await page.waitForLoadState('load')
    });

    test('Create Submission Approval', async ({ page, approvalPage }) => {
        await approvalPage.initiateNewApprovalSubmission();

        await approvalPage.fillSubmissionDetails(
            'Test Submission Title', 
            './assets/sample.pdf',
            './assets/sample.pdf',
            'For Approval',
            't2user5'
        );

        await approvalPage.submit();

    });

    test('Create Submission Approval and Terminate', async ({ page, approvalPage }) => {
        await approvalPage.initiateNewApprovalSubmission();

        await approvalPage.fillSubmissionDetails(
            'Test Submission Title for Termination', 
            './assets/sample.pdf',
            './assets/sample.pdf',
            'For Approval',
            't2user5'
        );

        await approvalPage.submit();

        await approvalPage.terminateAfterSubmit('Termination');

    });


});