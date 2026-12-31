import { test, expect } from '@playwright/test';

const paths = ['/', '/nosotros', '/servicios', '/contacto', '/cotizacion', '/politicas'];

for (const width of [320, 375, 500, 767]) for (const path of paths) test(`MENU visible con scroll ${width} ${path}`, async ({ page }) => {
  await page.setViewportSize({ width, height: 640 });
  await page.goto(path);
  await page.evaluate(() => window.scrollTo({ top: 500, behavior: 'instant' }));
  const before = await page.evaluate(() => scrollY);
  expect(before).toBeGreaterThan(0);
  // Raw mouse click: locator.click() scrolls sticky elements first and would move the page.
  const box = (await page.getByRole('button', { name: 'Abrir menú' }).boundingBox())!;
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await expect(page.getByRole('button', { name: 'Cerrar menú' })).toBeInViewport({ ratio: 1 });
  const nav = page.getByRole('navigation', { name: 'Móvil' });
  for (const link of await nav.getByRole('link').all()) await expect(link).toBeInViewport({ ratio: 1 });
  await expect(nav.getByRole('link', { name: 'Cotización' })).toHaveAttribute('href', '/cotizacion');
  await page.mouse.move(width / 2, 600);
  await page.mouse.wheel(0, 400);
  await page.waitForTimeout(150);
  expect(await page.evaluate(() => scrollY)).toBe(before);
  await page.keyboard.press('Escape');
  await expect(nav).toBeHidden();
  expect(await page.evaluate(() => scrollY)).toBe(before);
  await page.mouse.wheel(0, -200);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThan(before);
});

test('SERVICIOS no salta niveles de encabezado', async ({ page }) => {
  await page.goto('/servicios');
  const levels = await page.locator('main :is(h1,h2,h3,h4)').evaluateAll(nodes => nodes.map(node => Number(node.tagName[1])));
  levels.forEach((level, index) => expect(level - (levels[index - 1] ?? 0)).toBeLessThanOrEqual(1));
});
