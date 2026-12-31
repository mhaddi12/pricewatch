const MAX_ROWS = 20000;

function readCsv(input) {
  const source = input.replace(/^\uFEFF/, '');
  const rows = [];
  let row = [];
  let value = '';
  let quoted = false;
  let closed = false;
  const finishCell = () => {
    row.push(value.trim());
    value = '';
    closed = false;
  };
  const finishRow = () => {
    finishCell();
    if (row.some(Boolean)) rows.push(row);
    if (rows.length > MAX_ROWS + 1) throw new Error('Use at most 20,000 product rows per file.');
    row = [];
  };

  for (let i = 0; i < source.length; i += 1) {
    const character = source[i];
    if (quoted) {
      if (character !== '"') value += character;
      else if (source[i + 1] === '"') {
        value += '"';
        i += 1;
      } else {
        quoted = false;
        closed = true;
      }
    } else if (character === ',') finishCell();
    else if (character === '\r' || character === '\n') {
      finishRow();
      if (character === '\r' && source[i + 1] === '\n') i += 1;
    } else if (character === '"' && !value && !closed) quoted = true;
    else if (closed || character === '"') throw new Error('Invalid CSV quotes. Export the file as a comma-separated CSV.');
    else value += character;
  }
  if (quoted) throw new Error('A quoted CSV field is missing its closing quote.');
  finishRow();
  return rows;
}

export function parsePriceList(input) {
  const [header = [], ...rows] = readCsv(input);
  const columns = header.map((name) => name.toLowerCase());
  const [skuIndex, nameIndex, priceIndex, quantityIndex] = ['sku', 'name', 'price', 'weekly_quantity'].map((name) => columns.indexOf(name));
  if ([skuIndex, nameIndex, priceIndex].includes(-1)) {
    throw new Error('Required columns: sku, name and price. The weekly_quantity column is optional.');
  }
  if (new Set(columns).size !== columns.length) throw new Error('Each column header must appear only once.');
  if (!rows.length) throw new Error('The file needs at least one product row.');

  const products = new Map();
  for (const [index, row] of rows.entries()) {
    const record = index + 2;
    const [sku, name, price, quantity] = [skuIndex, nameIndex, priceIndex, quantityIndex].map((column) => row[column] ?? '');
    if (row.length !== header.length || !sku || !name) throw new Error('Check record ' + record + ' for missing fields or extra commas.');
    if (!/^\d{1,7}(?:\.\d{1,2})?$/.test(price)) throw new Error('Record ' + record + ' needs a price like 2.35, without a currency symbol.');
    if (quantity && !/^\d{1,5}$/.test(quantity)) throw new Error('Record ' + record + ' needs a whole weekly quantity up to 99,999.');
    const key = sku.toUpperCase();
    if (products.has(key)) throw new Error('Duplicate SKU ' + sku + ' in record ' + record + '. Keep one row per SKU.');
    products.set(key, { sku, name, cents: Math.round(Number(price) * 100), quantity: quantity ? Number(quantity) : null });
  }
  return products;
}

export function comparePriceLists(previous, current) {
  const rows = [];
  for (const [key, next] of current) {
    const old = previous.get(key);
    const change = old ? next.cents - old.cents : null;
    const quantity = next.quantity ?? old?.quantity ?? null;
    rows.push({
      sku: next.sku, name: next.name, old: old?.cents ?? null, current: next.cents, change,
      percentage: old?.cents ? change / old.cents * 100 : null,
      weeklyImpact: change !== null && quantity !== null ? change * quantity : null,
      status: !old ? 'Added' : change > 0 ? 'Increased' : change < 0 ? 'Decreased' : 'Unchanged',
    });
  }
  for (const [key, old] of previous) {
    if (!current.has(key)) {
      rows.push({ sku: old.sku, name: old.name, old: old.cents, current: null, change: null, percentage: null, weeklyImpact: null, status: 'Removed' });
    }
  }
  return rows.sort((a, b) => Math.abs(b.weeklyImpact ?? 0) - Math.abs(a.weeklyImpact ?? 0)
    || Math.abs(b.change ?? 0) - Math.abs(a.change ?? 0) || a.name.localeCompare(b.name));
}

export function summarize(rows) {
  const changed = rows.filter((row) => row.change);
  const withQuantity = changed.filter((row) => row.weeklyImpact !== null);
  return {
    increases: rows.filter((row) => row.status === 'Increased').length,
    decreases: rows.filter((row) => row.status === 'Decreased').length,
    covered: withQuantity.length,
    changed: changed.length,
    weeklyIncreases: withQuantity.filter(row => row.weeklyImpact > 0)
      .reduce((total, row) => total + BigInt(row.weeklyImpact), 0n),
    weeklySavings: withQuantity.filter(row => row.weeklyImpact < 0)
      .reduce((total, row) => total - BigInt(row.weeklyImpact), 0n),
    net: withQuantity.reduce((total, row) => total + BigInt(row.weeklyImpact), 0n),
  };
}

export function buildReport(rows, currency) {
  const textCell = (value) => {
    const text = String(value);
    const safe = /^[\s]*[=+@-]|^[\t\r]/.test(text) ? "'" + text : text;
    return '"' + safe.replaceAll('"', '""') + '"';
  };
  const price = (value) => value === null ? '' : (value / 100).toFixed(2);
  const data = rows.map((row) => [
    textCell(row.sku), textCell(row.name), row.status, currency, price(row.old), price(row.current),
    price(row.change), row.percentage?.toFixed(2) ?? '', price(row.weeklyImpact),
  ].join(','));
  return ['sku,name,status,currency,previous_price,current_price,price_change,change_percent,weekly_impact', ...data].join('\r\n');
}

export function reportRows(rows, filter, query, order, minimumPercent = '') {
  const term = query.trim().toLowerCase();
  const threshold = Number(minimumPercent);
  const hasThreshold = Number.isFinite(threshold) && threshold > 0;
  const matching = rows.filter(row => {
    const changed = row.status === 'Increased' || row.status === 'Decreased';
    const matchesFilter = !filter || (filter === 'Changed' ? changed
      : filter === 'NeedsQuantity' ? changed && row.weeklyImpact === null : row.status === filter);
    return matchesFilter &&
      (!hasThreshold || (row.percentage !== null && Math.abs(row.percentage) >= threshold)) &&
      (row.name.toLowerCase().includes(term) || row.sku.toLowerCase().includes(term));
  });
  if (order === 'name') return matching.sort((a, b) => a.name.localeCompare(b.name, 'en-GB'));
  if (order === 'impact') return matching; // Already ranked by absolute impact.
  const byPercentage = order === 'percent-increases' || order === 'percent-decreases';
  const field = byPercentage ? 'percentage' : 'weeklyImpact';
  const direction = order === 'savings' || order === 'percent-decreases' ? 1 : -1;
  return matching.sort((a, b) => {
    if (a[field] === null) return b[field] === null ? 0 : 1;
    if (b[field] === null) return -1;
    return direction * (a[field] - b[field]);
  });
}
