import { pageMetadata } from '../../lib/metadata.mjs';
import { asset } from '../../lib/paths.mjs';

export const metadata = pageMetadata(
  '/compare-food-supplier-quotes/',
  'Compare Food Supplier Quotes Including Delivery Costs',
  'Compare two restaurant food supplier quotes by price per unit, case size, delivery cost and minimum order. See how to calculate the cheaper weekly order.',
);

export default function SupplierQuoteGuide() {
  return <main className="shell guide">
    <h1>How to compare food supplier quotes with delivery costs</h1>
    <p className="guide-intro">Compare what you would pay for the same weekly order, including delivery. A cheaper case price can cost more once you account for case size and fees.</p>

    <h2>Build the same basket for both quotes</h2>
    <ol className="list-decimal space-y-2 pl-5 text-copy">
      <li>Choose the exact products and quantities you buy in a typical week. Confirm that substitutes meet your specification.</li>
      <li>Divide each quoted pack price by the number of units in that pack. Compare both quotes on the same tax basis and in the same currency.</li>
      <li>Use the number of whole packs you would actually order. Add delivery charges and check whether the order meets each supplier’s minimum.</li>
      <li>Check how long the quote stays valid and whether discounts apply to every delivery or only your first order.</li>
    </ol>
    <p><strong>Delivered order cost = total price of the cases you’ll buy + delivery.</strong> If a supplier has a minimum order, include any extra products you would have to buy to meet it.</p>

    <h2>Example with two oat milk quotes</h2>
    <p>A café needs 60 one-litre cartons each week. Supplier A quotes £18 for 12 cartons and charges £12 to deliver. Supplier B quotes £16 for 10 cartons and charges £4 to deliver.</p>
    <div className="table-responsive" tabIndex={0} aria-label="Oat milk quote comparison">
      <table className="table">
        <thead><tr><th scope="col">Cost or quantity</th><th scope="col">Supplier A</th><th scope="col">Supplier B</th></tr></thead>
        <tbody>
          <tr><th scope="row">Price per carton</th><td>£1.50</td><td>£1.60</td></tr>
          <tr><th scope="row">Cases for 60 cartons</th><td>5</td><td>6</td></tr>
          <tr><th scope="row">Cartons before delivery</th><td>£90.00</td><td>£96.00</td></tr>
          <tr><th scope="row">Delivery</th><td>£12.00</td><td>£4.00</td></tr>
        </tbody>
        <tfoot><tr><th scope="row">Weekly total</th><td><strong>£102.00</strong></td><td><strong>£100.00</strong></td></tr></tfoot>
      </table>
    </div>
    <p>Supplier B costs £2 less for this order, assuming both quotes use the same tax basis and both suppliers accept the order. Check the result again using your usual full basket, since larger orders may qualify for different delivery charges.</p>

    <h2>Track price changes after you choose a supplier</h2>
    <p>Keep a copy of the agreed price list so you have a baseline when the supplier updates it. PriceWatch compares two CSV exports from the same supplier by SKU. It calculates the weekly effect of pack-price changes from the quantities you provide. Check pack changes, delivery fees and minimums separately.</p>
    <div className="button-row mt-4">
      <a className="btn btn-primary" href={asset('/#compare')}>Compare supplier price lists</a>
      <a className="btn btn-outline-primary" href={asset('/cafe-supplier-price-tracking/')}>See the weekly price change example</a>
    </div>
  </main>;
}
