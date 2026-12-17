import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { performance } from 'node:perf_hooks';
import { startPreview } from './helpers/vercel-preview.mjs';

process.env.RESEND_API_KEY = 're_synthetic_test_key';
process.env.RESEND_FROM_EMAIL = 'QA <qa@example.test>';
process.env.RESEND_TO_EMAIL = 'qa@example.test';
process.env.MAIL_TIMEOUT_MS = '300';
let preview, provider, providerOrigin, mode, calls, disconnected, timers = new Set();
const originalFetch = globalThis.fetch;
globalThis.fetch = (input, init) => {
  const url = String(input instanceof Request ? input.url : input);
  if (!url.startsWith('https://api.resend.com/')) throw new Error('Unexpected external request blocked');
  const target = mode === 'connection' ? 'http://127.0.0.1:1/emails' : `${providerOrigin}/emails`;
  return originalFetch(target, init);
};
before(async () => {
  provider = http.createServer((req, res) => {
    calls++;
    req.resume();
    res.on('close', () => { if (!res.writableEnded) disconnected++; });
    if (mode === 'hang') return;
    const delay = mode === 'slow' ? 80 : mode === 'late' ? 650 : 0;
    const timer = setTimeout(() => {
      timers.delete(timer);
      if (!res.destroyed) {
        res.writeHead(mode === 'error' ? 500 : 200, { 'content-type': 'application/json' });
        res.end(JSON.stringify(mode === 'error' ? { message: 'synthetic internal secret' } : { id: 'synthetic-id' }));
      }
    }, delay);
    timers.add(timer);
  });
  await new Promise(resolve => provider.listen(0, '127.0.0.1', resolve));
  providerOrigin = `http://127.0.0.1:${provider.address().port}`;
  preview = await startPreview();
});
after(async () => {
  globalThis.fetch = originalFetch;
  for (const timer of timers) clearTimeout(timer);
  provider.closeAllConnections();
  await Promise.all([preview.close(), new Promise(resolve => provider.close(resolve))]);
});
function post(path, payload) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify(payload), start = performance.now();
    const request = http.request(preview.origin + path, { method: 'POST', headers: { 'content-type': 'application/json', 'content-length': Buffer.byteLength(body) } }, response => {
      let text = ''; response.setEncoding('utf8'); response.on('data', chunk => text += chunk);
      response.on('end', () => resolve({ status: response.statusCode, body: JSON.parse(text), elapsed: performance.now() - start }));
    });
    request.on('error', reject); request.end(body);
  });
}
const forms = [
  ['/api/contact', { name: 'María Pérez', email: 'qa@example.test', phone: '', subject: 'Consulta', message: 'Mensaje sintético de prueba' }],
  ['/api/send-email', { nombre: 'María Pérez', email: 'qa@example.test', telefono: '8095550100', servicio: 'palomas', mensaje: 'Mensaje sintético de prueba' }],
];
for (const [path, payload] of forms) {
  for (const [scenario, expected] of [['ok', 200], ['slow', 200], ['hang', 504], ['late', 504], ['connection', 500], ['error', 500]]) {
    test(`${path}: ${scenario}`, async () => {
      mode = scenario; calls = 0; disconnected = 0;
      const result = await post(path, payload);
      assert.equal(result.status, expected);
      assert.equal(calls, scenario === 'connection' ? 0 : 1);
      assert.doesNotMatch(JSON.stringify(result.body), /synthetic internal secret/);
      if (scenario === 'hang' || scenario === 'late') {
        assert.ok(result.elapsed >= 250 && result.elapsed < 2000, `duration ${result.elapsed}`);
        // The HTTP peer must see the aborted connection, not just an early API response.
        for (let i = 0; i < 20 && disconnected === 0; i++) await new Promise(resolve => setTimeout(resolve, 10));
        assert.equal(disconnected, 1);
      }
    });
  }
}
