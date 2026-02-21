import { test, expect } from '@playwright/test';
import { DownloadPage } from '../pages/downloadPage';
import fs from 'fs';

test('File Download and Verification', async ({ page }) => {

  const downloadPage = new DownloadPage(page);

  await downloadPage.goto();

  const downloadPromise = page.waitForEvent('download');
  await page.click('text=some-file.txt');

  const download = await downloadPromise;

  const filePath = await download.path();

  // ---------- Assertions ----------
  expect(download.suggestedFilename()).toBe('some-file.txt');

  expect(fs.existsSync(filePath!)).toBeTruthy();

  const fileSize = fs.statSync(filePath!).size;
  expect(fileSize).toBeGreaterThan(0);
});
