import { pageMetadata } from '../../lib/metadata.mjs';

export const metadata = pageMetadata('/terms/', 'Terms of service', 'Terms for using the free PriceWatch comparison tool.');

export default function Terms() {
  return <main className="shell guide">
    <h1>Terms of service</h1>
    <p className="guide-intro">These terms cover PriceWatch, a supplier price comparison tool operated under the PriceWatch brand by Haddidev.</p>
    <h2>Using PriceWatch</h2>
    <p>PriceWatch compares two CSV price lists by product code and estimates weekly cost changes using the quantities you enter. Use files you have permission to process. Review the results against your supplier’s prices, units and pack sizes before making purchasing decisions.</p>
    <h2>Free access</h2>
    <p>All PriceWatch comparison features are free. PriceWatch may offer clearly labelled sponsorship placements to businesses. Sponsorship has no effect on the comparison results.</p>
    <h2>Contact</h2>
    <p>For product support or sponsorship enquiries, use the <a href="https://haddidev.xyz/#contact">Haddidev contact page</a>.</p>
  </main>;
}
