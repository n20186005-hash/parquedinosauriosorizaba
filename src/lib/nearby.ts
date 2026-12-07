import { routing, type Locale } from '@/i18n/routing';
import { SITE } from '@/lib/site-config';
import places from './nearby-places.json';

export const nearbyPlaces = places;
export type NearbyPlace = (typeof places)[number];

export const zones = {
  east: { es: 'Circuito familiar y cultural del este', en: 'East-side family and culture circuit', zh: '东区亲子与文化线路' },
  center: { es: 'Centro histórico', en: 'Historic center', zh: '历史城区' },
  west: { es: 'Ribera y cerro', en: 'River and hillside', zh: '河岸与山地' },
  regional: { es: 'Patrimonio ferroviario e industrial del valle', en: 'Rail and industrial heritage of the valley', zh: '山谷铁路与工业遗产' },
  north: { es: 'Cerritos y zona norte', en: 'Cerritos and the north side', zh: '塞里托斯与北区' },
} as const;

export function nearbyPath(locale: Locale, slug?: string) {
  return `/${locale}/cerca${slug ? `/${slug}` : ''}`;
}

export function nearbyAlternates(slug?: string) {
  return Object.fromEntries([...routing.locales, 'x-default' as const].map((locale) => [
    locale, SITE.baseUrl + nearbyPath(locale === 'x-default' ? routing.defaultLocale : locale, slug),
  ]));
}

export function placeMap(place: NearbyPlace) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapQuery + ', Veracruz, México')}`;
}
