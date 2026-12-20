import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { comparePriceLists, parsePriceList, reportRows, summarize } from '../lib/compare.mjs';

function sample(version) {
  return parsePriceList(readFileSync(new URL('../public/samples/pricewatch-' + version + '.csv', import.meta.url), 'utf8'));
}
const rows = comparePriceLists(sample('previous'), sample('current'));

test('rank known weekly costs first without changing the full report', () => {
  const original = rows.slice();
  for (const [order, first] of [['savings', 'CUP-12'], ['increases', 'OAT-1L']]) {
    const sorted = reportRows(rows, '', '', order);
    assert.equal(sorted[0].sku, first);
    assert.deepEqual(sorted.slice(-2).map(row => row.weeklyImpact), [null, null]);
  }
  assert.deepEqual(rows, original);
  assert.equal(summarize(rows).net, 1380n);
});

test('combine status with case-insensitive SKU and product search', () => {
  assert.equal(reportRows(rows, 'Increased', ' oat-1l ', 'name').length, 1);
  assert.equal(reportRows(rows, 'Decreased', 'milk', 'impact').length, 0);
  assert.equal(reportRows(rows, '', '', 'name')[0].sku, 'CUP-12');
});
