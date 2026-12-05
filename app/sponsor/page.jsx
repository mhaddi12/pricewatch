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
    <p className="guide-intro">Introduce your business to café and restaurant operators while they review supplier costs.</p>
    <h2>Who can sponsor?</h2>
    <p>We welcome enquiries from food and drink wholesalers, catering equipment suppliers and software providers serving hospitality businesses.</p>
    <h2>How sponsorship works</h2>
    <p>A sponsorship can include a clearly labelled paid placement on PriceWatch with a link to your business. The <a href={asset('/pricing/')}>comparison and report download stay free</a>. Sponsorship has no effect on the results, and sponsors have no access to users’ supplier files or reports.</p>
    <h2>What you can discuss with us</h2>
    <ul className="list-disc space-y-2 pl-5 text-copy">
      <li><strong>Site sponsorship.</strong> Ask about a labelled placement on PriceWatch for a relevant hospitality product or service.</li>
      <li><strong>Guide sponsorship.</strong> Ask about a labelled placement alongside a practical guide, such as our <a href={asset('/compare-food-supplier-quotes/')}>food supplier quote guide</a>.</li>
    </ul>
    <h2>Enquire about sponsorship</h2>
    <p>Send your business name, website, preferred placement and what you’d like to promote. If you have a campaign date or budget, include it so we can discuss availability and rates.</p>
    <p>See the <a href={asset('/privacy/')}>Privacy policy</a> for how we handle enquiries.</p>
    <a className="btn btn-primary mt-5" href="https://haddidev.xyz/#contact">Send a sponsorship enquiry</a>
  </main>;
}
