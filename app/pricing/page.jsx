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
    <p className="guide-intro">Open the comparison in your browser and use every feature for £0.</p>
    <ul className="list-disc space-y-2 pl-5 text-copy">
      <li>Compare two CSV price lists by product code</li>
      <li>Spot price changes, additions and removals</li>
      <li>Estimate the impact on weekly purchasing costs</li>
      <li>Download the comparison as a CSV</li>
    </ul>
    <a className="btn btn-primary mt-5" href={asset('/#compare')}>Open the free comparison</a>
  </main>;
}
