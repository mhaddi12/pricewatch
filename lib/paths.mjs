export const isPages = process.env.PRICEWATCH_PAGES === '1';
export const pagesOrigin = isPages && process.env.PRICEWATCH_PAGES_ORIGIN
  ? new URL(process.env.PRICEWATCH_PAGES_ORIGIN).origin : null;
export const basePath = isPages && !pagesOrigin ? '/pricewatch' : '';

export function asset(path) {
  return basePath + path;
}

export function siteUrl(path) {
  const origin = isPages ? pagesOrigin || 'https://mhaddi12.github.io'
    : process.env.PUBLIC_ORIGIN || (process.env.RAILWAY_PUBLIC_DOMAIN && 'https://' + process.env.RAILWAY_PUBLIC_DOMAIN);
  return origin ? new URL(asset(path), origin).href : undefined;
}
