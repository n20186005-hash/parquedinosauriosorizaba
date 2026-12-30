import { MetadataRoute } from 'next';

import { SITE } from '@/lib/site-config';
import { nearbyAlternates, nearbyPath, nearbyPlaces } from '@/lib/nearby';
import { routing } from '@/i18n/routing';
import { orizabaMapAlternates, orizabaMapPath } from '@/lib/orizaba-map';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE.baseUrl;
  const locales = routing.locales;

  const routes = [
    '',
    '/precios-horarios',
    '/como-llegar',
    '/fotos',
    '/visitar-con-ninos',
    '/privacy-policy',
    '/terms-of-service',
    '/cookie-settings',
  ];

  const sitemap: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const route of routes) {
      sitemap.push({
        url: `${baseUrl}/${locale}${route}`,
        changeFrequency: route === '' ? 'weekly' : 'monthly',
        priority: route === '' ? 1 : route.startsWith('/precios') || route === '/como-llegar' ? 0.8 : 0.5,
      });
    }
  }

  for (const slug of [undefined, ...nearbyPlaces.map((place) => place.slug)]) {
    const languages = nearbyAlternates(slug);
    for (const locale of locales) {
      sitemap.push({
        url: baseUrl + nearbyPath(locale, slug),
        alternates: { languages },
      });
    }
  }

  const mapLanguages = orizabaMapAlternates();
  for (const locale of locales) {
    sitemap.push({
      url: baseUrl + orizabaMapPath(locale),
      alternates: { languages: mapLanguages },
    });
  }

  return sitemap;
}
