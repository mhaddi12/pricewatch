import { pageMetadata } from '../../lib/metadata.mjs';

export const metadata = pageMetadata('/privacy/', 'Privacy policy', 'How PriceWatch handles supplier CSV files, website traffic, support messages and future checkout data.');

export default function Privacy() {
  return <main className="shell guide">
    <h1>Privacy policy</h1>
    <p className="guide-intro">PriceWatch by Haddidev processes the supplier files you select in your browser.</p>
    <h2>Supplier files and reports</h2>
    <p>PriceWatch reads the two files on your device to generate the comparison. The app does not send your CSVs or the comparison report to our servers. If you export a report, your browser saves it to the location you choose.</p>
    <h2>Site delivery and support</h2>
    <p>Cloudflare serves the website and may process technical connection data, such as your IP address, to deliver and protect it. See <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare’s Privacy Policy</a>. If you contact us, we use the details you share to respond and handle your request.</p>
    <h2>Subscription payments</h2>
    <p>PriceWatch does not currently take payments. When Paddle checkout becomes available, Paddle will process the billing and payment information you give it. PriceWatch may receive the subscription details it needs to manage paid access.</p>
    <h2>Privacy questions</h2>
    <p>Use the <a href="https://haddidev.xyz/#contact">Haddidev contact page</a> for privacy questions or requests about your information.</p>
  </main>;
}
