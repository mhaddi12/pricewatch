import { asset, siteUrl } from '../lib/paths.mjs';
import { Icon } from './ui-icon.jsx';
import { pageMetadata } from '../lib/metadata.mjs';
import Comparison from './comparison.jsx';

export const metadata = pageMetadata(
  '/', { absolute: 'Free Supplier Price List Comparison Tool | PriceWatch' },
  'Compare two supplier price lists by SKU using CSV files. Find price increases, new and removed items, and the weekly cost impact for your café or restaurant.',
);

export default function Home() {
  const prefix = asset('');
  const appSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'PriceWatch',
    url: siteUrl('/'),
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
          <h1>Compare supplier price lists for free.</h1>
          <p className="hero-description">Compare old and new CSV price lists by product code. See which prices changed and what those changes could cost your café or restaurant each week.</p>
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
        <a href={asset('/supplier-price-list-guide/')}>View CSV format</a>
      </div>
      <Comparison prefix={prefix} />
    </section>
    <section className="sample-section">
      <div className="shell sample-inner">
        <div><h2>Download the sample files</h2><p>See how price increases, decreases, and new or discontinued items appear in the report.</p><ul className="list-disc space-y-2 pl-5">
          <li><a href={asset('/cafe-supplier-price-tracking/')}>Track café supplier price increases</a></li>
          <li><a href={asset('/compare-food-supplier-quotes/')}>Compare food supplier quotes</a></li>
        </ul></div>
        <div className="button-row">
          <a className="btn btn-outline-primary" href={asset('/samples/pricewatch-previous.csv')} download><Icon name="download" prefix={prefix} /> Previous CSV</a>
          <a className="btn btn-outline-primary" href={asset('/samples/pricewatch-current.csv')} download><Icon name="download" prefix={prefix} /> Current CSV</a>
        </div>
      </div>
    </section>
  </main>;
}
