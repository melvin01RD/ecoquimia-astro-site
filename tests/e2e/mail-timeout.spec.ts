import { test, expect } from '@playwright/test';

for (const kind of ['contact', 'quote'] as const) test(`${kind}: 504 recupera y evita envío duplicado`, async ({ page }) => {
  let calls = 0;
  let release!: () => void;
  const pending = new Promise<void>(resolve => { release = resolve; });
  await page.route(kind === 'contact' ? '**/api/contact' : '**/api/send-email', async route => {
    calls++;
    await pending;
    await route.fulfill({ status: 504, json: { error: 'synthetic internal detail' } });
  });
  await page.goto(kind === 'contact' ? '/contacto' : '/cotizacion');
  if (kind === 'contact') {
    await page.getByLabel('Nombre y apellido').fill('María Pérez');
    await page.getByLabel('Email', { exact: true }).fill('qa@example.test');
    await page.getByLabel('Asunto').fill('Consulta');
    await page.getByLabel('Mensaje', { exact: true }).fill('Mensaje sintético de prueba');
  } else {
    await page.getByLabel('Nombre', { exact: true }).fill('María Pérez');
    await page.getByLabel('Correo', { exact: true }).fill('qa@example.test');
    await page.getByLabel('Teléfono').fill('8095550100');
    await page.getByLabel('Tipo de servicio').selectOption('palomas');
    await page.getByLabel('Describe tu necesidad').fill('Mensaje sintético de prueba');
  }
  const button = page.getByRole('button', { name: kind === 'contact' ? 'Enviar mensaje' : 'Enviar', exact: true });
  await button.click();
  await expect(page.getByRole('button', { name: 'Enviando...' })).toBeDisabled();
  // A second submit event cannot create another request while the first is pending.
  await page.locator(kind === 'contact' ? '#contact-form' : '#quoteForm').evaluate((form: HTMLFormElement) => form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })));
  expect(calls).toBe(1);
  release();
  await expect(button).toBeEnabled();
  const status = page.locator(kind === 'contact' ? '#contact-toast' : '#status');
  await expect(status).toContainText('No se pudo enviar');
  await expect(status).not.toContainText('synthetic internal detail');
  await expect(page.getByLabel(kind === 'contact' ? 'Nombre y apellido' : 'Nombre', { exact: true })).toHaveValue('María Pérez');
});
