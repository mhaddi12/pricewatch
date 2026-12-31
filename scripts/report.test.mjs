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

test('minimum percentage works with status, search and zero previous prices', () => {
  const filtered = reportRows(rows, '', '', 'name', '5');
  assert.deepEqual(filtered.map(r => r.sku), ['CUP-12', 'OAT-1L', 'ESP-1KG']);
  assert.deepEqual(reportRows(rows, 'Increased', 'milk', 'impact', '10').map(r => r.sku), ['OAT-1L']);
  assert.equal(reportRows(rows, '', '', 'impact', '100').length, 0);
  assert.equal(reportRows(rows, '', '', 'impact', '0').length, rows.length);
  const zeroPrice = [{ name: 'Free', sku: 'ZERO', percentage: null, status: 'Increased' }];
  assert.equal(reportRows(zeroPrice, '', '', 'impact', '1').length, 0);
});

test('weekly breakdown separates costs and savings and excludes missing quantities', () => {
  const summary = summarize(rows);
  assert.equal(summary.weeklyIncreases, 1780n);
  assert.equal(summary.weeklySavings, 400n);
  assert.equal(summary.weeklyIncreases - summary.weeklySavings, summary.net);
  const unknown = summarize([{change: 100, weeklyImpact: null, status: 'Increased'}]);
  assert.equal(unknown.covered, 0);
  assert.equal(unknown.weeklyIncreases, 0n);
  assert.equal(unknown.weeklySavings, 0n);
  assert.equal(summarize([]).net, 0n);
});

test('sort percentage changes without quantities and place unknown percentages last', () => {
  const input = [
    {sku:'small',name:'Small',percentage:5,weeklyImpact:null,status:'Increased'},
    {sku:'zero',name:'Zero previous price',percentage:null,weeklyImpact:400,status:'Increased'},
    {sku:'big',name:'Big',percentage:50,weeklyImpact:null,status:'Increased'},
    {sku:'saving',name:'Saving',percentage:-20,weeklyImpact:null,status:'Decreased'},
  ];
  const original = input.slice();
  assert.deepEqual(reportRows(input, '', '', 'percent-increases').map(r => r.sku), ['big','small','saving','zero']);
  assert.deepEqual(reportRows(input, '', '', 'percent-decreases').map(r => r.sku), ['saving','small','big','zero']);
  assert.deepEqual(reportRows(input, 'Increased', '', 'percent-increases', '10').map(r => r.sku), ['big']);
  assert.deepEqual(input, original);
});

test('price changes filter combines increases and decreases with search and thresholds', () => {
  const changes = reportRows(rows, 'Changed', '', 'impact');
  assert.equal(changes.length, 4);
  assert(changes.every(row => ['Increased', 'Decreased'].includes(row.status)));
  assert.equal(reportRows(rows, 'Changed', 'cup', 'name')[0].sku, 'CUP-12');
  assert.equal(reportRows(rows, 'Changed', '', 'percent-increases', '5').length, 3);
  assert.equal(reportRows(rows, 'Changed', 'napkins', 'impact').length, 0);
});

test('missing quantity filter excludes zero quantities, unchanged and unmatched products', () => {
  const previous = parsePriceList('sku,name,price,weekly_quantity\nA,Milk,2,\nB,Cups,2,0\nC,Tea,2,\nD,Removed,2,\nF,Coffee,2,');
  const current = parsePriceList('sku,name,price,weekly_quantity\nA,Milk,3,\nB,Cups,3,\nC,Tea,2,\nE,Added,2,\nF,Coffee,1,');
  const compared = comparePriceLists(previous, current);
  assert.deepEqual(reportRows(compared, 'NeedsQuantity', '', 'name').map(r => r.sku), ['F','A']);
  assert.equal(reportRows(compared, 'NeedsQuantity', 'milk', 'impact').length, 1);
  assert.equal(reportRows(compared, 'NeedsQuantity', '', 'impact', '60').length, 0);
});
