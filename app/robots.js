import { siteUrl } from '../lib/paths.mjs';

export const dynamic = 'force-static';

export default function robots() {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: [siteUrl('/sitemap.xml'), siteUrl('/sitemap.txt')].filter(Boolean) };
}
