import { siteUrl } from './paths.mjs';

export function pageMetadata(path, title, description) {
  const url = siteUrl(path);
  const image = siteUrl('/social.jpg');
  return {
    title,
    description,
    ...(url && { alternates: { canonical: url } }),
    openGraph: { title, description, siteName: 'PriceWatch', url, ...(image && { images: [{ url: image, width: 1200, height: 630 }] }) },
    twitter: { card: 'summary_large_image', title, description, ...(image && { images: [image] }) },
  };
}
