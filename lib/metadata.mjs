import { siteUrl } from './paths.mjs';

export function pageMetadata(path, title, description) {
  const url = siteUrl(path);
  const socialTitle = typeof title === 'string' ? title : title.absolute;
  const image = siteUrl('/social.jpg');
  return {
    title,
    description,
    ...(url && { alternates: { canonical: url } }),
    openGraph: { type: 'website', locale: 'en_GB', title: socialTitle, description, siteName: 'PriceWatch', url, ...(image && { images: [{ url: image, width: 1200, height: 630, alt: 'PriceWatch logo beside a café and a supplier price comparison headline' }] }) },
    twitter: { card: 'summary_large_image', title: socialTitle, description, ...(image && { images: [image] }) },
  };
}
