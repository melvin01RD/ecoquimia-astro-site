import { test } from 'node:test';
import assert from 'node:assert/strict';
import { startPreview } from './helpers/vercel-preview.mjs';

test('legacy service paths redirect on the current origin', async () => {
  const preview = await startPreview();
  try {
    for (const path of ['/services', '/services/']) {
      const response = await fetch(preview.origin + path, { redirect: 'manual' });
      assert.equal(response.status, 301);
      assert.equal(response.headers.get('location'), '/servicios');
    }
  } finally { await preview.close(); }
});
