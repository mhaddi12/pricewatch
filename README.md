# PriceWatch

A self-serve supplier CSV price comparison tool for cafés and restaurants. The app parses customer files in the browser. It neither uploads those files nor stores them on the server.

## Run locally

With Node.js 22 or newer, run `npm start` and open `http://localhost:3000`. No dependencies are required. Select **Try sample data** or use the two CSVs in `public/samples/`.

## Deploy

Deploy the repository root to a Node.js host with the start command `npm start`. The listener uses the host's `PORT` variable. The health check endpoint is `/healthz`.

Set `PUBLIC_ORIGIN` to the final HTTPS origin to enable canonical URLs, social preview images and the XML sitemap. On Railway, the app can also discover the assigned public domain automatically. After connecting a custom domain, use it as `PUBLIC_ORIGIN`. The sitemap is available at `/sitemap.xml` once the public origin is known.

## CSV format

Required columns are `sku`, `name`, and `price`. The optional `weekly_quantity` column takes whole numbers. Use the same currency and pack sizes for both files. The weekly estimate uses the current quantity when supplied, with the previous quantity as the fallback.

The MVP offers unauthenticated comparisons and CSV exports. User accounts, billing, and cloud price history are outside this release.

## Visual credits

- Café photography by [Palina Kharlanovich on Unsplash](https://unsplash.com/photos/barista-preparing-coffee-behind-a-counter-in-a-cafe-eN9vH3SSrIA), used under the [Unsplash License](https://unsplash.com/license). The image is cropped and appears in the social preview.
- Interface and favicon icons by [Lucide](https://lucide.dev/). See [the bundled license](public/assets/lucide-LICENSE.txt).
- [Newsreader](https://fonts.google.com/specimen/Newsreader) from Google Fonts. See [the bundled SIL Open Font License](public/assets/newsreader-OFL.txt).
