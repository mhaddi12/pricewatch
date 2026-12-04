import { buildReport, comparePriceLists, parsePriceList, summarize } from './compare.mjs';

const get = (id) => document.getElementById(id);
const form = get('comparison');
const status = get('status');
const currency = get('currency');
const results = get('results');
const pageSize = 50;
const maxBytes = 5 * 1024 * 1024;
let rows = [];
let page = 1;
let reportCurrency = currency.value;

function money(cents, signed = false) {
  if (cents === null) return '—';
  const amount = BigInt(cents);
  const magnitude = amount < 0n ? -amount : amount;
  const formatter = new Intl.NumberFormat('en-GB', {
    style: 'currency', currency: reportCurrency, minimumFractionDigits: 2, maximumFractionDigits: 2,
  });
  const fraction = (magnitude % 100n).toString().padStart(2, '0');
  const sign = amount < 0n ? '−' : signed && amount > 0n ? '+' : '';
  return sign + formatter.formatToParts(magnitude / 100n)
    .map((part) => part.type === 'fraction' ? fraction : part.value).join('');
}

function node(tag, value) {
  const element = document.createElement(tag);
  element.textContent = value;
  return element;
}

function setStatus(message, error = false) {
  status.textContent = message;
  status.classList.toggle('error', error);
}

function renderRows() {
  const query = get('search').value.trim().toLowerCase();
  const filter = get('filter').value;
  const matching = rows.filter((row) => (filter === 'All' || row.status === filter)
    && (row.sku.toLowerCase().includes(query) || row.name.toLowerCase().includes(query)));
  const offset = (page - 1) * pageSize;
  const body = get('report-body');
  body.replaceChildren();

  for (const row of matching.slice(offset, offset + pageSize)) {
    const tr = document.createElement('tr');
    const product = document.createElement('td');
    product.append(node('strong', row.name), node('small', row.sku));
    const percentage = row.percentage === null || row.change === 0 ? '' : ' (' + row.percentage.toFixed(1) + '%)';
    const change = node('td', money(row.change, true) + percentage);
    const weekly = node('td', money(row.weeklyImpact, true));
    if (row.change) change.className = row.change > 0 ? 'up' : 'down';
    if (row.weeklyImpact) weekly.className = row.weeklyImpact > 0 ? 'up' : 'down';
    tr.append(product, node('td', money(row.old)), node('td', money(row.current)), change, weekly, node('td', row.status));
    body.append(tr);
  }

  get('row-count').textContent = matching.length
    ? (offset + 1) + '–' + Math.min(offset + pageSize, matching.length) + ' of ' + matching.length + ' products'
    : 'No products match these filters.';
  get('back').disabled = page === 1;
  get('forward').disabled = offset + pageSize >= matching.length;
}

function renderReport(nextRows, source, selectedCurrency) {
  rows = nextRows;
  page = 1;
  reportCurrency = selectedCurrency;
  get('search').value = '';
  get('filter').value = 'All';
  get('result-source').textContent = source;
  const summary = summarize(rows);
  const metrics = get('metrics');
  metrics.replaceChildren();
  const stats = [
    [summary.increases, 'Price increases'],
    [summary.decreases, 'Price decreases'],
    [summary.covered ? money(summary.net, true) : '—', 'Net weekly impact'],
  ];
  for (const [value, label] of stats) {
    const card = document.createElement('div');
    card.className = 'metric';
    card.append(node('strong', value), node('span', label));
    metrics.append(card);
  }
  get('coverage').textContent = summary.changed
    ? 'Weekly estimates include ' + summary.covered + ' of ' + summary.changed + ' products with price changes. Added and removed products are listed separately.'
    : 'There were no price changes for matching SKUs.';
  renderRows();
  results.hidden = false;
  get('results-title').focus({ preventScroll: true });
  results.scrollIntoView({ block: 'start' });
}

async function loadList(file, label) {
  if (!file) throw new Error('Choose the ' + label.toLowerCase() + ' CSV.');
  if (file.size > maxBytes) throw new Error(label + ' CSV exceeds 5 MB.');
  try {
    const input = new TextDecoder('utf-8', { fatal: true }).decode(await file.arrayBuffer());
    return parsePriceList(input);
  } catch (error) {
    const message = error instanceof TypeError ? 'Save your file as UTF-8 CSV and try again.' : error.message;
    throw new Error(label + ' CSV: ' + message);
  }
}

const comparisonButtons = [...document.querySelectorAll('.sample-trigger'), form.querySelector('[type=submit]')];
async function runComparison(build) {
  comparisonButtons.forEach((button) => { button.disabled = true; });
  results.hidden = true;
  setStatus('Comparing price lists…');
  try {
    const { previous, current, source, selectedCurrency } = await build();
    renderReport(comparePriceLists(previous, current), source, selectedCurrency);
    setStatus('');
  } catch (error) {
    setStatus(error.message, true);
    status.scrollIntoView({ block: 'nearest' });
  } finally {
    comparisonButtons.forEach((button) => { button.disabled = false; });
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const previousFile = get('previous').files[0];
  const currentFile = get('current').files[0];
  const selectedCurrency = currency.value;
  void runComparison(async () => {
    const [previous, current] = await Promise.all([loadList(previousFile, 'Previous'), loadList(currentFile, 'Current')]);
    return { previous, current, source: previousFile.name + ' compared with ' + currentFile.name, selectedCurrency };
  });
});

for (const button of document.querySelectorAll('.sample-trigger')) {
  button.addEventListener('click', () => {
    void runComparison(async () => {
      const lists = await Promise.all(['previous', 'current'].map(async (period) => {
        const response = await fetch('/pricewatch/samples/pricewatch-' + period + '.csv');
        if (!response.ok) throw new Error('Sample files could not load. Try again or choose your own CSV files.');
        return parsePriceList(await response.text());
      }));
      return { previous: lists[0], current: lists[1], source: 'Sample café price lists', selectedCurrency: 'GBP' };
    });
  });
}

for (const id of ['filter', 'search']) {
  get(id).addEventListener(id === 'filter' ? 'change' : 'input', () => {
    page = 1;
    renderRows();
  });
}
for (const [id, direction] of [['back', -1], ['forward', 1]]) {
  get(id).addEventListener('click', () => {
    page += direction;
    renderRows();
  });
}
get('download').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([buildReport(rows, reportCurrency)], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'pricewatch-comparison.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
