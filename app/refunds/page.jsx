import { pageMetadata } from '../../lib/metadata.mjs';
import { asset } from '../../lib/paths.mjs';

export const metadata = pageMetadata('/refunds/', 'Refund policy', 'How to request a refund for the first PriceWatch Pro payment and how to cancel renewals.');

export default function Refunds() {
  return <main className="shell guide">
    <h1>Refund policy</h1>
    <p className="guide-intro">The PriceWatch comparison tool is free. This refund policy applies to PriceWatch Pro once paid subscriptions open.</p>
    <h2>First payment</h2>
    <p>You can request a full refund of your first PriceWatch Pro subscription payment within 14 days of that payment. For purchases through Paddle, submit the request to <a href="https://paddle.net/">Paddle Buyer Support</a> using the purchase email or the order details from your receipt. Paddle will process the refund.</p>
    <h2>Renewals and cancellation</h2>
    <p>You can stop future renewals using the subscription management link in your receipt. The first-payment offer applies once. Other refund requests follow <a href="https://www.paddle.com/legal/refund-policy">Paddle’s Refund Policy</a> and any rights you have under applicable law.</p>
    <p className="mt-5">See <a href={asset('/pricing/')}>PriceWatch pricing</a> for current subscription availability.</p>
  </main>;
}
