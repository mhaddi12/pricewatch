process.env.PRICEWATCH_PAGES = '1';
import { writeFile } from 'node:fs/promises';

await writeFile(new URL('../out/.nojekyll', import.meta.url), '');

if (process.env.PRICEWATCH_PAGES_ORIGIN) {
  const origin = new URL(process.env.PRICEWATCH_PAGES_ORIGIN);
  if (origin.protocol !== 'https:' || origin.port || origin.pathname !== '/' || origin.search || origin.hash || origin.username || origin.password) {
    throw new Error('PRICEWATCH_PAGES_ORIGIN must be a bare HTTPS origin.');
  }
  await writeFile(new URL('../out/CNAME', import.meta.url), origin.hostname + '\n');
}

// Validate the exported files that will actually be served.
const { readFile, readdir } = await import('node:fs/promises');
const { default: assert } = await import('node:assert/strict');
const { siteUrl } = await import('../lib/paths.mjs');
const read = path => readFile(new URL('../out/' + path, import.meta.url), 'utf8');
const routes = (await readdir(new URL('../app/', import.meta.url), { recursive: true }))
  .filter(file => /(^|\/)page\.jsx$/.test(file)).map(file => '/' + file.slice(0, -8));
const expected = routes.map(siteUrl).sort();
const xml = await read('sitemap.xml');
assert.deepEqual(Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g), m => m[1]).sort(), expected);
assert.deepEqual((await read('sitemap.txt')).trim().split('\n').sort(), expected);
const robots = await read('robots.txt');
for (const file of ['sitemap.xml', 'sitemap.txt']) assert(robots.includes('Sitemap: ' + siteUrl('/' + file)));
const titles = new Set();
for (const route of routes) {
  const html = await read(route.slice(1) + 'index.html');
  assert(html.includes('rel="canonical" href="' + siteUrl(route) + '"'), route);
  assert(!/<meta[^>]*noindex/i.test(html), route);
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, route);
  const title = html.match(/<title>(.+?)<\/title>/)?.[1];
  assert(title && !titles.has(title), route);
  titles.add(title);
  assert(/<meta name="description" content="[^"]+"/.test(html), route);
}
console.log('Verified both sitemaps, robots and metadata for', routes.length, 'pages');
