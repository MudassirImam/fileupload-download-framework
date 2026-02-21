import { Page, Locator } from '@playwright/test';

export class DownloadPage {
  readonly page: Page;
  readonly fileLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.fileLink = page.locator('text=some-file.txt');
  }

  async goto() {
    await this.page.goto('https://the-internet.herokuapp.com/download');
  }

  async triggerDownload() {
    return this.page.waitForEvent('download');
  }
}
