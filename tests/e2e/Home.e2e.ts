import { expect, test } from '@playwright/test';

test.describe('Pixel valley', () => {
  test('keeps the six sections and all six divisions keyboard accessible', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('canvas')).toHaveCount(0);
    await expect(page.locator('main > section')).toHaveCount(6);
    await expect(page.locator('#join')).toHaveCount(0);
    await expect(page.locator('footer .sky-gate')).toBeVisible();
    const divisions = page.locator('[data-division]');
    await expect(divisions).toHaveCount(6);
    await divisions.first().locator('summary').press('Enter');
    await expect(divisions.first().locator('p')).toBeVisible();
    await divisions.last().locator('summary').press('Enter');
    await expect(divisions.last().locator('p')).toBeVisible();
    await expect(divisions.first().locator('p')).toBeHidden();
    await expect(page.locator('#calendar a')).toHaveAttribute('href', '/events');
    await expect(page.locator('.sky-strip img')).toHaveCount(8);
    await expect(page.locator('#journal .sky-link')).toHaveAttribute('href', '/journal');
    await expect(page.locator('footer .sky-button')).toHaveAttribute('href', '/join');
  });

  for (const width of [390, 768, 1024, 1440]) {
    test(`honors reduced motion at ${width}px`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto('/');
      await page.setViewportSize({ width, height: 844 });
      await expect(page.locator('h1')).toBeInViewport();
      await expect(page.locator('.sky-flock').first()).toHaveCSS('animation-name', 'none');
      await expect(page.locator('.sky-strip')).toHaveCSS('animation-name', 'none');
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      await expect(page.locator('canvas')).toHaveCount(0);
    });
  }

  test('switches sky, pauses ambient motion and launches the rocket', async ({ page }) => {
    await page.goto('/');
    const skyOpacity = () =>
      page.locator('#top').evaluate((el) => getComputedStyle(el, '::before').opacity);
    await page.locator('.sky-scope').click();
    await expect.poll(skyOpacity).toBe('1');
    await expect(page.locator('#top')).toHaveAttribute('data-night', 'true');
    await page.locator('.sky-controls').getByRole('button', { name: 'Switch to day' }).click();
    await expect.poll(skyOpacity).toBe('0');
    await page.getByRole('button', { name: 'Pause animations' }).click();
    await expect(page.locator('.sky-flock').first()).toHaveCSS('animation-play-state', 'paused');
    await page.getByRole('button', { name: 'Resume animations' }).click();
    const rocket = page.getByRole('button', { name: 'Launch rocket' });
    await rocket.click();
    await expect
      .poll(() =>
        rocket.evaluate((el) => {
          const pad = el.getBoundingClientRect();
          const ship = el.firstElementChild?.getBoundingClientRect();
          return ship && ship.bottom < pad.top;
        }),
      )
      .toBe(true);
    await expect(rocket).toHaveAttribute('data-flying', 'false', { timeout: 6000 });
  });
});
