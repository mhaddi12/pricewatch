import { pageMetadata } from '../../lib/metadata.mjs';
import { asset } from '../../lib/paths.mjs';

export const metadata = pageMetadata(
  '/pricing/',
  'Pricing',
  'Use PriceWatch to compare two supplier price lists for free. See what is planned for PriceWatch Pro at £12 a month.',
);

export default function PricingPage() {
  return <main className="shell guide">
    <h1>PriceWatch pricing</h1>
    <p className="guide-intro">Compare a supplier update for free. PriceWatch Pro is planned for cafés that want to keep a record of changes over time.</p>
    <div className="grid gap-4 sm:grid-cols-2">
      <section className="rounded-lg border border-line p-5" aria-labelledby="free-plan">
        <h2 className="!mt-0" id="free-plan">Free</h2>
        <p className="text-lg font-bold">£0</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-copy">
          <li>Compare two CSV price lists by product code</li>
          <li>Spot price changes, additions and removals</li>
          <li>Estimate the impact on weekly purchasing costs</li>
          <li>Download the comparison as a CSV</li>
        </ul>
        <a className="btn btn-primary mt-5" href={asset('/#compare')}>Open the free comparison</a>
      </section>
      <section className="rounded-lg border border-line bg-paper p-5" aria-labelledby="pro-plan">
        <h2 className="!mt-0" id="pro-plan">PriceWatch Pro</h2>
        <p className="text-lg font-bold">£12 per month</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-copy">
          <li>Save your suppliers and past comparisons</li>
          <li>Review how individual prices change over time</li>
        </ul>
        <p className="mt-5 text-sm font-semibold text-copy">Pro is in development. Subscriptions are currently closed.</p>
      </section>
    </div>
  </main>;
}
