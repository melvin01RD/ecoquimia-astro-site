import { test, expect } from '@playwright/test';

const contactValid = { name: 'María Pérez', email: 'qa@example.test', subject: 'Consulta', message: 'Mensaje sintético de prueba' };
const quoteValid = { nombre: 'María Pérez', email: 'qa@example.test', telefono: '8095550100', servicio: 'palomas', mensaje: 'Solicitud sintética de prueba' };

const invalidContact = [
  ['nombre vacío', 'Nombre y apellido', ''], ['nombre corto', 'Nombre y apellido', 'A'],
  ['nombre espacios', 'Nombre y apellido', '   '], ['correo vacío', 'Email', ''],
  ['correo inválido', 'Email', 'correo-invalido'], ['teléfono inválido', 'Teléfono', '123'],
  ['asunto vacío', 'Asunto', ''], ['mensaje vacío', 'Mensaje', ''],
  ['mensaje corto', 'Mensaje', 'breve'], ['mensaje espacios', 'Mensaje', '   '],
] as const;
for (const [title, label, value] of invalidContact) test(`CON invalidación: ${title}`, async ({ page }) => {
  await page.goto('/contacto');
  const field = page.getByLabel(label, { exact: true });
  await field.fill(value); await field.blur();
  await expect(field).toHaveAttribute('aria-invalid', 'true');
  await expect(page.locator(`#${await field.getAttribute('aria-describedby')}`)).not.toBeEmpty();
});

async function fillContact(page: import('@playwright/test').Page) {
  await page.getByLabel('Nombre y apellido').fill(contactValid.name);
  await page.getByLabel('Email', { exact: true }).fill(contactValid.email);
  await page.getByLabel('Asunto').fill(contactValid.subject);
  await page.getByLabel('Mensaje', { exact: true }).fill(contactValid.message);
}
for (const status of [400, 500]) test(`CON respuesta ${status} conserva formulario`, async ({ page }) => {
  await page.route('**/api/contact', route => route.fulfill({ status, contentType: 'application/json', body: '{}' }));
  await page.goto('/contacto'); await fillContact(page); await page.getByRole('button', { name: 'Enviar mensaje' }).click();
  await expect(page.locator('#contact-toast')).toContainText('No se pudo enviar');
  await expect(page.getByLabel('Nombre y apellido')).toHaveValue(contactValid.name);
  await expect(page.getByRole('button', { name: 'Enviar mensaje' })).toBeEnabled();
});
test('CON éxito limpia los datos', async ({ page }) => {
  await page.route('**/api/contact', route => route.fulfill({ status: 200, json: { ok: true, message: 'Recibido' } }));
  await page.goto('/contacto'); await fillContact(page); await page.getByRole('button', { name: 'Enviar mensaje' }).click();
  await expect(page.locator('#contact-toast')).toHaveText('Recibido');
  await expect(page.getByLabel('Nombre y apellido')).toHaveValue('');
});
test('CON error de conexión conserva datos', async ({ page }) => {
  await page.route('**/api/contact', route => route.abort('failed'));
  await page.goto('/contacto'); await fillContact(page); await page.getByRole('button', { name: 'Enviar mensaje' }).click();
  await expect(page.locator('#contact-toast')).toContainText('Error de red');
  await expect(page.getByLabel('Mensaje', { exact: true })).toHaveValue(contactValid.message);
});
test('CON teléfono opcional acepta vacío', async ({ page }) => {
  await page.goto('/contacto'); const field = page.getByLabel('Teléfono'); await field.focus(); await field.blur();
  await expect(field).toHaveAttribute('aria-invalid', 'false');
});

const invalidQuote = [
  ['nombre vacío', 'Nombre', ''], ['nombre corto', 'Nombre', 'A'], ['nombre espacios', 'Nombre', '   '],
  ['correo vacío', 'Correo', ''], ['correo inválido', 'Correo', 'no-es-correo'],
  ['teléfono vacío', 'Teléfono', ''], ['teléfono corto', 'Teléfono', '809123'],
  ['teléfono con letras', 'Teléfono', '809ABC1234'], ['mensaje vacío', 'Describe tu necesidad', ''],
  ['mensaje corto', 'Describe tu necesidad', 'abc'], ['mensaje espacios', 'Describe tu necesidad', '   '],
] as const;
for (const [title, label, value] of invalidQuote) test(`COT invalidación: ${title}`, async ({ page }) => {
  await page.goto('/cotizacion'); const field = page.getByLabel(label, { exact: true });
  await field.fill(value); await field.blur(); await expect(field).toHaveAttribute('aria-invalid', 'true');
  await expect(page.locator(`#${await field.getAttribute('aria-describedby')}`)).not.toBeEmpty();
});
async function fillQuote(page: import('@playwright/test').Page) {
  await page.getByLabel('Nombre', { exact: true }).fill(quoteValid.nombre);
  await page.getByLabel('Correo', { exact: true }).fill(quoteValid.email);
  await page.getByLabel('Teléfono').fill(quoteValid.telefono);
  await page.getByLabel('Tipo de servicio').selectOption(quoteValid.servicio);
  await page.getByLabel('Describe tu necesidad').fill(quoteValid.mensaje);
}
for (const status of [400, 500]) test(`COT respuesta ${status} conserva formulario`, async ({ page }) => {
  await page.route('**/api/send-email', route => route.fulfill({ status, json: { error: 'detalle interno' } }));
  await page.goto('/cotizacion'); await fillQuote(page); await page.getByRole('button', { name: 'Enviar', exact: true }).click();
  await expect(page.locator('#status')).toContainText('No se pudo enviar');
  await expect(page.locator('#status')).not.toContainText('detalle interno');
  await expect(page.getByLabel('Nombre', { exact: true })).toHaveValue(quoteValid.nombre);
  await expect(page.getByRole('button', { name: 'Enviar', exact: true })).toBeEnabled();
});
test('COT error de conexión conserva datos', async ({ page }) => {
  await page.route('**/api/send-email', route => route.abort('failed'));
  await page.goto('/cotizacion'); await fillQuote(page); await page.getByRole('button', { name: 'Enviar', exact: true }).click();
  await expect(page.locator('#status')).toContainText('Error de conexión');
  await expect(page.getByLabel('Describe tu necesidad')).toHaveValue(quoteValid.mensaje);
});
test('COT servicio requerido enfoca el primer campo inválido', async ({ page }) => {
  await page.goto('/cotizacion'); await fillQuote(page); await page.getByLabel('Tipo de servicio').selectOption('');
  await page.getByRole('button', { name: 'Enviar', exact: true }).click();
  await expect(page.getByLabel('Tipo de servicio')).toBeFocused();
  await expect(page.getByLabel('Tipo de servicio')).toHaveAttribute('aria-invalid', 'true');
});
test('COT tarjeta actualiza el desplegable y URL', async ({ page }) => {
  await page.goto('/cotizacion?campaign=qa'); await page.getByRole('button', { name: 'Seleccionar servicio: Control de palomas' }).click();
  await expect(page.getByLabel('Tipo de servicio')).toHaveValue('palomas');
  expect(new URL(page.url()).searchParams.get('campaign')).toBe('qa');
  expect(new URL(page.url()).searchParams.get('service')).toBe('palomas');
});
test('COT éxito va a gracias sin nombre en la URL', async ({ page }) => {
  await page.route('**/api/send-email', route => route.fulfill({ status: 200, json: { success: true } }));
  await page.goto('/cotizacion'); await fillQuote(page); await page.getByRole('button', { name: 'Enviar', exact: true }).click();
  await expect(page).toHaveURL(/\/gracias/); expect(new URL(page.url()).searchParams.has('name')).toBe(false);
});
