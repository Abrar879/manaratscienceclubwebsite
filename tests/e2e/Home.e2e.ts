import { expect, test } from '@playwright/test';

test.describe('Observatory', () => {
  test('keeps all seven stations accessible in poster mode', async ({ page }) => {
    await page.goto('/?poster=1');
    await expect(page.locator('html')).toHaveAttribute('data-tier', '1');
    await expect(page.locator('canvas')).toHaveCount(0);
    await expect(page.locator('main > section')).toHaveCount(7);
    const divisions = page.locator('[data-division]');
    await expect(divisions).toHaveCount(6);
    await divisions.first().locator('summary').press('Enter');
    await expect(divisions.first().locator('p')).toBeVisible();
    await divisions.last().locator('summary').press('Enter');
    await expect(divisions.last().locator('p')).toBeVisible();
    await expect(divisions.first().locator('p')).toBeHidden();
    await expect(page.locator('#calendar a')).toHaveAttribute('href', '/events');
    await expect(page.locator('.obs-strip img')).toHaveCount(8);
    await expect(page.locator('#journal .obs-link')).toHaveAttribute('href', '/journal');
    await expect(page.locator('#join .obs-btn')).toHaveAttribute('href', '/join');
  });

  for (const width of [390, 768, 1024, 1440]) {
    test(`honors reduced motion at ${width}px`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto('/');
      await expect(page.locator('html')).toHaveAttribute('data-tier', '1');
      await page.setViewportSize({ width, height: 844 });
      await expect(page.locator('h1')).toBeInViewport();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      await expect(page.locator('canvas')).toHaveCount(0);
    });
  }

  test('renders a single canvas on WebGL2 and recovers from context loss', async ({ page }) => {
    await page.goto('/?tier=3');
    test.skip(
      await page.evaluate(
        () =>
          !document.createElement('canvas').getContext('webgl2') ||
          navigator.hardwareConcurrency < 3,
      ),
      'WebGL2 unavailable',
    );
    await expect(page.locator('html')).toHaveAttribute('data-tier', '3');
    const canvas = page.locator('.obs-canvas[data-ready=true] canvas');
    await expect(canvas).toHaveCount(1, { timeout: 45_000 });
    await canvas.evaluate((el) => el.dispatchEvent(new Event('webglcontextlost')));
    await expect(page.locator('html')).toHaveAttribute('data-tier', '1');
    await expect(page.locator('canvas')).toHaveCount(0);
  });
});
