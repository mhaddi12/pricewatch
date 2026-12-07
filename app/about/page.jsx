import { asset } from '../../lib/paths.mjs';
import { pageMetadata } from '../../lib/metadata.mjs';

export const metadata = pageMetadata('/about/', 'About PriceWatch by HaddiDev', 'Learn what PriceWatch compares, how weekly supplier cost changes are calculated, file limits and who operates the free CSV comparison tool.');

export default function About() {
  return <main className="shell guide">
    <p className="audience">PriceWatch by HaddiDev</p>
    <h1>About PriceWatch</h1>
    <p className="guide-intro">PriceWatch is a free browser tool operated by HaddiDev for cafés and restaurants comparing old and new supplier CSV price lists. It helps identify price increases, decreases, added products and removed products before reviewing the next order.</p>
    <h2>What can PriceWatch compare?</h2>
    <p>Use two UTF-8 CSV files from the same supplier, with consistent currency, pack sizes and tax treatment. Required columns are sku, name and price; weekly_quantity is optional. Each file can be up to 5 MB and contain up to 20,000 products.</p>
    <h2>How are products matched?</h2>
    <p>PriceWatch matches product codes without distinguishing upper and lower case. Keep leading zeros consistent: 00123 and 123 are different codes. Duplicate product codes are rejected. A removed item means it is absent from the newer file; that alone does not establish that the supplier discontinued it.</p>
    <h2>How is weekly cost impact calculated?</h2>
    <p>For a matched product, weekly impact is (new pack price − old pack price) × weekly quantity. The newer quantity takes priority; the older quantity is used when the newer one is missing. Products without a quantity do not have a weekly impact estimate. Added and removed products are reported separately.</p>
    <p>Example: oat milk rising from £2.10 to £2.35 for 40 packs per week adds £10 to the estimated weekly cost. This is an illustrative calculation, not a measured customer saving.</p>
    <h2>Access and privacy</h2>
    <p>No account or payment is required. Files and generated reports are processed in your browser. Download the comparison as CSV. Read the <a href={asset('/privacy/')}>privacy policy</a> and <a href={asset('/terms/')}>terms</a>.</p>
    <h2>What are the limits?</h2>
    <p>PriceWatch does not read PDFs or Excel workbooks directly, convert currencies, verify supplier prices, automatically fetch prices or send alerts. Convert spreadsheets to CSV first and review pack sizes and source data before making purchasing decisions.</p>
    <h2>Who operates PriceWatch?</h2>
    <p>HaddiDev operates PriceWatch. For support or corrections, use the <a href="https://haddidev.xyz/#contact">HaddiDev contact page</a>. The source code is available on <a href="https://github.com/mhaddi12/pricewatch">GitHub</a>.</p>
    <p><a href={asset('/supplier-price-list-guide/')}>Read the CSV preparation guide</a> or <a href={asset('/#compare')}>compare your files</a>.</p>
  </main>;
}
