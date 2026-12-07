import type { Locale } from '@/i18n/routing';
import { nearbyPath, nearbyPlaces, type NearbyPlace } from '@/lib/nearby';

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


const featuredSlugs = ['casavegas', 'poliforum-mier-y-pesado', 'paseo-del-rio', 'palacio-de-hierro', 'puente-metlac', 'ex-fabrica-textil-rio-blanco'];

export function NearbyHomeSection({ locale }: { locale: Locale }) {
  const featured = nearbyPlaces.filter((place) => featuredSlugs.includes(place.slug));
  return (
    <section id="nearby" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="mx-auto max-w-4xl">
        <h2 className="font-display mb-5 text-3xl font-semibold sm:text-4xl">{nearbyLabel[locale]}</h2>
        <PlaceCards locale={locale} places={featured} />
        <div className="mt-4"><NearbyLinks locale={locale} /></div>
      </div>
    </section>
  );
}
