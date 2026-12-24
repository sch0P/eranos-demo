import assert from 'node:assert/strict';
import { test } from 'node:test';
import { salutation } from '../src/salutation.js';

test('dit bonjour le jour et bonsoir la nuit', () => {
  assert.equal(salutation(5), 'Bonjour');
  assert.equal(salutation(17), 'Bonjour');
  assert.equal(salutation(18), 'Bonsoir');
  assert.equal(salutation(3), 'Bonsoir');
});
