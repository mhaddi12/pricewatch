import { siteUrl } from './paths.mjs';

export function pageMetadata(path, title, description) {
  const url = siteUrl(path);
  const socialTitle = typeof title === 'string' ? title : title.absolute;
  const image = siteUrl('/social.jpg');
  return {
    title,
    description,
    ...(url && { alternates: { canonical: url } }),
    openGraph: { title: socialTitle, description, siteName: 'PriceWatch', url, ...(image && { images: [{ url: image, width: 1200, height: 630 }] }) },
    twitter: { card: 'summary_large_image', title: socialTitle, description, ...(image && { images: [image] }) },
  };
}
