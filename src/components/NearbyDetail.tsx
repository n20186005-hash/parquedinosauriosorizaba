import type { Locale } from '@/i18n/routing';
import { SITE } from '@/lib/site-config';
import { nearbyPath, nearbyPlaces, placeMap, zones, type NearbyPlace } from '@/lib/nearby';
import editorialData from '@/lib/nearby-editorial.json';
import { managementNote } from '@/lib/nearby-management';
import { visitFacts, zoneTransport } from '@/lib/nearby-visit';
import Header from './Header';
import Footer from './Footer';
import { nearbyLabel, PlaceCards } from './NearbyLinks';

const copy = {
  es: {
    home: 'Inicio', about: 'Acerca de', walk: 'Recorrido a pie y fotografías', routeQuestion: '¿Qué recorrido conviene seguir y dónde tomar fotos?', plan: 'Qué ver y cómo organizar la visita', info: 'Información práctica',
    location: 'Ubicación', operator: 'Administración', hours: 'Horario', price: 'Entrada',
    source: 'Fuente para la visita', photo: 'Fuente de la foto', transport: 'Cómo llegar',
    map: 'Cómo llegar a', reviews: 'Opiniones de visitantes',
    readReviews: 'Consultar puntuación y reseñas en Google Maps', related: 'Más paradas en este recorrido',
    faq: 'Preguntas frecuentes', arrival: '¿Dónde queda la entrada o el punto de visita?',
    next: '¿Con qué otra parada puedo combinar la visita?', tickets: '¿Dónde consulto el horario y el acceso?',
    transit: '¿Cómo organizo el traslado por esta zona?', planQuestion: '¿Qué conviene hacer al llegar?',
    confirm: 'Consulta los horarios y las condiciones de acceso antes de salir.',
  },
  en: {
    home: 'Home', about: 'About', walk: 'Walking route and photo stops', routeQuestion: 'Which route should I follow and where can I take photos?', plan: 'What to see and how to visit', info: 'Visitor information',
    location: 'Location', operator: 'Operator', hours: 'Hours', price: 'Admission',
    source: 'Visitor information source', photo: 'Photo source', transport: 'Getting there',
    map: 'Directions to', reviews: 'Visitor reviews',
    readReviews: 'See the rating and reviews on Google Maps', related: 'More stops on this route',
    faq: 'Frequently asked questions', arrival: 'Where is the entrance or visitor area?',
    next: 'What nearby stop can I pair with this visit?', tickets: 'Where can I check hours and admission?',
    transit: 'How do I get around this area?', planQuestion: 'What should I do first when I arrive?',
    confirm: 'Check opening and admission details before setting out.',
  },
  zh: {
    home: '首页', about: '关于', walk: '步行路线与拍摄机位', routeQuestion: '怎么走，在哪里拍照？', plan: '看点与游览建议', info: '基本信息',
    location: '位置', operator: '管理主体', hours: '开放时间', price: '门票',
    source: '游览资料来源', photo: '照片来源', transport: '交通方式',
    map: '导航至', reviews: '游客评价',
    readReviews: '查看 Google 地图评分和评论', related: '同线路其他景点',
    faq: '常见问题', arrival: '入口或游览点在哪里？',
    next: '可以和哪个周边景点一起逛？', tickets: '在哪里查开放时间和入场方式？',
    transit: '这个片区怎么走？', planQuestion: '抵达后可以先做什么？',
    confirm: '出发前可查看当前开放时间和入场安排。',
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
  const manager = visit?.operator?.[locale];
  const management = managementNote(place.slug, locale);
  const mapLabel = `${t.map} ${title} · Google Maps`;
  const facts = [
    [t.location, place.address],
    [t.operator, visit?.operator?.[locale]],
    [t.hours, visit?.hours?.[locale]],
    [t.price, visit?.price?.[locale]],
  ].filter(([, value]) => value);
  const neighbors = nearbyPlaces.filter((item) => item.zone === zone && item.slug !== place.slug).slice(0, 3);
  const faq = [
    [t.arrival, place.address],
    [t.planQuestion, place.description[locale]],
    [t.routeQuestion, editorial.walk[locale]],
    [t.tickets, [visit?.hours?.[locale], visit?.price?.[locale]].filter(Boolean).join(' ') || t.confirm],
    [t.transit, transport],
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
            <a href={map} className="underline">{mapLabel}</a>
            <figure className="mt-6">
              <img src={place.photo.path} alt={title} className="aspect-video w-full rounded-xl object-cover" fetchPriority="high" />
              <figcaption className="mt-2 text-sm"><a href={place.photo.source} className="underline">{t.photo}</a></figcaption>
            </figure>
          </div>
        </section>
        <div className="section-padding mx-auto max-w-4xl px-4 sm:px-6" style={{ color: 'var(--text-secondary)' }}>
          <Section title={`${t.about} ${title}`}>
            {manager && <p className="mb-2"><strong>{t.operator}</strong> · {manager}</p>}
            {management && <p className="mb-3">{management}</p>}
            <p className="mb-3">{editorial.about[locale]}</p>
            <a className="underline" href={place.source}>{t.source}</a>
          </Section>
          <Section title={t.info}>
            <dl className="mb-4 grid gap-3 sm:grid-cols-2">
              {facts.map(([label, value]) => (
                <div key={label} className="rounded-lg p-4" style={{ background: 'var(--bg-tertiary)' }}>
                  <dt className="font-semibold">{label}</dt><dd>{value}</dd>
                </div>
              ))}
            </dl>
            <a className="underline" href={place.source}>{t.source}</a>
          </Section>
          <Section title={t.plan}><p>{place.description[locale]}</p></Section>
          <Section title={t.walk}><p>{editorial.walk[locale]}</p></Section>
          <Section title={t.transport}>
            <p className="mb-3">{transport}</p>
            <a className="underline" href={map}>{mapLabel}</a>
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
