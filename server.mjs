import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';

const publicDirectory = new URL('./public/', import.meta.url);
const originValue = process.env.PUBLIC_ORIGIN || (process.env.RAILWAY_PUBLIC_DOMAIN && 'https://' + process.env.RAILWAY_PUBLIC_DOMAIN);
const publicOrigin = originValue ? new URL(originValue).origin : null;
if (publicOrigin && !publicOrigin.startsWith('https://')) {
  throw new Error('PUBLIC_ORIGIN must be an HTTPS origin.');
}
const pages = { '/': 'index.html', '/supplier-price-list-guide/': 'supplier-price-list-guide/index.html' };
const assets = {
  '/style.css': 'text/css;charset=utf-8',
  '/app.mjs': 'text/javascript;charset=utf-8',
  '/compare.mjs': 'text/javascript;charset=utf-8',
  '/social.jpg': 'image/jpeg',
  '/assets/cafe.webp': 'image/webp',
  '/assets/icons.svg': 'image/svg+xml',
  '/assets/favicon.svg': 'image/svg+xml',
  '/assets/newsreader.woff2': 'font/woff2',
  '/samples/pricewatch-previous.csv': 'text/csv;charset=utf-8',
  '/samples/pricewatch-current.csv': 'text/csv;charset=utf-8',
};
const responses = new Map();
const add = (path, body, type) => responses.set(path, { body: Buffer.from(body), type });
for (const [path, filename] of Object.entries(pages)) {
  const location = publicOrigin ? publicOrigin + path : null;
  const metadata = location
    ? [
      '<link rel="canonical" href="' + location + '">',
      '<meta property="og:url" content="' + location + '">',
      '<meta property="og:image" content="' + publicOrigin + '/social.jpg">',
      '<meta property="og:image:alt" content="PriceWatch supplier price comparison beside a café photograph">',
      '<meta name="twitter:card" content="summary_large_image">',
    ].join('\n')
    : '';
  const html = readFileSync(new URL(filename, publicDirectory), 'utf8');
  add(path, html.replace('<!-- canonical-metadata -->', metadata), 'text/html;charset=utf-8');
}
for (const [path, type] of Object.entries(assets)) {
  add(path, readFileSync(new URL('.' + path, publicDirectory)), type);
}
add('/healthz', 'ok\n', 'text/plain;charset=utf-8');
add('/robots.txt', 'User-agent: *\nAllow: /\n' + (publicOrigin ? 'Sitemap: ' + publicOrigin + '/sitemap.xml\n' : ''), 'text/plain;charset=utf-8');
if (publicOrigin) {
  const entries = Object.keys(pages).map((path) => '<url><loc>' + publicOrigin + path + '</loc></url>');
  add('/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + entries.join('') + '</urlset>\n', 'application/xml;charset=utf-8');
}

const server = createServer((request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  const path = (request.url ?? '/').split('?')[0];
  if (path === '/supplier-price-list-guide' || path === '/index.html') {
    response.writeHead(308, { Location: path === '/index.html' ? '/' : path + '/' }).end();
    return;
  }
  const entry = responses.get(path);
  if (!entry) {
    response.writeHead(404, { 'Content-Type': 'text/plain;charset=utf-8' }).end('Page not found.');
    return;
  }
  response.writeHead(200, {
    'Content-Type': entry.type,
    'Content-Length': entry.body.length,
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Content-Security-Policy': "default-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'",
  }).end(request.method === 'HEAD' ? undefined : entry.body);
});
const { values } = parseArgs({
  options: { host: { type: 'string' }, port: { type: 'string' }, strictPort: { type: 'boolean' } },
});
server.listen(Number(values.port ?? process.env.PORT ?? 3000), values.host ?? '0.0.0.0');
