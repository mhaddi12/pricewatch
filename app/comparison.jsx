'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { buildReport, comparePriceLists, parsePriceList, reportRows, summarize } from '../lib/compare.mjs';
import { Icon } from './ui-icon.jsx';

const PAGE_SIZE = 50;
const MAX_BYTES = 5 * 1024 * 1024;
const FILTERS = ['Increased', 'Decreased', 'Unchanged', 'Added', 'Removed'];

function formatMoney(cents, formatter, signed = false) {
  if (cents === null) return '—';
  const amount = BigInt(cents);
  const magnitude = amount < 0n ? -amount : amount;
  const fraction = (magnitude % 100n).toString().padStart(2, '0');
  const sign = amount < 0n ? '−' : signed && amount > 0n ? '+' : '';
  return sign + formatter.formatToParts(magnitude / 100n)
    .map(part => part.type === 'fraction' ? fraction : part.value).join('');
}

async function readList(file, label) {
  if (!file?.name) throw new Error('Choose the ' + label.toLowerCase() + ' CSV.');
  if (file.size > MAX_BYTES) throw new Error(label + ' CSV exceeds 5 MB.');
  let input;
  try {
    input = new TextDecoder('utf-8', { fatal: true }).decode(await file.arrayBuffer());
  } catch {
    throw new Error(label + ' CSV could not be read. Save it as UTF-8 CSV and try again.');
  }
  try {
    return parsePriceList(input);
  } catch (error) {
    throw new Error(label + ' CSV: ' + error.message);
  }
}

function downloadReport(rows, currency, filtered = false) {
  const url = URL.createObjectURL(new Blob([buildReport(rows, currency)], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filtered ? 'pricewatch-filtered-comparison.csv' : 'pricewatch-comparison.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function Report({ result, prefix }) {
  const { rows, currency, source } = result;
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('');
  const [minimumPercent, setMinimumPercent] = useState('');
  const [order, setOrder] = useState('impact');
  const [page, setPage] = useState(1);
  const [projectionWeeks, setProjectionWeeks] = useState('4');
  const heading = useRef(null);
  const searchInput = useRef(null);
  function clearFilters() {
    setFilter('');
    setQuery('');
    setMinimumPercent('');
    setPage(1);
    searchInput.current?.focus();
  }
  useEffect(() => {
    heading.current.focus({ preventScroll: true });
    heading.current.scrollIntoView({ block: 'start' });
  }, []);
  const summary = useMemo(() => summarize(rows), [rows]);
  const formatter = useMemo(() => new Intl.NumberFormat('en-GB', {
    style: 'currency', currency, minimumFractionDigits: 2, maximumFractionDigits: 2,
  }), [currency]);
  const matching = reportRows(rows, filter, query, order, minimumPercent);
  const offset = (page - 1) * PAGE_SIZE;
  const format = (value, signed) => formatMoney(value, formatter, signed);
  const stats = [
    ['Price increases', summary.increases],
    ['Price decreases', summary.decreases],
    ['Net weekly impact', summary.covered ? format(summary.net, true) : '—'],
  ];

  return <section className="report-panel" aria-labelledby="report-title">
    <div className="section-head report-head">
      <div><h2 id="report-title" ref={heading} tabIndex={-1}>Price change report</h2><p>{source}</p></div>
      <button className="btn btn-outline-primary" type="button" onClick={() => downloadReport(rows, currency)}>
        <Icon name="download" prefix={prefix} /> Download full report
      </button>
    </div>
    <dl className="metrics">
      {stats.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
    </dl>
    {summary.covered > 0 && <dl className="cost-breakdown" aria-label="Weekly cost breakdown">
      <div><dt>Weekly increases</dt><dd className="cost-increase">{format(summary.weeklyIncreases, true)}</dd></div>
      <div><dt>Weekly savings</dt><dd className="cost-saving">{format(summary.weeklySavings)}</dd></div>
    </dl>}
    {summary.changed > 0 && <div className="estimate-coverage">
      <div className="coverage-heading">
        <label htmlFor="estimate-coverage">Weekly estimate coverage</label>
        <span>{summary.covered} of {summary.changed} price changes</span>
      </div>
      <progress id="estimate-coverage" max={summary.changed} value={summary.covered} />
      {summary.covered < summary.changed && <button className="btn btn-sm btn-outline-primary" type="button"
        onClick={() => { setFilter('NeedsQuantity'); setQuery(''); setMinimumPercent(''); setPage(1); searchInput.current?.focus(); }}>
        Review missing quantities ({summary.changed - summary.covered})
      </button>}
    </div>}
    <p className="report-coverage">{summary.changed
      ? 'Totals use the full comparison. Weekly estimates cover ' + summary.covered + ' of ' + summary.changed + ' products with price changes. Added and removed products are listed separately.'
      : 'There were no price changes for matching SKUs.'}</p>
    {summary.covered > 0 && <section className="cost-projection" aria-label="Cost projection">
      <div className="projection-controls">
        <label htmlFor="projection-weeks">Estimate over</label>
        <select id="projection-weeks" className="form-select" value={projectionWeeks}
          onChange={event => setProjectionWeeks(event.target.value)}>
          <option value="4">4 weeks</option><option value="13">13 weeks</option><option value="52">52 weeks</option>
        </select>
      </div>
      <p className="projection-result" role="status">Estimated net change <strong>{format(summary.net * BigInt(projectionWeeks), true)}</strong></p>
      <p className="projection-note">Assumes the same prices and weekly quantities throughout. Uses the full comparison and the products covered by the weekly estimate. Added and removed products are excluded.</p>
    </section>}
    <div className="report-filters">
      <label>Show<select className="form-select" value={filter} onChange={event => { setFilter(event.target.value); setPage(1); }}>
        <option value="">All products</option><option value="Changed">Price changes only</option><option value="NeedsQuantity">Price changes missing quantities</option>{FILTERS.map(value => <option key={value}>{value}</option>)}
      </select></label>
      <label>Search<input className="form-control" type="search" ref={searchInput} value={query} onChange={event => { setQuery(event.target.value); setPage(1); }} placeholder="Product or SKU" /></label>
      <label>Sort by<select className="form-select" value={order} onChange={event => { setOrder(event.target.value); setPage(1); }}>
        <option value="impact">Largest weekly changes</option>
        <option value="increases">Biggest weekly increases</option>
        <option value="savings">Biggest weekly savings</option>
        <option value="percent-increases">Biggest percentage increases</option>
        <option value="percent-decreases">Biggest percentage decreases</option>
        <option value="name">Product name (A–Z)</option>
      </select></label>
      <label>Minimum change (%)<input className="form-control" type="number" min="0" step="any" inputMode="decimal"
        value={minimumPercent} placeholder="Any" aria-describedby="threshold-help"
        onChange={event => { setMinimumPercent(event.target.value); setPage(1); }} /></label>
      <button type="button" className="btn btn-sm btn-outline-primary" disabled={!filter && !query && !minimumPercent}
        onClick={clearFilters}>Clear filters</button>
    </div>
    {filter === 'NeedsQuantity' && <p className="report-coverage">These price changes are excluded from weekly estimates. Add a weekly_quantity to either supplier CSV and compare again to include them. A quantity of zero is valid.</p>}
    <p id="threshold-help" className="report-coverage">Minimum change includes both increases and decreases. When above zero, it excludes products without a previous nonzero price.</p>
    <div className="report-export">
      <p>Export all products matching your filters, in the selected sort order.</p>
      <button className="btn btn-sm btn-outline-primary" type="button" disabled={!matching.length}
        onClick={() => downloadReport(matching, currency, true)}>
        <Icon name="download" prefix={prefix} /> Download filtered report ({matching.length})
      </button>
    </div>
    {matching.length > 0 && <p id="table-scroll-help" className="table-scroll-help">Scroll sideways to see all prices. Product names stay visible.</p>}
    {matching.length ? <div className="table-responsive" tabIndex={0} aria-label="Supplier price comparison results" aria-describedby="table-scroll-help">
      <table className="table align-middle">
        <thead><tr>{['Product', 'Previous', 'Current', 'Change', 'Weekly impact', 'Status'].map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
        <tbody>{matching.slice(offset, offset + PAGE_SIZE).map(row => <tr key={row.sku}>
          <th scope="row">{row.name}<small>{row.sku}</small></th>
          <td>{format(row.old)}</td><td>{format(row.current)}</td>
          <td data-direction={Math.sign(row.change ?? 0)}>{format(row.change, true)}{row.percentage !== null && row.change !== 0 ? ' (' + row.percentage.toFixed(1) + '%)' : ''}</td>
          <td data-direction={Math.sign(row.weeklyImpact ?? 0)}>{format(row.weeklyImpact, true)}</td><td><span className="status-badge" data-status={row.status}>{row.status}</span></td>
        </tr>)}</tbody>
      </table>
    </div> : <div className="report-empty">
      <p className="report-empty-title">No products match your filters</p>
      <p>Try another product name or SKU, choose a different status, or lower the minimum change.</p>
      <button type="button" className="btn btn-outline-primary" onClick={clearFilters}>Show all products</button>
      <p className="report-empty-note">Your full comparison is still available to download.</p>
    </div>}
    <div className="pagination-controls">
      <span role="status">{matching.length ? (offset + 1) + '–' + Math.min(offset + PAGE_SIZE, matching.length) + ' of ' + matching.length + ' products' : 'No products match these filters.'}</span>
      <button className="btn btn-sm btn-outline-primary" type="button" onClick={() => setPage(page - 1)} disabled={page === 1}>Previous</button>
      <button className="btn btn-sm btn-outline-primary" type="button" onClick={() => setPage(page + 1)} disabled={offset + PAGE_SIZE >= matching.length}>Next</button>
    </div>
  </section>;
}

export default function Comparison({ prefix }) {
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const errorMessage = useRef(null);
  useEffect(() => {
    if (error) {
      errorMessage.current?.focus({ preventScroll: true });
      errorMessage.current?.scrollIntoView({ block: 'nearest' });
    }
  }, [error]);

  async function run(load, currency, source) {
    setBusy(true);
    setError('');
    setResult(null);
    try {
      const [previous, current] = await load();
      setResult({ rows: comparePriceLists(previous, current), currency, source });
    } catch (failure) {
      setError(failure.message);
    } finally {
      setBusy(false);
    }
  }

  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const previous = data.get('previous');
    const current = data.get('current');
    void run(
      () => Promise.all([readList(previous, 'Previous'), readList(current, 'Current')]),
      data.get('currency'), (previous?.name || '') + ' compared with ' + (current?.name || ''),
    );
  }

  function trySample() {
    void run(() => Promise.all(['previous', 'current'].map(async period => {
      const response = await fetch(prefix + '/samples/pricewatch-' + period + '.csv');
      if (!response.ok) throw new Error('The sample files could not load. Try again or choose your own CSVs.');
      return parsePriceList(await response.text());
    })), 'GBP', 'Sample café price lists');
  }

  return <>
    <form onSubmit={submit} noValidate className="comparison-form" aria-busy={busy}>
      <div className="file-grid">
        {['Previous', 'Current'].map(label => <div className="file-field" key={label}>
          <label className="form-label" htmlFor={label.toLowerCase()}><Icon name="file-spreadsheet" prefix={prefix} /> {label} price list</label>
          <input id={label.toLowerCase()} name={label.toLowerCase()} type="file" className="form-control" accept=".csv,text/csv" aria-describedby="csv-limits" />
        </div>)}
      </div>
      <p className="form-text" id="csv-limits">UTF-8 CSV · Up to 5 MB and 20,000 products per file</p>
      <div className="form-actions">
        <div className="currency"><label className="form-label" htmlFor="currency">Currency</label>
          <select className="form-select" name="currency" id="currency" defaultValue="GBP">
            {['GBP', 'EUR', 'USD', 'CAD', 'AUD', 'PKR'].map(option => <option key={option}>{option}</option>)}
          </select></div>
        <div className="button-row">
          <button className="btn btn-outline-primary" type="button" onClick={trySample} disabled={busy}>Try sample data</button>
          <button className="btn btn-primary" type="submit" disabled={busy}>{busy ? 'Comparing…' : 'Compare files'}</button>
        </div>
      </div>
      {error && <p className="alert alert-danger mt-3 mb-0" role="alert" ref={errorMessage} tabIndex={-1}>{error}</p>}
    </form>
    {result && <Report result={result} prefix={prefix} />}
  </>;
}
