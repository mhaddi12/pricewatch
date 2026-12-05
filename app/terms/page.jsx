import { pageMetadata } from '../../lib/metadata.mjs';
import { asset } from '../../lib/paths.mjs';

export const metadata = pageMetadata('/terms/', 'Terms of service', 'Terms for using the free PriceWatch comparison tool.');

export default function Terms() {
  return <main className="shell guide">
    <h1>Terms of service</h1>
    <p className="guide-intro">PriceWatch is a free supplier price comparison tool for cafés and restaurants, operated by Haddidev.</p>
    <h2>Using PriceWatch</h2>
    <p>PriceWatch compares two CSV price lists by product code and estimates weekly cost changes using the quantities in your files. Use files you have permission to process. Review the results against your supplier’s prices, units and pack sizes before making purchasing decisions. The <a href={asset('/supplier-price-list-guide/')}>CSV guide</a> explains how to prepare your files.</p>
    <h2>Free access</h2>
    <p>The comparison and CSV report download are free to use without an account. <a href={asset('/sponsor/')}>Businesses can enquire about sponsorship</a>. Paid placements are clearly labelled and have no effect on comparison results.</p>
    <h2>Privacy</h2>
    <p>Your supplier files are processed in your browser. See the <a href={asset('/privacy/')}>Privacy policy</a> for how PriceWatch handles files, website requests and enquiries.</p>
    <h2>Contact</h2>
    <p>For product support or sponsorship enquiries, use the <a href="https://haddidev.xyz/#contact">Haddidev contact page</a>.</p>
  </main>;
}
