import { Page, Locator, expect } from '@playwright/test';

export class ApprovalPage {

    readonly page: Page;
    readonly newSubmission: Locator;
    readonly forApprovalButton: Locator;

    // Submission Page
    readonly titleSubmission: Locator;
    readonly mainPageUpload: Locator;
    readonly attachmentUpload: Locator;
    readonly addFolderButton: Locator;
    readonly addRoutingButton: Locator;
    readonly submitSubmission: Locator;

    // Add Folder
    readonly modalAddFolder: Locator;
    readonly checkboxFolderFirst: Locator;
    readonly updateButton: Locator;

    // Add Routing
    readonly modalRouting: Locator;
    readonly approvalType: Locator;
    readonly inputRoutingOfficer: Locator;
    readonly addButton: Locator;

    // Add Routing - Designation
    readonly modalDesignation: Locator;
    readonly selectDesignation: Locator;
    readonly addDesignation: Locator;

    // Dialog Submission
    readonly modalDialogConfirm: Locator;
    readonly dialogSubmit: Locator;

    // Terminate Request
    readonly terminateRequestButton: Locator;
    readonly terminateInput: Locator;
    readonly terminateButton: Locator;

    // Approve Request
    readonly approveButton: Locator;
    readonly approveInput: Locator;
    readonly approveSubmitButton: Locator;
    readonly approveNotification: Locator;


  constructor(page: Page) {
    this.page = page;
    this.newSubmission = page.getByRole('button', { name: 'New Submission' });
    this.forApprovalButton = page.getByRole('listitem').filter({ hasText: /^For Approval$/ });

    // Submission Page
    this.titleSubmission = page.getByPlaceholder('Please enter a title')
    this.mainPageUpload = page.locator('input#uploadPDF');
    this.attachmentUpload = page.locator('input#uploadedAttachment');
    this.addFolderButton = page.locator('div.actionBtns.addBnt');
    this.addRoutingButton = page.locator('div.actionBtns.addStepBnt');
    this.submitSubmission = page.locator('div.submitbtn')

    // Add Folder
    this.modalAddFolder = page.locator('div#fileReferenceDialogId');
    this.checkboxFolderFirst = this.modalAddFolder.getByRole('checkbox').nth(0);
    this.updateButton = this.modalAddFolder.locator('div#addBtn');

    // Add Routing
    this.modalRouting = page.locator('div#routingProfileDialogId');
    this.approvalType = this.modalRouting.locator('input#approvalTypeId');
    this.inputRoutingOfficer = this.modalRouting.locator('input.select2-search__field')
    this.addButton = this.modalRouting.locator('div#addBtn')

    // Add Routing - Designation
    this.modalDesignation = page.locator('div#selectDesignationDialog');
    this.selectDesignation = this.modalDesignation.locator('input.el-input__inner');
    this.addDesignation = this.modalDesignation.locator('div#addSDBtn')

    // Dialog Submission
    this.modalDialogConfirm = page.getByRole('dialog', { name : "Submit This Submission"});
    this.dialogSubmit = this.modalDialogConfirm.locator('div.actionAddBtnText.addBtn-text');


    // Terminate Request
    this.terminateRequestButton = page.locator('div.rejectbtn[style="display: block;"]');
    this.terminateInput = page.locator('div#nextStepInput textarea');
    this.terminateButton = page.locator('div.actionPost div').filter( {hasText : 'Terminate'} );

    // Approve Request
    this.approveButton = page.getByText('Approve', { exact: true })
    this.approveInput = page.locator('#nextStepInput').getByRole('textbox')
    this.approveSubmitButton = page.locator('section').getByText('Approve')
    this.approveNotification = page.locator('div.succmessage')

  }

  async initiateNewApprovalSubmission() {
    await this.newSubmission.click();
    await this.forApprovalButton.click();
  }

  async fillSubmissionDetails(title: string, path: string, path2: string, approvalType: string, approvalOfficer: string) {
    await expect(this.titleSubmission).toBeVisible();
    await this.titleSubmission.fill(title);
    await this.mainPageUpload.setInputFiles(path);
    await this.attachmentUpload.setInputFiles(path2);

    //Add Folder
    await this.addFolderButton.click();
    await expect(this.modalAddFolder).toBeVisible();
    await this.checkboxFolderFirst.click();
    await this.updateButton.click();

    //Add Routing
    await this.addRoutingButton.click();
    await expect(this.modalRouting).toBeVisible();
    await this.approvalType.click();
    await this.page.locator('li.el-select-dropdown__item').filter({hasText : approvalType}).click();
    await this.inputRoutingOfficer.pressSequentially(approvalOfficer)
    await this.page.getByRole('treeitem', {name: approvalOfficer}).click();

    // Add Routing - Designation
    await expect(this.modalDesignation).toBeVisible();
    await expect(this.selectDesignation).toBeVisible();
    await this.selectDesignation.click();
    await this.page.locator('li.el-select-dropdown__item').filter({hasText : 'Financial Controller'}).click();
    await this.addDesignation.click();

    await this.addButton.click();
  } 

  async submit(){
    await this.submitSubmission.click();
    await expect(this.modalDialogConfirm).toBeVisible(); 
    await this.dialogSubmit.click();

    await this.page.waitForLoadState('load')
  }

  async terminateAfterSubmit(reasonTermination: string) {
    await expect(this.terminateRequestButton).toBeVisible({timeout: 60000});
    await this.terminateRequestButton.click();
    await this.terminateInput.fill(reasonTermination);
    await this.terminateButton.click();
  }

  async selectSubmissionToApprove(name: string) {
    await this.page.locator('div.item-text.item-text-title').filter( { hasText : name }).nth(0).click();
  }

  async approveSubmission(approveReason: string) {
    await expect(this.approveButton).toBeVisible({timeout: 60000});
    await this.approveButton.click();
    await this.approveInput.fill(approveReason);
    await this.approveSubmitButton.click();

    await expect(this.approveNotification).toBeVisible( {timeout : 90000} )
  }


}