import { pageMetadata } from '../../lib/metadata.mjs';
import { asset } from '../../lib/paths.mjs';

export const metadata = pageMetadata('/privacy/', 'Privacy policy', 'How PriceWatch handles supplier CSV files, website traffic and messages you send us.');

export default function Privacy() {
  return <main className="shell guide">
    <h1>Privacy policy</h1>
    <p className="guide-intro">Haddidev operates PriceWatch. You can run a comparison and download the report without creating an account.</p>
    <h2>Supplier files and reports</h2>
    <p>PriceWatch reads both files and generates the comparison in your browser. Your CSVs and report stay on your device. When you download a report, your browser saves a CSV copy.</p>
    <h2>Website delivery</h2>
    <p>Cloudflare serves PriceWatch and may process connection data such as your IP address to deliver and protect the site. See <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare’s Privacy Policy</a> for details.</p>
    <h2>Support and sponsorship enquiries</h2>
    <p>If you email Haddidev, we use the contact details and information you share to respond and handle your enquiry. If you follow a link to a sponsor’s site, that site handles your visit under its own privacy policy. Sponsors have no access to your PriceWatch files or reports.</p>
    <h2>Privacy questions</h2>
    <p>Use the <a href="https://haddidev.xyz/#contact">Haddidev contact page</a> for privacy questions or requests about your information.</p>
    <p>See the <a href={asset('/terms/')}>Terms of service</a> for the conditions of using PriceWatch.</p>
  </main>;
}
