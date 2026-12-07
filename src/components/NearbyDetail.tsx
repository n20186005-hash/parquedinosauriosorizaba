import type { Locale } from '@/i18n/routing';
import { SITE } from '@/lib/site-config';
import { nearbyPath, nearbyPlaces, placeMap, zones, type NearbyPlace } from '@/lib/nearby';
import editorialData from '@/lib/nearby-editorial.json';
import { accessFaq, nearbyProfile } from '@/lib/nearby-profile';
import { tripCopy } from '@/lib/nearby-guide';
import { managementNote } from '@/lib/nearby-management';
import { visitFacts, zoneTransport } from '@/lib/nearby-visit';
import Header from './Header';
import Footer from './Footer';
import { nearbyLabel, PlaceCards } from './NearbyLinks';

const copy = {
  es: {
    type: 'Tipo de lugar', access: 'Cómo se visita', firstStop: '¿Qué tipo de visita puedo hacer aquí?',
    explore: 'Descubre este lugar', highlights: 'Puntos destacados', heritage: 'Historia y arquitectura', cautions: 'Antes de ir', photos: 'Dónde tomar fotos', stay: 'Dónde alojarse', directions: 'Dirección y mapa', ratings: 'Puntuación en Google Maps', lodgingLink: 'Directorio de alojamiento de Orizaba', lastEntry: '¿Qué debo revisar antes de llegar?', whereStay: '¿Desde qué zona conviene salir?', area: 'Municipio', region: 'Estado',
    home: 'Inicio', about: 'Acerca de', walk: 'Recorrido a pie', routeQuestion: '¿Qué recorrido conviene seguir y dónde tomar fotos?', plan: 'Qué ver y cómo organizar la visita', info: 'Información práctica',
    location: 'Ubicación', operator: 'Administración', hours: 'Horario', price: 'Entrada',
    source: 'Fuente para la visita', photo: 'Fuente de la foto', transport: 'Cómo llegar',
    map: 'Cómo llegar a', reviews: 'Opiniones de visitantes',
    readReviews: 'Consultar puntuación y reseñas en Google Maps', related: 'Más paradas en este recorrido',
    faq: 'Preguntas frecuentes', arrival: '¿Dónde queda la entrada o el punto de visita?',
    next: '¿Con qué otra parada puedo combinar la visita?', tickets: '¿Dónde consulto el horario y el acceso?',
    transit: '¿Cómo organizo el traslado por esta zona?', planQuestion: '¿Qué conviene hacer al llegar?',

  },
  en: {
    type: 'Attraction type', access: 'Visitor access', firstStop: 'What kind of visit should I plan?',
    explore: 'Explore the site', highlights: 'Highlights', heritage: 'History and architecture', cautions: 'Before you go', photos: 'Photo spots', stay: 'Where to stay', directions: 'Address and map', ratings: 'Google Maps rating', lodgingLink: 'Orizaba accommodation directory', lastEntry: 'What should I check before arriving?', whereStay: 'What area makes a good base?', area: 'Municipality', region: 'State',
    home: 'Home', about: 'About', walk: 'Walking route', routeQuestion: 'Which route should I follow and where can I take photos?', plan: 'What to see and how to visit', info: 'Visitor information',
    location: 'Location', operator: 'Operator', hours: 'Hours', price: 'Admission',
    source: 'Visitor information source', photo: 'Photo source', transport: 'Getting there',
    map: 'Directions to', reviews: 'Visitor reviews',
    readReviews: 'See the rating and reviews on Google Maps', related: 'More stops on this route',
    faq: 'Frequently asked questions', arrival: 'Where is the entrance or visitor area?',
    next: 'What nearby stop can I pair with this visit?', tickets: 'Where can I check hours and admission?',
    transit: 'How do I get around this area?', planQuestion: 'What should I do first when I arrive?',

  },
  zh: {
    type: '景点类型', access: '参观方式', firstStop: '这里适合安排哪种参观方式？',
    explore: '探索与引言', highlights: '景区特色', heritage: '历史与建筑', cautions: '游览须知', photos: '拍摄机位', stay: '住宿建议', directions: '地址与导航', ratings: 'Google 地图评分', lodgingLink: '奥里萨巴住宿名录', lastEntry: '出发前要确认哪些安排？', whereStay: '住在哪一带方便出发？', area: '所在市镇', region: '所在州',
    home: '首页', about: '关于', walk: '编号游览路线', routeQuestion: '怎么走，在哪里拍照？', plan: '看点与游览建议', info: '基本信息',
    location: '位置', operator: '管理主体', hours: '开放时间', price: '门票',
    source: '游览资料来源', photo: '照片来源', transport: '交通方式',
    map: '导航至', reviews: '游客评价',
    readReviews: '查看 Google 地图评分和评论', related: '同线路其他景点',
    faq: '常见问题', arrival: '入口或游览点在哪里？',
    next: '可以和哪个周边景点一起逛？', tickets: '在哪里查开放时间和入场方式？',
    transit: '这个片区怎么走？', planQuestion: '抵达后可以先做什么？',

  },
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="font-display mb-4 text-2xl font-semibold sm:text-3xl">{title}</h2>
      <div className="mb-5 h-0.5 w-12" style={{ background: 'var(--accent)' }} />
      {children}
    </section>
  );
}

export default function NearbyDetail({ locale, place }: { locale: Locale; place: NearbyPlace }) {
  const t = copy[locale];
  const title = place.name[locale];
  const zone = place.zone as keyof typeof zones;
  const transport = zoneTransport[zone][locale];
  const map = placeMap(place);
  const visit = visitFacts[place.slug];
  const editorial = editorialData[place.slug as keyof typeof editorialData];
  const profile = nearbyProfile(place.slug, locale);
  const trip = tripCopy(place.slug, zone, locale);
  const locality = place.locality ?? SITE.city;
  const walkAndPhoto = editorial.walk[locale].split(/(?<=[.!?])\s+|(?<=。)/).filter(Boolean);
  const photo = walkAndPhoto.pop() ?? editorial.walk[locale];
  const aboutParts = editorial.about[locale].split(/(?<=[.!?])\s+|(?<=。)/).filter(Boolean);
  const manager = visit?.operator?.[locale];
  const management = managementNote(place.slug, locale);
  const mapLabel = `${t.map} ${title} · Google Maps`;
  const facts = [
    [t.location, place.address],
    [t.type, profile.type],
    [t.access, profile.access],
    [t.area, locality],
    [t.region, 'Veracruz'],
    [t.operator, visit?.operator?.[locale]],
    [t.hours, visit?.hours?.[locale]],
    [t.price, visit?.price?.[locale]],
  ].filter(([, value]) => value);
  const neighbors = nearbyPlaces.filter((item) => item.zone === zone && item.slug !== place.slug).slice(0, 3);
  const additionalFaq = accessFaq[place.slug]?.[locale];
  const faq = [
    [t.arrival, place.address],
    [t.planQuestion, place.description[locale]],
    [t.routeQuestion, editorial.walk[locale]],
    ...(additionalFaq ? [additionalFaq] : [[t.firstStop, `${profile.type} · ${profile.access}`]]),
    [t.tickets, [visit?.hours?.[locale], visit?.price?.[locale]].filter(Boolean).join(' ') || trip.tickets],
    [t.transit, transport],
    [t.lastEntry, trip.caution],
    [t.whereStay, trip.lodging],
    [t.next, neighbors.map((item) => item.name[locale]).join(locale === 'zh' ? '、' : ' · ')],
  ];
  const selfUrl = SITE.baseUrl + nearbyPath(locale, place.slug);
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TouristAttraction',
        '@id': selfUrl + '#attraction',
        url: selfUrl,
        name: title,
        alternateName: place.name.es,
        description: place.description[locale],
        hasMap: map,
        image: new URL(place.photo.path, SITE.baseUrl).href,
        address: {
          '@type': 'PostalAddress', streetAddress: place.address,
          addressLocality: place.locality ?? SITE.city, addressRegion: 'Veracruz', addressCountry: 'MX',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t.home, item: SITE.baseUrl + '/' + locale },
          { '@type': 'ListItem', position: 2, name: nearbyLabel[locale], item: SITE.baseUrl + nearbyPath(locale) },
          { '@type': 'ListItem', position: 3, name: title, item: selfUrl },
        ],
      },
    ],
  };

  return (
    <>
      <Header />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
        <section className="px-4 pt-28 pb-10 sm:px-6 sm:pt-32" style={{ background: 'var(--bg-secondary)' }}>
          <div className="mx-auto max-w-4xl">
            <nav className="mb-4 text-sm"><a href={nearbyPath(locale)} className="underline">{nearbyLabel[locale]}</a> / {zones[zone][locale]}</nav>
            <h1 className="font-display mb-4 text-3xl font-bold sm:text-5xl">{title}</h1>
            {locale !== 'es' && title !== place.name.es && <p lang="es" className="mb-4">{place.name.es}</p>}
            <p className="mb-3 text-lg">{aboutParts[0]}</p>
            {visit?.hours?.[locale] && <p className="mb-2">{t.hours} · {visit.hours[locale]}</p>}
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <a href={map} className="underline">{mapLabel}</a>
              <a href={map} className="underline">{t.ratings}</a>
            </div>
            <figure className="mt-6">
              <img src={place.photo.path} alt={title} className="aspect-video w-full rounded-xl object-cover" fetchPriority="high" />
              <figcaption className="mt-2 text-sm"><a href={place.photo.source} className="underline">{t.photo}</a></figcaption>
            </figure>
          </div>
        </section>
        <div className="section-padding mx-auto max-w-4xl px-4 sm:px-6" style={{ color: 'var(--text-secondary)' }}>
          <Section title={t.explore}><p>{place.description[locale]}</p></Section>
          <Section title={`${t.about} ${title}`}>
            {manager && <p className="mb-2"><strong>{t.operator}</strong> · {manager}</p>}
            {management && <p className="mb-3">{management}</p>}
            <a className="underline" href={place.source}>{t.source}</a>
          </Section>
          <Section title={t.plan}><p>{walkAndPhoto[0] ?? trip.caution}</p></Section>
          <Section title={t.highlights}><ul className="list-disc space-y-2 pl-5">
            {(aboutParts.length > 1 ? aboutParts.slice(1) : aboutParts).map((point) => <li key={point}>{point}</li>)}
          </ul></Section>
          <Section title={t.info}>
            <table className="mb-4 w-full text-left"><tbody>
              {facts.map(([label, value]) => (
                <tr key={label} className="border-b align-top" style={{ borderColor: 'var(--border-color)' }}>
                  <th scope="row" className="w-1/3 py-3 pr-4 font-semibold">{label}</th>
                  <td className="py-3">{value}</td>
                </tr>
              ))}
            </tbody></table>
            <a className="underline" href={place.source}>{t.source}</a>
          </Section>
          <Section title={t.hours}>
            {visit?.hours?.[locale] && <p className="mb-2">{visit.hours[locale]}</p>}
            <a className="underline" href={place.source}>{t.source}</a>
          </Section>
          <Section title={t.price}>
            {visit?.price?.[locale] && <p className="mb-2">{visit.price[locale]}</p>}
            <p>{trip.tickets}</p>
          </Section>
          <Section title={t.transport}>
            <p className="mb-3">{transport}</p>
            <a className="underline" href={map}>{mapLabel}</a>
          </Section>
          <Section title={t.heritage}><p>{editorial.about[locale]}</p></Section>
          <Section title={t.walk}>
            <ol className="list-decimal space-y-2 pl-5">
              <li><strong>{t.arrival}</strong> {place.address}</li>
              {walkAndPhoto.map((step) => <li key={step}>{step}</li>)}
              <li>{photo}</li>
            </ol>
          </Section>
          <Section title={t.cautions}><p>{trip.caution}</p></Section>
          <Section title={t.photos}><p>{photo}</p></Section>
          <Section title={t.stay}>
            <p className="mb-2">{trip.lodging}</p>
            <a className="underline" href="https://www.orizaba.travel/hoteles/">{t.lodgingLink}</a>
          </Section>
          <Section title={t.reviews}><a className="underline" href={map}>{t.readReviews}</a></Section>
          <Section title={t.faq}>
            <div className="space-y-3">
              {faq.map(([q, a]) => (
                <details key={q} className="rounded-xl p-4" style={{ background: 'var(--bg-tertiary)' }}>
                  <summary className="cursor-pointer font-semibold">{q}</summary>
                  <p className="mt-2">{a}{q === t.tickets && <> <a className="underline" href={place.source}>{t.source}</a></>}</p>
                </details>
              ))}
            </div>
          </Section>
          <Section title={t.directions}>
            <address className="mb-2 not-italic">{place.address} · {locality}, Veracruz</address>
            <a href={map} className="underline">{mapLabel}</a>
          </Section>
          <Section title={t.related}>
            <PlaceCards locale={locale} places={neighbors} />
            <div className="mt-4"><a className="underline" href={nearbyPath(locale)}>{nearbyLabel[locale]}</a></div>
          </Section>
        </div>
      </main>
      <Footer />
    </>
  );
}
