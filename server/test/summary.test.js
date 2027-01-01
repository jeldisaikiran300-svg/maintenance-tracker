import test from 'node:test';
import assert from 'node:assert/strict';
import { summarize } from '../src/summary.js';

test('calculates collected, pending, spent and net', () => {
  const dues = [{ amount: 1000, paid: true }, { amount: 1500, paid: false }];
  assert.deepEqual(summarize(dues, [{ amount: 300 }]),
    { collected: 1000, pending: 1500, spent: 300, net: 700 });
});
