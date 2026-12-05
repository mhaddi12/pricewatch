import { pageMetadata } from '../../lib/metadata.mjs';
import { asset } from '../../lib/paths.mjs';

export const metadata = pageMetadata(
  '/sponsor/',
  'Sponsor PriceWatch',
  'Enquire about sponsoring a free supplier price comparison tool for cafés and restaurants.',
);

export default function SponsorPage() {
  return <main className="shell guide">
    <h1>Sponsor PriceWatch</h1>
    <p className="guide-intro">Reach café and restaurant buyers using PriceWatch to compare supplier price lists.</p>
    <h2>Who can sponsor?</h2>
    <p>We welcome enquiries from food and drink wholesalers, catering equipment suppliers and software providers serving hospitality businesses.</p>
    <h2>How sponsorship works</h2>
    <p>A sponsorship can include a clearly labelled paid placement on PriceWatch with a link to your business. The <a href={asset('/pricing/')}>comparison and report download stay free</a>. Sponsorship has no effect on the results, and sponsors have no access to users’ supplier files or reports.</p>
    <h2>Enquire about sponsorship</h2>
    <p>Include your business name, website and the product or service you’d like to promote. We’ll discuss placement and rates by email.</p>
    <p>See the <a href={asset('/privacy/')}>Privacy policy</a> for how we handle enquiries.</p>
    <a className="btn btn-primary mt-5" href="https://haddidev.xyz/#contact">Contact Haddidev</a>
  </main>;
}
