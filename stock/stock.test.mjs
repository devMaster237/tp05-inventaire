import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getStock } from './server.mjs';

test('stock disponible, épuisé ou inconnu', () => {
    assert.equal(getStock('A1'), 3);
    assert.equal(getStock('B2'), 0);
    assert.equal(getStock('X'), null);
});