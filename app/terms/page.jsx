import { pageMetadata } from '../../lib/metadata.mjs';
import { asset } from '../../lib/paths.mjs';

export const metadata = pageMetadata('/terms/', 'Terms of service', 'Terms for using the free PriceWatch comparison tool and future PriceWatch Pro subscriptions.');

export default function Terms() {
  return <main className="shell guide">
    <h1>Terms of service</h1>
    <p className="guide-intro">These terms cover PriceWatch, a supplier price comparison tool operated under the PriceWatch brand by Haddidev.</p>
    <h2>Using PriceWatch</h2>
    <p>PriceWatch compares two CSV price lists by product code and estimates weekly cost changes using the quantities you enter. Use files you have permission to process. Review the results against your supplier’s prices, units and pack sizes before making purchasing decisions.</p>
    <h2>Subscriptions</h2>
    <p>The comparison tool is free. PriceWatch Pro is in development. When subscriptions open, the checkout will show the amount, billing interval and applicable taxes before purchase. Paddle will act as merchant of record and process payments under its <a href="https://www.paddle.com/legal/buyer-terms">Buyer Terms</a>.</p>
    <p>For Paddle purchases, use the billing portal linked in your receipt to manage or cancel your subscription. See our <a href={asset('/refunds/')}>Refund policy</a> for first-payment refunds.</p>
    <h2>Contact</h2>
    <p>For product support, use the <a href="https://haddidev.xyz/#contact">Haddidev contact page</a>. For Paddle billing questions, contact <a href="https://paddle.net/">Paddle Buyer Support</a>.</p>
  </main>;
}
