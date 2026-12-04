import { asset } from '../lib/paths.mjs';
import { Icon } from './ui-icon.jsx';
import { pageMetadata } from '../lib/metadata.mjs';
import Comparison from './comparison.jsx';

export const metadata = pageMetadata(
  '/', 'Supplier Price List Comparison Tool for Cafés',
  'Compare supplier CSV price lists by SKU. See increases, decreases, and the weekly cost change for your café or restaurant.',
);

export default function Home() {
  const prefix = asset('');
  return <main>
    <section className="hero">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="audience">For cafés and restaurants</p>
          <h1>See what changed on your supplier price list.</h1>
          <p className="hero-description">Compare two CSVs and see which price moves will affect your weekly spend.</p>
          <a className="btn btn-light" href="#compare">Compare price lists</a>
          <p className="privacy"><Icon name="shield-check" prefix={prefix} /> Your files stay in your browser.</p>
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
        <div><h2 id="comparison-title">Compare two price lists</h2><p>Use the same supplier, currency, and pack sizes in both files.</p></div>
        <a href={asset('/supplier-price-list-guide/')}>View CSV format</a>
      </div>
      <Comparison prefix={prefix} />
    </section>
    <section className="sample-section">
      <div className="shell sample-inner">
        <div><h2>Download the sample files</h2><p>See how price increases, decreases, and new or discontinued items appear in the report.</p></div>
        <div className="button-row">
          <a className="btn btn-outline-primary" href={asset('/samples/pricewatch-previous.csv')} download><Icon name="download" prefix={prefix} /> Previous CSV</a>
          <a className="btn btn-outline-primary" href={asset('/samples/pricewatch-current.csv')} download><Icon name="download" prefix={prefix} /> Current CSV</a>
        </div>
      </div>
    </section>
  </main>;
}
