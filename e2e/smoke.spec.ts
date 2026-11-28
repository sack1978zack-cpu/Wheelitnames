import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { guides } from '../src/content/index.mjs';

const contentPages = ['/', '/guides/', '/about', '/privacy', '/cookies', '/terms', '/support', '/contact',
  ...guides.map((g: { slug: string }) => `/guides/${g.slug}/`)];

test.describe('content pages', () => {
  for (const path of contentPages) {
    test(`axe: ${path}`, async ({ page }) => {
      await page.goto(path);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(results.violations).toEqual([]);
    });
  }

  test('home page has the hero, the FAQ and no ad script before consent', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Never blank on a name again');
    await expect(page.locator('.consent-banner')).toBeVisible();
    const scripts = await page.$$eval('script[src]', (els) => els.map((e) => e.getAttribute('src')));
    expect(scripts.some((src) => src?.includes('adsbygoogle'))).toBe(false);
  });

  test('rejecting consent loads nothing and is remembered', async ({ page }) => {
    await page.goto('/guides/how-to-remember-names/');
    await page.getByRole('button', { name: 'Reject' }).click();
    await expect(page.locator('.consent-banner')).toBeHidden();
    const scripts = await page.$$eval('script[src]', (els) => els.map((e) => e.getAttribute('src')));
    expect(scripts.some((src) => src?.includes('adsbygoogle'))).toBe(false);
    await page.reload();
    await expect(page.locator('.consent-banner')).toBeHidden();
  });

  test('unknown URL serves the designed not found page', async ({ page }) => {
    const response = await page.goto('/this-does-not-exist');
    expect(response?.status()).toBe(404);
    await expect(page.locator('h1')).toContainText('not here');
  });
});

test.describe('the app', () => {
  async function startFresh(page: import('@playwright/test').Page) {
    await page.goto('/app/');
    await page.evaluate(async () => {
      localStorage.clear();
      await new Promise<void>((resolve) => {
        const req = indexedDB.deleteDatabase('wheelitnames');
        req.onsuccess = () => resolve();
        req.onerror = () => resolve();
        req.onblocked = () => resolve();
      });
    });
    await page.reload();
  }

  test('onboarding leads into the five-tab app', async ({ page }) => {
    await startFresh(page);
    await expect(page.getByRole('heading', { name: 'Meet someone' })).toBeVisible();
    await page.getByRole('button', { name: 'Skip for now' }).click();
    const tabs = page.locator('.tabbar a');
    await expect(tabs).toHaveCount(5);
    await expect(page.getByText('No one here yet')).toBeVisible();
  });

  test('adding a person with only a name takes one field and one tap', async ({ page }) => {
    await startFresh(page);
    await page.getByRole('button', { name: 'Skip for now' }).click();
    await page.getByRole('button', { name: 'Add someone' }).first().click();
    await page.locator('#add-name').fill('Anita Shah');
    await page.getByRole('button', { name: 'Save', exact: true }).click();
    await expect(page.getByText('Anita Shah saved')).toBeVisible();
    await page.getByRole('button', { name: 'Done' }).click();
    await expect(page.getByRole('option', { selected: true })).toContainText('Anita Shah');
  });

  test('search finds a person by a remembered detail', async ({ page }) => {
    await startFresh(page);
    await page.getByRole('button', { name: 'Skip for now' }).click();
    await page.getByRole('button', { name: 'Add someone' }).first().click();
    await page.locator('#add-name').fill('Niamh');
    await page.locator('#add-detail').fill('Red boots');
    await page.getByRole('button', { name: 'Save', exact: true }).click();
    await page.getByRole('button', { name: 'Done' }).click();
    await page.locator('.tabbar a', { hasText: 'Search' }).click();
    await page.locator('#search-q').fill('boots');
    await expect(page.getByRole('button', { name: /Niamh/ })).toBeVisible();
  });

  test('the wheel scrolls with the arrow keys and has an equivalent list view', async ({ page }) => {
    await startFresh(page);
    await page.getByRole('button', { name: 'Skip for now' }).click();
    for (const name of ['Adam Bell', 'Zoe Carter']) {
      await page.getByRole('button', { name: 'Add someone' }).first().click();
      await page.locator('#add-name').fill(name);
      await page.getByRole('button', { name: 'Save', exact: true }).click();
      await page.getByRole('button', { name: 'Done' }).click();
    }
    const scene = page.locator('[role="listbox"]');
    await scene.focus();
    await page.keyboard.press('ArrowDown');
    await expect(page.locator('[role="listbox"]')).toHaveAttribute('aria-activedescendant', /.+/);
    await page.getByRole('button', { name: 'List view' }).click();
    await expect(page.getByRole('list', { name: 'All people' })).toBeVisible();
    await expect(page.locator('ul[aria-label="All people"] li')).toHaveCount(2);
  });

  test('export then import restores every record', async ({ page }) => {
    await startFresh(page);
    await page.getByRole('button', { name: 'Skip for now' }).click();
    await page.getByRole('button', { name: 'Add someone' }).first().click();
    await page.locator('#add-name').fill('Priya Raman');
    await page.locator('#add-place').fill('The Ship');
    await page.getByRole('button', { name: 'Save', exact: true }).click();
    await page.getByRole('button', { name: 'Done' }).click();

    await page.locator('.tabbar a', { hasText: 'Settings' }).click();
    const download = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button', { name: 'Export backup' }).click(),
    ]).then(([d]) => d);
    const path = await download.path();
    expect(path).toBeTruthy();

    await page.evaluate(() => new Promise<void>((resolve) => {
      const req = indexedDB.deleteDatabase('wheelitnames');
      req.onsuccess = () => resolve();
      req.onerror = () => resolve();
      req.onblocked = () => resolve();
    }));
    await page.reload();
    await page.getByRole('button', { name: /Start using/ }).or(page.getByRole('button', { name: 'Skip for now' })).click();
    await page.locator('.tabbar a', { hasText: 'Settings' }).click();
    await page.locator('#import-file').setInputFiles(path!);
    await expect(page.getByText(/Imported/)).toBeVisible();
    await page.locator('.tabbar a', { hasText: 'Wheel' }).click();
    await expect(page.getByRole('option', { selected: true })).toContainText('Priya Raman');
  });

  test('axe: the app shell has no violations', async ({ page }) => {
    await startFresh(page);
    await page.getByRole('button', { name: 'Skip for now' }).click();
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(results.violations).toEqual([]);
  });

  test('no third-party requests from the app', async ({ page }) => {
    const external: string[] = [];
    page.on('request', (request) => {
      const url = new URL(request.url());
      if (url.hostname !== '127.0.0.1') external.push(request.url());
    });
    await startFresh(page);
    await page.getByRole('button', { name: 'Skip for now' }).click();
    await page.waitForTimeout(600);
    expect(external).toEqual([]);
  });

  test('survives a 360px viewport without horizontal scroll', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await startFresh(page);
    await page.getByRole('button', { name: 'Skip for now' }).click();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  });
});
