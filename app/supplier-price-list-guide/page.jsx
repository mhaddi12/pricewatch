import { asset } from '../../lib/paths.mjs';
import { pageMetadata } from '../../lib/metadata.mjs';

export const metadata = pageMetadata(
  '/supplier-price-list-guide/', 'How to Compare Supplier Price Lists in CSV',
  'Prepare supplier price lists for comparison by SKU. Download a sample and estimate the weekly cost of price increases.',
);

export default function Guide() {
  return <main className="shell guide">
    <p className="audience">CSV guide</p>
    <h1>How to compare supplier price lists</h1>
    <p className="guide-intro">Use an older and a newer list from the same supplier. Keep pack sizes, currency, and tax treatment consistent across the two files.</p>
    <h2>Prepare the files</h2>
    <p>Export comma-separated, UTF-8 CSVs from your spreadsheet. Keep one product per row and use its supplier code as the SKU.</p>
    <div className="table-responsive" tabIndex={0} aria-label="CSV columns">
      <table className="table align-middle">
        <thead><tr><th scope="col">Field</th><th scope="col">What to enter</th><th scope="col">Example</th></tr></thead>
        <tbody>
          <tr><th scope="row">sku</th><td>Supplier product code</td><td>OAT-1L</td></tr>
          <tr><th scope="row">name</th><td>Product name and pack size</td><td>Barista oat milk, 1 L</td></tr>
          <tr><th scope="row">price</th><td>Pack price with up to two decimal places</td><td>2.35</td></tr>
          <tr><th scope="row">weekly_quantity</th><td>Optional weekly number of packs</td><td>40</td></tr>
        </tbody>
      </table>
    </div>
    <p>Use a decimal point and leave out currency symbols and thousands separators. Each file can contain up to 20,000 products and be up to 5 MB.</p>
    <h2>Estimate the weekly impact</h2>
    <p>Multiply the price change by the number of packs you buy each week. If oat milk goes from £2.10 to £2.35 and you buy 40 packs, that’s an extra £10 per week.</p>
    <p>PriceWatch uses the quantity from the newer list when available. Added and removed products appear separately.</p>
    <p className="mt-3"><a href={asset('/cafe-supplier-price-tracking/')}>See a worked example of café supplier price increases</a></p>
    <div className="button-row mt-4">
      <a className="btn btn-primary" href={asset('/#compare')}>Compare your files</a>
      <a className="btn btn-outline-primary" href={asset('/samples/pricewatch-previous.csv')} download>Previous CSV</a>
      <a className="btn btn-outline-primary" href={asset('/samples/pricewatch-current.csv')} download>Current CSV</a>
    </div>
  </main>;
}
