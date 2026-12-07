import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { PlaceCards, nearbyLabel } from '@/components/NearbyLinks';
import type { Locale } from '@/i18n/routing';
import { nearbyAlternates, nearbyPlaces, zones } from '@/lib/nearby';

type Props = { params: Promise<{ locale: Locale }> };
const descriptions = {
  es: 'Organiza tu visita desde el Parque de los Dinosaurios: combina los parques familiares del este, el centro histórico, el corredor del río y las paradas al norte.',
  en: 'Plan an Orizaba outing from the Dinosaur Park: explore the east-side family parks, historic center, river corridor and north-side stops.',
  zh: '从恐龙公园出发，按东区亲子景点、历史城区、河岸与山地、塞里托斯北区规划奥里萨巴行程。',
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const languages = nearbyAlternates();
  const title = nearbyLabel[locale];
  const description = descriptions[locale];
  return {
    title,
    description,
    alternates: { canonical: languages[locale], languages },
    openGraph: { title, description, url: languages[locale], type: 'website' },
  };
}

export default async function NearbyIndex({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <Header />
      <main>
        <section className="px-4 pt-28 pb-10 sm:px-6 sm:pt-32" style={{ background: 'var(--bg-secondary)' }}>
          <div className="mx-auto max-w-4xl">
            <h1 className="font-display mb-4 text-3xl font-bold sm:text-5xl">{nearbyLabel[locale]}</h1>
            <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>{descriptions[locale]}</p>
          </div>
        </section>
        <div className="section-padding mx-auto max-w-4xl px-4 sm:px-6">
          {Object.entries(zones).map(([zone, labels]) => (
            <section key={zone} className="mb-10">
              <h2 className="font-display mb-4 text-2xl font-semibold">{labels[locale]}</h2>
              <PlaceCards locale={locale} places={nearbyPlaces.filter((place) => place.zone === zone)} />
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
