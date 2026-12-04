import { writeFile } from 'node:fs/promises';

await writeFile(new URL('../out/.nojekyll', import.meta.url), '');

if (process.env.PRICEWATCH_PAGES_ORIGIN) {
  const origin = new URL(process.env.PRICEWATCH_PAGES_ORIGIN);
  if (origin.protocol !== 'https:' || origin.port || origin.pathname !== '/' || origin.search || origin.hash || origin.username || origin.password) {
    throw new Error('PRICEWATCH_PAGES_ORIGIN must be a bare HTTPS origin.');
  }
  await writeFile(new URL('../out/CNAME', import.meta.url), origin.hostname + '\n');
}
