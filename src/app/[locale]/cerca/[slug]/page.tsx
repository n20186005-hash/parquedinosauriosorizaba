import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { SITE } from '@/lib/site-config';
import type { Locale } from '@/i18n/routing';
import { nearbyAlternates, nearbyPlaces } from '@/lib/nearby';
import NearbyDetail from '@/components/NearbyDetail';

type Props = { params: Promise<{ locale: Locale; slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return nearbyPlaces.map(({ slug }) => ({ slug }));
}

function resolve(slug: string) {
  const place = nearbyPlaces.find((item) => item.slug === slug);
  if (!place) notFound();
  return place;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const place = resolve(slug);
  const languages = nearbyAlternates(slug);
  const title = `${place.name[locale]} · ${place.locality ?? SITE.city}`;
  const description = place.description[locale].split(locale === 'zh' ? '。' : '. ')[0];
  return {
    title,
    description,
    alternates: { canonical: languages[locale], languages },
    openGraph: {
      title, description, url: languages[locale], type: 'website',
      images: [{ url: place.photo.path, alt: place.name[locale] }],
    },
  };
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  return <NearbyDetail locale={locale} place={resolve(slug)} />;
}
