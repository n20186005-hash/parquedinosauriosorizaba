import type { Locale } from '@/i18n/routing';
import { setRequestLocale } from 'next-intl/server';
import { SITE } from '@/lib/site-config';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Intro from '@/components/Intro';
import BasicInfo from '@/components/BasicInfo';
import HistoryTimeline from '@/components/HistoryTimeline';
import ScienceSection from '@/components/ScienceSection';
import RouteSection from '@/components/RouteSection';
import HoursSection from '@/components/HoursSection';
import TicketsSection from '@/components/TicketsSection';
import { NearbyHomeSection } from '@/components/NearbyLinks';
import TopicLinks from '@/components/TopicLinks';
import TransportSection from '@/components/TransportSection';
import WeatherSection from '@/components/WeatherSection';
import SeasonsSection from '@/components/SeasonsSection';
import TripPlanSection from '@/components/TripPlanSection';
import ServicesSection from '@/components/ServicesSection';
import ResponsibilitySection from '@/components/ResponsibilitySection';
import LandmarksSection from '@/components/LandmarksSection';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import FaqSection from '@/components/FaqSection';
import MapEmbed from '@/components/MapEmbed';
import SourcesSection from '@/components/SourcesSection';
import Footer from '@/components/Footer';
import FaqJsonLd from '@/components/FaqJsonLd';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const selfUrlForSchema = `${SITE.baseUrl}/${locale}`;
  const touristAttractionSchema = {
    '@context': 'https://schema.org',
    '@type': ['TouristAttraction', 'ThemePark'],
    '@id': `${SITE.baseUrl}/#attraction`,
    name: SITE.fullName,
    alternateName: [
      SITE.shortName,
      `${SITE.city} ${SITE.fullName}`,
      SITE.shortNameEn,
    ],
    description: `Comprehensive visitor guide to ${SITE.fullName} in ${SITE.city}, ${SITE.stateProvince}, ${SITE.country}.`,
    url: selfUrlForSchema,
    image: [SITE.heroImageUrl],
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.streetAddress,
      addressLocality: SITE.city,
      addressRegion: SITE.stateProvince,
      postalCode: SITE.postalCode,
      addressCountry: SITE.countryCode,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE.latitude,
      longitude: SITE.longitude,
    },
    hasMap: SITE.mapsShareUrl,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '10:00',
        closes: '22:00',
      },
    ],
    sameAs: [
      SITE.mapsShareUrl,
      SITE.tourismUrl,
      SITE.tourismParkPageUrl,
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(touristAttractionSchema) }} />
      <FaqJsonLd />
      <Header />
      <main>
        <Hero />
        <Intro />
        <BasicInfo />
        <HistoryTimeline />
        <ScienceSection />
        <RouteSection />
        <HoursSection />
        <TicketsSection />
        <TopicLinks />
        <NearbyHomeSection locale={locale as Locale} />
        <TransportSection />
        <WeatherSection />
        <SeasonsSection />
        <TripPlanSection />
        <ServicesSection />
        <ResponsibilitySection />
        <LandmarksSection />
        <Gallery />
        <Reviews />
        <FaqSection />
        <MapEmbed />
        <SourcesSection />
      </main>
      <Footer />
    </>
  );
}
