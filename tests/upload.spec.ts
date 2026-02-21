import { test } from '@playwright/test';
import path from 'path';
import fs from 'fs';
import { UploadPage } from '../pages/uploadPage';

test('File Upload with Validations', async ({ page }) => {

  const uploadPage = new UploadPage(page);

  const filePath = path.resolve('test-data/sample.txt');

  // ---------- Pre Validations ----------
  if (!fs.existsSync(filePath)) {
    throw new Error('File does not exist');
  }

  const stats = fs.statSync(filePath);
  const fileSizeKB = stats.size / 1024;

  if (fileSizeKB > 100) {
    throw new Error('File exceeds size limit');
  }

  // ---------- Upload Flow ----------
  await uploadPage.goto();
  await uploadPage.uploadFile(filePath);
  await uploadPage.verifyUploadedFile('sample.txt');
});
