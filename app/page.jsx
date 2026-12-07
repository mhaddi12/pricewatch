import { asset, siteUrl } from '../lib/paths.mjs';
import { Icon } from './ui-icon.jsx';
import { pageMetadata } from '../lib/metadata.mjs';
import Comparison from './comparison.jsx';

export const metadata = pageMetadata(
  '/', { absolute: 'Compare Two Supplier CSV Price Lists Free | PriceWatch' },
  'Compare an old and a new supplier CSV by product code. Find price increases, new and removed items, and see the weekly cost impact for your café or restaurant.',
);

export default function Home() {
  const prefix = asset('');
  const appSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'PriceWatch',
    url: siteUrl('/'),
    '@id': siteUrl('/#application'),
    alternateName: 'PriceWatch by HaddiDev',
    publisher: { '@type': 'Organization', name: 'HaddiDev', url: 'https://haddidev.xyz/' },
    isAccessibleForFree: true,
    featureList: ['Compare supplier CSV files by SKU', 'Identify price increases and decreases', 'Estimate weekly cost changes', 'Download a CSV comparison report'],
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    description: 'Compare supplier CSV price lists by SKU and estimate weekly costs.',
    offers: { '@type': 'Offer', price: 0, priceCurrency: 'GBP' },
  };
  return <main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema).replace(/</g, '\\u003c') }} />
    <section className="hero">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="audience">For cafés and restaurants</p>
          <h1>Compare two supplier price lists for free.</h1>
          <p className="hero-description">Upload last month’s supplier CSV and the latest one. PriceWatch matches products by code, shows price increases and decreases, and estimates what changed in your weekly order cost.</p>
          <a className="btn btn-light" href="#compare">Compare price lists for free</a>
          <p className="privacy"><Icon name="shield-check" prefix={prefix} /> <a href={asset('/privacy/')}>Your files stay in your browser.</a></p>
        </div>
        <figure className="hero-photo">
          <img src={asset('/assets/cafe.webp')} width="900" height="760" alt="A barista working behind a café counter" fetchPriority="high" />
          <figcaption className="sample-note">
            <span>Example weekly impact</span><strong>+£13.80</strong>
            <span>Across four price changes</span>
          </figcaption>
        </figure>
      </div>
    </section>
    <section className="shell workspace" id="compare" aria-labelledby="comparison-title">
      <div className="section-head">
        <div><h2 id="comparison-title">Compare supplier price lists by CSV</h2><p>Use the same supplier, currency, and pack sizes in both files.</p></div>
        <a href={asset('/supplier-price-list-guide/')}>Get the supplier price list CSV template</a>
      </div>
      <Comparison prefix={prefix} />
    </section>
    <section className="shell guide" aria-labelledby="about-pricewatch">
      <h2 id="about-pricewatch">What is PriceWatch?</h2>
      <p>PriceWatch by HaddiDev is a free supplier CSV price list comparison tool for cafés and restaurants. It compares an older and a newer list from the same supplier by product code (SKU), highlights price changes and added or removed items, and estimates weekly cost changes using your quantities. Files are processed in your browser without an account.</p>
      <p><a href={asset('/about/')}>About PriceWatch and how comparisons work</a></p>
      <h2>Questions about supplier price list comparisons</h2>
      <h3>Can I compare Excel or PDF price lists?</h3>
      <p>PriceWatch accepts UTF-8 CSV files. Export an Excel or Google Sheets price list as CSV first. PDF files and Excel workbooks cannot be compared directly.</p>
      <h3>How do I calculate the weekly cost of a price increase?</h3>
      <p>Multiply the new pack price minus the old pack price by the number of packs bought each week. For example, (£2.35 − £2.10) × 40 packs = £10 extra per week. Keep pack sizes, currency and tax treatment consistent.</p>
      <h3>Does PriceWatch track online shop prices automatically?</h3>
      <p>No. You provide two supplier CSV snapshots and run the comparison. PriceWatch does not scrape stores, monitor prices in the background or send price-drop alerts.</p>
      <h3>Are my supplier files uploaded?</h3>
      <p>The comparison and report are generated locally in your browser. See the <a href={asset('/privacy/')}>privacy policy</a> for website delivery and support information.</p>
    </section>
    <section className="sample-section">
      <div className="shell sample-inner">
        <div><h2>Download the sample files</h2><p>See how price increases, decreases, and new or discontinued items appear in the report.</p><ul className="list-disc space-y-2 pl-5">
          <li><a href={asset('/cafe-supplier-price-tracking/')}>Calculate the weekly cost of café supplier price increases</a></li>
          <li><a href={asset('/compare-food-supplier-quotes/')}>Compare food supplier quotes with delivery costs</a></li>
        </ul></div>
        <div className="button-row">
          <a className="btn btn-outline-primary" href={asset('/samples/pricewatch-previous.csv')} download><Icon name="download" prefix={prefix} /> Previous CSV</a>
          <a className="btn btn-outline-primary" href={asset('/samples/pricewatch-current.csv')} download><Icon name="download" prefix={prefix} /> Current CSV</a>
        </div>
      </div>
    </section>
  </main>;
}
