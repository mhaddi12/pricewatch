import { asset } from '../../lib/paths.mjs';
import { pageMetadata } from '../../lib/metadata.mjs';

export const metadata = pageMetadata(
  '/supplier-price-list-guide/', 'Supplier Price List Comparison CSV Template',
  'Download two sample supplier price lists and use them as CSV templates. Learn how to export from Excel or Google Sheets and match old and new prices by SKU.',
);

export default function Guide() {
  return <main className="shell guide">
    <p className="audience">CSV guide</p>
    <h1>Supplier price list comparison CSV template</h1>
    <p className="guide-intro">Download the two example files below or use their column headings for your own spreadsheet. Use an older and a newer list from the same supplier and keep pack sizes, currency and tax treatment consistent.</p>
    <h2>Export your supplier price list from Excel or Google Sheets</h2>
    <p>In Excel, save the sheet as CSV UTF-8. In Google Sheets, download the current sheet as a comma-separated values file. Keep one product per row and use the supplier’s product code as the SKU in both files.</p>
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
    <p>If a product code starts with a zero, format the SKU column as text before pasting the codes. A product listed as 00123 in one file and 123 in the other will appear as a removal and an addition.</p>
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
