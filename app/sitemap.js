import { siteUrl } from '../lib/paths.mjs';

export const dynamic = 'force-static';

export default function sitemap() {
  return ['/', '/about/', '/pricing/', '/terms/', '/privacy/', '/sponsor/', '/supplier-price-list-guide/', '/cafe-supplier-price-tracking/', '/compare-food-supplier-quotes/'].map(siteUrl).filter(Boolean).map(url => ({ url }));
}
