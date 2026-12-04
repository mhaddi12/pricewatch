# PriceWatch

PriceWatch compares supplier CSV price lists for cafés and restaurants. It uses the Next.js App Router, Tailwind CSS and Node.js 26.0.0. Customer files are processed in the browser.

## Run locally

Use Node.js 26.0.0, then run `npm ci` and `npm run dev`. Open `http://localhost:3000`. The comparison includes a built-in example and downloadable sample files.

## Build and publish

- Run `npm run build` and `npm start` for a Node.js host. Set `PUBLIC_ORIGIN` to the public HTTPS origin to enable canonical URLs, the sitemap and the social image.
- Run `npm run build:pages` to generate the static GitHub Pages app in `out/`, configured for `https://mhaddi12.github.io/pricewatch/`. Publish the contents of `out/` to the root of the `gh-pages` branch.

For a configured GitHub Pages custom domain, set `PRICEWATCH_PAGES_ORIGIN=https://your-subdomain.example` when running `npm run build:pages`. This produces root-relative assets, canonical URLs, a sitemap, and the Pages `CNAME` file for that domain. Coordinate publishing the root-path build with the custom-domain cutover. Build without this variable to publish to the GitHub project URL.

## CSV format

Required columns are `sku`, `name` and `price`. Use the optional `weekly_quantity` column to estimate weekly cost impact. Keep the currency and pack sizes consistent across both files.

## Visual credits

- Café photography by [Palina Kharlanovich on Unsplash](https://unsplash.com/photos/barista-preparing-coffee-behind-a-counter-in-a-cafe-eN9vH3SSrIA), used under the [Unsplash License](https://unsplash.com/license).
- Interface icons by [Lucide](https://lucide.dev/). The PriceWatch mark adapts Lucide’s [Tag icon](https://lucide.dev/icons/tag) and adds a price trend. See [the bundled license](public/assets/lucide-LICENSE.txt).
- [Newsreader](https://fonts.google.com/specimen/Newsreader) from Google Fonts. See [the bundled SIL Open Font License](public/assets/newsreader-OFL.txt).
