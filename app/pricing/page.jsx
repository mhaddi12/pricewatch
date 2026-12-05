import { pageMetadata } from '../../lib/metadata.mjs';
import { asset } from '../../lib/paths.mjs';

export const metadata = pageMetadata(
  '/pricing/',
  'Free access',
  'Compare supplier CSV price lists, estimate weekly cost changes and download your report for free.',
);

export default function PricingPage() {
  return <main className="shell guide">
    <h1>PriceWatch is free</h1>
    <p className="guide-intro">Use every comparison feature and download your report for £0, without creating an account.</p>
    <ul className="list-disc space-y-2 pl-5 text-copy">
      <li>Compare two CSV price lists by product code</li>
      <li>Spot price changes, additions and removals</li>
      <li>Estimate the impact on weekly purchasing costs</li>
      <li>Download the comparison as a CSV</li>
    </ul>
    <div className="button-row mt-5">
      <a className="btn btn-primary" href={asset('/#compare')}>Open the free comparison</a>
      <a className="btn btn-outline-primary" href={asset('/supplier-price-list-guide/')}>Read the CSV guide</a>
    </div>
    <p className="mt-5">The tool processes your files in your browser. See the <a href={asset('/privacy/')}>Privacy policy</a> for details.</p>
    <p><a href={asset('/sponsor/')}>Explore sponsorship</a> if your business serves cafés and restaurants.</p>
  </main>;
}
