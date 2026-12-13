import type { Metadata } from 'next';
import { siteConfig } from './site';
export function pageMetadata(
  title: string,
  description: string,
  path: string,
  { name, socialPreview }: Pick<typeof siteConfig, 'name' | 'socialPreview'> = siteConfig,
): Metadata {
  const origin = siteConfig.url || undefined;
  return {
    title,
    description,
    ...(origin ? { alternates: { canonical: `${origin}${path}` } } : {}),
    openGraph: {
      title,
      description,
      type: 'website',
      siteName: name,
      locale: 'en_US',
      ...(origin
        ? {
            url: `${origin}${path}`,
            images: [
              {
                url: `${origin}${socialPreview.image}`,
                width: socialPreview.width,
                height: socialPreview.height,
                alt: socialPreview.alt,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(origin ? { images: [`${origin}${socialPreview.image}`] } : {}),
    },
  };
}
