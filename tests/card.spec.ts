import { expect, test } from '@playwright/test';
import { pathToFileURL } from 'node:url';
import { profile } from '../src/data/profile';

test('shows the name, bio and contact links', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(profile.name);
  await expect(page.getByText(profile.bio)).toBeVisible();
  await expect(page.getByRole('link', { name: profile.email })).toHaveAttribute('href', `mailto:${profile.email}`);
  for (const link of profile.links) {
    await expect(page.getByRole('link', { name: link.label })).toHaveAttribute('href', link.url);
  }
});

test('has no article, project or dashboard links', async ({ page }) => {
  await page.goto('/');
  const hrefs = await page.locator('a').evaluateAll((as) => as.map((a) => a.getAttribute('href') ?? ''));
  expect(hrefs.filter((h) => h.startsWith('/'))).toEqual([]);
});

test('theme toggle switches and remembers the theme', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  const html = page.locator('html');
  await expect(html).toHaveAttribute('data-theme', 'light');
  await page.getByRole('button', { name: 'Switch light or dark theme' }).click();
  await expect(html).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(html).toHaveAttribute('data-theme', 'dark');
});

test('role line rotates', async ({ page }) => {
  await page.goto('/');
  const active = page.locator('[data-roles] .is-active');
  await expect(active).toHaveText(profile.roles[0]);
  await expect(active).toHaveText(profile.roles[1], { timeout: 5000 });
});

test('reduced motion shows everything at once and keeps the first role', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveCSS('opacity', '1');
  await page.waitForTimeout(3200);
  await expect(page.locator('[data-roles] .is-active')).toHaveText(profile.roles[0]);
});

test('worker sends old hosts and old paths home', async () => {
  const worker = (await import(pathToFileURL('public/_worker.js').href)).default;
  const env = { ASSETS: { fetch: async () => new Response('asset') } };
  const go = (url: string) => worker.fetch(new Request(url), env) as Promise<Response>;

  for (const url of ['https://cn.ethanchang.io/toolset', 'https://www.ethanchang.io/']) {
    const res = await go(url);
    expect(res.status).toBe(301);
    expect(res.headers.get('location')).toBe('https://ethanchang.io/');
  }
  for (const path of ['/toolset', '/articles', '/projects/robert', '/about', '/dashboard', '/index.html']) {
    const res = await go(`https://ethanchang.io${path}`);
    expect(res.status, path).toBe(301);
    expect(res.headers.get('location')).toBe('https://ethanchang.io/');
  }
  for (const path of ['/', '/favicon.svg', '/_astro/index.css', '/robots.txt']) {
    expect(await (await go(`https://ethanchang.io${path}`)).text(), path).toBe('asset');
  }
});
