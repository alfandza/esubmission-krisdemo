import { Page, Locator, expect, FrameLocator } from '@playwright/test';

export class DashboardPage {

  readonly page: Page;
  readonly usernameIcon: Locator;
  readonly usernameContent: Locator;

  readonly iframePage: FrameLocator;

  readonly approvalSection: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameIcon = page.locator('a#account')
    this.usernameContent = page.locator('div#qtip-12-content');

    this.iframePage = page.frameLocator('iframe[name="mainFrame"]');

    this.approvalSection = this.iframePage.locator("a[onclick=\"linkToSubmission('For Approval')\"]").filter({ hasText: 'For Approval' });
  }

  async verifylogin(username: string) {
    await this.usernameIcon.click();
    const content = await this.usernameContent.textContent();
    const contentLowerCase = content?.toLowerCase();
    expect(contentLowerCase).toContain(username.toLowerCase());
    await this.usernameIcon.click();
  }

}