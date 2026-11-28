import { expect, test } from '@playwright/test';

test('rotates without repeats and keeps progress across reloads', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/fair-turns/');
  await page.getByLabel('What’s the job?').fill('Club meeting host');
  await page.getByLabel('Names').fill('Alex\nJo');
  await page.getByRole('button', { name: 'Start a new rotation' }).click();
  const spin = page.getByRole('button', { name: 'Spin for a turn' });
  await spin.click();
  const first = await page.locator('#result').textContent();
  await page.reload();
  await expect(page.locator('#result')).toHaveText(first!);
  await expect(page.locator('#progress')).toHaveText('1 of 2 picked');
  await spin.click();
  await expect(page.locator('#progress')).toHaveText('2 of 2 picked');
  await expect(page.locator('#result')).not.toHaveText(first!);
  await page.getByRole('button', { name: 'Undo last pick' }).click();
  await expect(page.locator('#result')).toHaveText(first!);
});
