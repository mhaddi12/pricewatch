export const isPages = process.env.PRICEWATCH_PAGES === '1';
export const basePath = isPages ? '/pricewatch' : '';

export function asset(path) {
  return basePath + path;
}

export function siteUrl(path) {
  const origin = isPages ? 'https://mhaddi12.github.io'
    : process.env.PUBLIC_ORIGIN || (process.env.RAILWAY_PUBLIC_DOMAIN && 'https://' + process.env.RAILWAY_PUBLIC_DOMAIN);
  return origin ? new URL(asset(path), origin).href : undefined;
}
