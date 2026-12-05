import { asset } from '../../lib/paths.mjs';
import { pageMetadata } from '../../lib/metadata.mjs';

export const metadata = pageMetadata(
  '/cafe-supplier-price-tracking/',
  'Calculate the Weekly Cost of Café Supplier Price Increases',
  'Work out how supplier price increases affect your café’s weekly order. Use a worked example for coffee beans and oat milk, then compare your own CSV price lists.',
);

export default function CafeGuide() {
  return <main className="shell guide">
    <p className="audience">Café buying guide</p>
    <h1>How to calculate the weekly cost of café supplier price increases</h1>
    <p className="guide-intro">A large percentage increase on a low-volume item may cost less than a small increase on an ingredient you order every week. Compare changes using the packs you actually buy.</p>

    <h2>Compare the same pack first</h2>
    <p>Keep one old and one current price list for the same supplier. Match product codes and check that both prices use the same currency, tax treatment, and pack size.</p>
    <p>If a £12 case changes from 12 cartons to 10 cartons, the list price still reads £12. The price per carton rises from £1.00 to £1.20. Review pack changes separately before comparing the lists in PriceWatch.</p>

    <h2>Calculate the weekly impact</h2>
    <p>Multiply each pack-price change by your usual weekly order quantity. Use the same quantity for the old and new prices so you can isolate the effect of price changes.</p>
    <p><strong>Weekly cost change = (new pack price − old pack price) × packs ordered per week.</strong></p>
    <div className="table-responsive" tabIndex={0} aria-label="Example weekly cost comparison">
      <table className="table">
        <thead><tr><th scope="col">Item</th><th scope="col">Old pack price</th><th scope="col">New pack price</th><th scope="col">Weekly packs</th><th scope="col">Weekly impact</th></tr></thead>
        <tbody>
          <tr><th scope="row">Barista oat milk</th><td>£2.10</td><td>£2.35</td><td>40</td><td>+£10.00</td></tr>
          <tr><th scope="row">House espresso beans</th><td>£18.00</td><td>£19.20</td><td>6</td><td>+£7.20</td></tr>
          <tr><th scope="row">Takeaway cups</th><td>£28.00</td><td>£26.00</td><td>2</td><td>−£4.00</td></tr>
          <tr><th scope="row">Breakfast tea</th><td>£7.80</td><td>£8.10</td><td>2</td><td>+£0.60</td></tr>
        </tbody>
        <tfoot><tr><th scope="row" colSpan={4}>Net weekly impact</th><td><strong>+£13.80</strong></td></tr></tfoot>
      </table>
    </div>
    <p>Start with the products that contribute most to the increase. In this example, check the oat milk and espresso bean prices before spending time on the smaller tea increase.</p>

    <h2>Review new and discontinued items</h2>
    <p>A product added to or removed from a price list has only one price. Review these separately and confirm the pack size and price of any replacement before treating it as a saving.</p>
    <p>Choosing between wholesalers? <a href={asset('/compare-food-supplier-quotes/')}>Compare supplier quotes using pack sizes, delivery fees and minimum orders.</a></p>
    <div className="button-row mt-4">
      <a className="btn btn-primary" href={asset('/#compare')}>Compare supplier CSVs</a>
      <a className="btn btn-outline-primary" href={asset('/supplier-price-list-guide/')}>Get the CSV template</a>
    </div>
  </main>;
}
