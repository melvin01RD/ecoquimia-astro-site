import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { startPreview } from './helpers/vercel-preview.mjs';

// All provider traffic is intercepted in-process. Unexpected fetches fail closed.
process.env.RESEND_API_KEY = 're_synthetic_test_key';
process.env.RESEND_FROM_EMAIL = 'QA <qa@example.test>';
process.env.RESEND_TO_EMAIL = 'qa@example.test';
let preview, calls = [], providerMode = 'ok';
const originalFetch = globalThis.fetch;
globalThis.fetch = async (input, init) => {
  const url = String(input instanceof Request ? input.url : input);
  if (!url.startsWith('https://api.resend.com/')) throw new Error('Unexpected network request blocked');
  calls.push(JSON.parse(init.body));
  if (providerMode === 'error') return Response.json({ message: 'synthetic provider secret', name: 'test_error' }, { status: 500 });
  if (providerMode === 'timeout') throw new DOMException('synthetic timeout secret', 'TimeoutError');
  return Response.json({ id: 'synthetic-id' });
};
before(async () => { preview = await startPreview(); });
after(async () => { await preview.close(); globalThis.fetch = originalFetch; });

function post(path, data) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify(data);
    const req = http.request(preview.origin + path, { method: 'POST', headers: { 'content-type': 'application/json', 'content-length': Buffer.byteLength(body) } }, res => {
      let text = ''; res.setEncoding('utf8'); res.on('data', chunk => text += chunk);
      res.on('end', () => resolve({ status: res.statusCode, body: JSON.parse(text) }));
    });
    req.on('error', reject); req.end(body);
  });
}
const contact = { name: 'María Pérez', email: 'qa@example.test', phone: '', subject: 'Consulta', message: 'Mensaje sintético de prueba', company: '' };
const quote = { nombre: 'María Pérez', email: 'qa@example.test', telefono: '8095550100', servicio: 'desratizacion', mensaje: 'Mensaje sintético de prueba', website: '' };

const cases = [
  ['INT-CON-001 válido', '/api/contact', contact, 200, 1],
  ['INT-CON-002 nombre vacío', '/api/contact', {...contact,name:''}, 400, 0],
  ['INT-CON-003 nombre espacios', '/api/contact', {...contact,name:'   '}, 400, 0],
  ['INT-CON-004 correo vacío', '/api/contact', {...contact,email:''}, 400, 0],
  ['INT-CON-005 correo inválido', '/api/contact', {...contact,email:'no-es-correo'}, 400, 0],
  ['INT-CON-006 teléfono opcional vacío', '/api/contact', {...contact,phone:''}, 200, 1],
  ['INT-CON-007 teléfono válido', '/api/contact', {...contact,phone:'809-555-0100'}, 200, 1],
  ['INT-CON-008 teléfono inválido', '/api/contact', {...contact,phone:'123'}, 400, 0],
  ['INT-CON-009 mensaje vacío', '/api/contact', {...contact,message:''}, 400, 0],
  ['INT-CON-010 mensaje corto', '/api/contact', {...contact,message:'corto'}, 400, 0],
  ['INT-CON-011 asunto demasiado largo', '/api/contact', {...contact,subject:'a'.repeat(151)}, 400, 0],
  ['INT-CON-012 normalización', '/api/contact', {...contact,name:'  María Pérez  ',phone:' +1 (809) 555-0100 ',message:'  Mensaje sintético de prueba  '}, 200, 1],
  ['INT-CON-013 fallo proveedor', '/api/contact', contact, 500, 1, 'error'],
  ['INT-CON-014 excepción timeout proveedor', '/api/contact', contact, 500, 1, 'timeout'],
  ['INT-CON-015 honeypot', '/api/contact', {...contact,company:'bot'}, 200, 0],
  ['INT-COT-001 válido', '/api/send-email', quote, 200, 1],
  ['INT-COT-002 nombre vacío', '/api/send-email', {...quote,nombre:''}, 400, 0],
  ['INT-COT-003 correo inválido', '/api/send-email', {...quote,email:'mal'}, 400, 0],
  ['INT-COT-004 teléfono vacío', '/api/send-email', {...quote,telefono:''}, 400, 0],
  ['INT-COT-005 teléfono inválido', '/api/send-email', {...quote,telefono:'123'}, 400, 0],
  ['INT-COT-006 prefijo internacional', '/api/send-email', {...quote,telefono:'+1 (809) 555-0100'}, 200, 1],
  ['INT-COT-007 servicio vacío', '/api/send-email', {...quote,servicio:''}, 400, 0],
  ['INT-COT-008 servicio inexistente', '/api/send-email', {...quote,servicio:'inexistente'}, 400, 0],
  ['INT-COT-009 mensaje vacío', '/api/send-email', {...quote,mensaje:''}, 400, 0],
  ['INT-COT-010 espacios', '/api/send-email', {...quote,nombre:'   '}, 400, 0],
  ['INT-COT-011 normalización telefónica', '/api/send-email', {...quote,telefono:'809 555 0100'}, 200, 1],
  ['INT-COT-012 fallo proveedor', '/api/send-email', quote, 500, 1, 'error'],
  ['INT-COT-013 excepción timeout proveedor', '/api/send-email', quote, 500, 1, 'timeout'],
  ['INT-COT-014 contenido', '/api/send-email', quote, 200, 1],
  ['INT-COT-015 honeypot', '/api/send-email', {...quote,website:'bot'}, 200, 0],
];
for (const [id, path, input, expectedStatus, expectedCalls, mode = 'ok'] of cases) {
  test(id, async () => {
    calls = []; providerMode = mode;
    const result = await post(path, input);
    assert.equal(result.status, expectedStatus);
    assert.equal(calls.length, expectedCalls);
    assert.equal(typeof result.body, 'object');
    assert.doesNotMatch(JSON.stringify(result.body), /synthetic (?:provider|timeout) secret/);
    if (id.startsWith('INT-CON-012')) {
      assert.match(calls[0].text, /Nombre: María Pérez\n/);
      assert.match(calls[0].text, /Teléfono: \+18095550100/);
    }
    if (id.startsWith('INT-COT-011') || id.startsWith('INT-COT-014')) {
      assert.match(calls[0].html, /\+18095550100/);
      assert.match(calls[0].html, /desratizacion/);
      assert.equal(calls[0].reply_to, 'qa@example.test');
    }
  });
}
