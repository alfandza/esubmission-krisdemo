import { Page, Locator, expect } from '@playwright/test';

export class ApprovalPage {

    readonly page: Page;
    readonly newSubmission: Locator;
    readonly forApprovalButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newSubmission = page.getByRole('button', { name: 'New Submission' });
    this.forApprovalButton = page.getByRole('listitem', { name: "For Approval" });
  }

  async initiateNewApprovalSubmission() {
    await this.newSubmission.click();
    await this.forApprovalButton.click();
  }

}