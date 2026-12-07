import type { Locale } from '@/i18n/routing';
import { nearbyPath, type NearbyPlace } from '@/lib/nearby';

export const nearbyLabel = {
  es: 'Qué visitar cerca en Orizaba',
  en: 'Places to visit around Orizaba',
  zh: '奥里萨巴周边景点',
};

export function NearbyLinks({ locale }: { locale: Locale }) {
  return (
    <a href={nearbyPath(locale)} className="block rounded-2xl p-5 transition-colors hover:opacity-90"
      style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}>
      <span className="font-semibold">{nearbyLabel[locale]} →</span>
    </a>
  );
}

export function PlaceCards({ locale, places }: { locale: Locale; places: NearbyPlace[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {places.map((place) => (
        <li key={place.slug}>
          <a href={nearbyPath(locale, place.slug)} className="block rounded-xl border p-4 hover:underline"
            style={{ borderColor: 'var(--border-color)', background: 'var(--bg-tertiary)' }}>
            <span className="font-semibold">{place.name[locale]}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
