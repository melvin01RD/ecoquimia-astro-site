import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const pages = ['/', '/nosotros', '/servicios', '/contacto', '/cotizacion'];
for (const path of pages) test(`A11Y axe crítico y serio ${path}`, async ({ page }) => {
  await page.goto(path);
  const report = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  const serious = report.violations.filter(v => v.impact === 'critical' || v.impact === 'serious');
  expect(serious.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.map(n => n.target) }))).toEqual([]);
});
for (const path of pages) test(`SEO metadatos y canonical ${path}`, async ({ page }) => {
  await page.goto(`${path}?utm_source=qa`);
  await expect(page.locator('title')).not.toBeEmpty();
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new RegExp(`^https://fumigadoraecoquimia\\.com\\.do${path === '/' ? '/$' : path + '/?$'}`));
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /.+/);
});
for (const path of pages) test(`WHATSAPP número configurado ${path}`, async ({ page }) => {
  await page.goto(path); const links = page.locator('a[href*="wa.me/"]'); expect(await links.count()).toBeGreaterThan(0);
  for (const link of await links.all()) expect(await link.getAttribute('href')).toMatch(/^https:\/\/wa\.me\/18097777586(?:\?|$)/);
});
for (const path of pages) test(`A11Y idioma y un único contenido principal ${path}`, async ({ page }) => {
  await page.goto(path); await expect(page.locator('html')).toHaveAttribute('lang', 'es'); await expect(page.locator('main')).toHaveCount(1);
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
});
test('NAV enlace de inicio devuelve a portada', async ({ page }) => {
  await page.goto('/contacto'); await page.getByRole('link', { name: 'Inicio', exact: true }).first().click(); await expect(page).toHaveURL('/');
});
test('NAV marca de página actual en escritorio', async ({ page }) => {
  await page.goto('/servicios'); await expect(page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Servicios' })).toHaveAttribute('aria-current', 'page');
});
