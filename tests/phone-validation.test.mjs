import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isValidPhone, normalizePhone, PHONE_PATTERN } from '../src/lib/validation.ts';

const valid = ['8095550100','8295550100','8495550100','809-555-0100','809 555 0100','+1 809 555 0100','+1 (809) 555-0100','18095550100'];
const invalid = ['123','1234567890','809123','80955501000','809ABC1234','0000000000','809@5550100','(809 5550100','809)5550100','   '];
for (const value of valid) test(`teléfono válido: ${value}`, () => { assert.equal(isValidPhone(value), true); assert.match(normalizePhone(value), /^\+1(?:809|829|849)[0-9]{7}$/); assert.equal(new RegExp(`^(?:${PHONE_PATTERN})$`, 'v').test(value), true); });
for (const value of invalid) test(`teléfono inválido: ${JSON.stringify(value)}`, () => assert.equal(isValidPhone(value), false));
