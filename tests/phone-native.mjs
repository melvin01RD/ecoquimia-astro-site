import { chromium, firefox, webkit } from 'playwright';
import assert from 'node:assert/strict';
import { startPreview } from './helpers/vercel-preview.mjs';

const valid = ['8095550100', '8295550100', '8495550100', '809-555-0100', '809 555 0100', '+1 809 555 0100', '+1 (809) 555-0100', '18095550100'];
const invalid = ['123', '1234567890', '809123', '80955501000', '809ABC1234', '0000000000', '809@5550100', '(809 5550100', '809)5550100', '   '];
const preview = await startPreview();
try {
  for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
    const browser = await engine.launch();
    try {
      const page = await browser.newPage();
      for (const [path, selector] of [['/contacto', '#phone'], ['/cotizacion', '#telefono']]) {
        await page.goto(preview.origin + path);
        const field = page.locator(selector);
        for (const value of [...valid, ...invalid]) {
          // Set the DOM value without firing application events: inspect native patternMismatch.
          const mismatch = await field.evaluate((input, v) => { input.setCustomValidity(''); input.value = v; return input.validity.patternMismatch; }, value);
          assert.equal(mismatch, invalid.includes(value), `${name} ${path}: ${JSON.stringify(value)}`);
        }
        const empty = await field.evaluate(input => { input.value = ''; return input.validity.valueMissing; });
        assert.equal(empty, path === '/cotizacion', `${name} ${path}: required`);
      }
      console.log(`${name}: 38 native browser checks PASS`);
    } finally { await browser.close(); }
  }
} finally { await preview.close(); }
