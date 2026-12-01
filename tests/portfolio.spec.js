// @ts-check
const { test, expect } = require('@playwright/test');

const PROJECT_PAGES = [
  'wastesep', 'video-detection', 'kart-perception', 'rgbd-range',
  'feral-animal', 'daps', 'miq-forecasting', 'voxel51',
  'face-antispoofing', 'stress-classification', 'clickbait-spoiling',
  'lyrics-albert', 'telco-churn',
];

// ─── Index ────────────────────────────────────────────────────────────────────

test.describe('Index', () => {
  test.beforeEach(async ({ page }) => { await page.goto('/'); });

  test('title and h1 visible', async ({ page }) => {
    await expect(page).toHaveTitle(/Jaivanth/i);
    await expect(page.locator('h1').first()).toBeVisible();
  });

  test('all 13 project rows with sequential numbers', async ({ page }) => {
    await expect(page.locator('.wrow')).toHaveCount(13);
    const nums = (await page.locator('.wrow .num').allTextContents()).map(n => n.trim());
    expect(nums).toEqual(Array.from({ length: 13 }, (_, i) => String(i + 1).padStart(2, '0')));
  });

  test('each row links to a project page', async ({ page }) => {
    const hrefs = await page.locator('.wrow').evaluateAll(els => els.map(el => el.getAttribute('href')));
    for (const href of hrefs) expect(href).toMatch(/projects\//);
  });

  test('no broken images', async ({ page }) => {
    await page.waitForLoadState('networkidle');
    const broken = await page.evaluate(() =>
      Array.from(document.images).filter(i => i.complete && i.naturalWidth === 0).map(i => i.src)
    );
    expect(broken, `Broken images: ${broken.join(', ')}`).toHaveLength(0);
  });

  test('theme toggle switches data-theme', async ({ page }) => {
    const btn = page.locator('.theme-toggle');
    const before = await page.locator('html').getAttribute('data-theme');
    await btn.click();
    expect(await page.locator('html').getAttribute('data-theme')).not.toBe(before);
  });

  test('no horizontal overflow', async ({ page }) => {
    const overflow = await page.evaluate(() =>
      Math.max(0, document.documentElement.scrollWidth - window.innerWidth)
    );
    expect(overflow, `Horizontal overflow: ${overflow}px`).toBe(0);
  });

  test('résumé link present', async ({ page }) => {
    await expect(page.locator('a:has-text("résumé"), a:has-text("resume")').first()).toBeVisible();
  });

  test('no JS errors', async ({ page }) => {
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.reload();
    await page.waitForLoadState('networkidle');
    expect(errors).toHaveLength(0);
  });
});

// ─── All project pages ────────────────────────────────────────────────────────

for (const slug of PROJECT_PAGES) {
  test.describe(`/projects/${slug}`, () => {
    test.beforeEach(async ({ page }) => { await page.goto(`/projects/${slug}.html`); });

    test('loads: title, h1, kick', async ({ page }) => {
      await expect(page).toHaveTitle(/Jaivanth/i);
      await expect(page.locator('h1').first()).toBeVisible();
      await expect(page.locator('.kick').first()).toBeVisible();
    });

    test('no JS errors', async ({ page }) => {
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.reload();
      await page.waitForLoadState('networkidle');
      expect(errors).toHaveLength(0);
    });

    test('no broken images', async ({ page }) => {
      await page.waitForLoadState('networkidle');
      const broken = await page.evaluate(() =>
        Array.from(document.images).filter(i => i.complete && i.naturalWidth === 0).map(i => i.src)
      );
      expect(broken, `Broken: ${broken.join(', ')}`).toHaveLength(0);
    });

    test('no TODO in visible text', async ({ page }) => {
      const text = await page.locator('body').innerText();
      expect(text).not.toMatch(/TODO/i);
    });

    test('external links have target=_blank and noopener', async ({ page }) => {
      const links = await page.locator('a[href^="http"]').all();
      for (const link of links) {
        expect(await link.getAttribute('target')).toBe('_blank');
        expect(await link.getAttribute('rel')).toContain('noopener');
      }
    });

    test('no horizontal overflow', async ({ page }) => {
      const overflow = await page.evaluate(() =>
        Math.max(0, document.documentElement.scrollWidth - window.innerWidth)
      );
      expect(overflow, `Overflow: ${overflow}px`).toBe(0);
    });

    test('TOC, skills and footer present', async ({ page }) => {
      // TOC is display:none below 900px — check it exists in DOM on all viewports
      await expect(page.locator('.toc')).toBeAttached();
      await expect(page.locator('.sk').first()).toBeVisible();
      await expect(page.locator('footer, .pj-cta').first()).toBeVisible();
    });

    test('theme toggle works', async ({ page }) => {
      const before = await page.locator('html').getAttribute('data-theme');
      await page.locator('.theme-toggle').click();
      expect(await page.locator('html').getAttribute('data-theme')).not.toBe(before);
    });

    test('back-to-index navigation', async ({ page }) => {
      // Use the pj-next "All work" link — always visible at all viewports
      await page.locator('.pj-next a').first().click();
      await expect(page).toHaveURL(/index\.html|\//);
    });
  });
}

// ─── Navigation flow ──────────────────────────────────────────────────────────

test.describe('Navigation', () => {
  test('index → first project → back', async ({ page }) => {
    await page.goto('/');
    const href = await page.locator('.wrow').first().getAttribute('href');
    await page.locator('.wrow').first().click();
    await page.waitForLoadState('domcontentloaded');
    expect(page.url()).toContain('wastesep');
    await page.locator('.pj-next a').first().click();
    await expect(page).toHaveURL(/index\.html|\//);
  });

  test('next project link works', async ({ page }) => {
    await page.goto('/projects/video-detection.html');
    const next = page.locator('.pj-next a').last();
    const href = await next.getAttribute('href');
    if (href) {
      await next.click();
      await page.waitForLoadState('domcontentloaded');
      expect(page.url()).not.toContain('video-detection');
    }
  });
});
