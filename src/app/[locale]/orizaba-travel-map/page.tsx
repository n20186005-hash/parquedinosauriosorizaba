import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {
  orizabaMapAlternates, orizabaRoutes, orizabaSources,
} from '@/lib/orizaba-map';
import es from '@/lib/orizaba-map-es.json';
import en from '@/lib/orizaba-map-en.json';
import zh from '@/lib/orizaba-map-zh.json';
import type { Locale } from '@/i18n/routing';

type Guide = Omit<typeof es, 'routes' | 'stops'> & {
  routes: Record<string, string[]>;
  stops: Record<string, string[]>;
};

const guides: Record<Locale, Guide> = { es, en, zh };
type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { title, description } = guides[locale];
  const languages = orizabaMapAlternates();

  return {
    title,
    description,
    alternates: { canonical: languages[locale], languages },
    openGraph: {
      title, description, url: languages[locale], type: 'article',
      locale: { es: 'es_MX', en: 'en_US', zh: 'zh_CN' }[locale],
    },
  };
}

function ItineraryMap({ guide }: { guide: Guide }) {
  return (
    <figure className="mx-auto max-w-xl">
      <p id="orizaba-map-scroll-help" className="mb-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
        {guide.mapScrollHint}
      </p>
      <div
        role="region"
        aria-labelledby="orizaba-map-title"
        aria-describedby="orizaba-map-scroll-help"
        tabIndex={0}
        className="overflow-x-auto rounded-xl focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2"
        style={{ outlineColor: 'var(--text-primary)' }}
      >
        <svg
          viewBox="0 0 460 442"
          role="img"
          aria-labelledby="orizaba-map-title orizaba-map-description"
          className="block h-auto w-full rounded-xl"
          style={{ minWidth: 460, maxWidth: 'none' }}
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="orizaba-map-title">{guide.mapTitle}</title>
          <desc id="orizaba-map-description">{guide.mapDetail}</desc>
          <rect width="460" height="442" rx="12" fill="#faf4e2" />
          <g fill="none" stroke="#e1d2a9" strokeWidth="1.4" aria-hidden="true">
            <path d="M0 87Q91 46 181 76T340 68 M0 99Q81 61 173 88T325 84 M0 111Q88 74 166 100T314 99" />
            <path d="M7 313Q94 286 163 302T322 312Q400 324 460 300 M0 327Q94 299 163 314T322 326Q400 338 460 312" />
            <path d="M151 411Q242 380 312 399T460 387 M141 426Q242 395 312 413T460 402" />
          </g>
          <g fill="#dce6cc" stroke="#9aaf8d" strokeWidth="1.5" aria-hidden="true">
            <path d="M17 165L39 126 48 140 57 126 81 165Z" />
            <path d="M261 249l10-17 10 17h-6l9 11h-25l8-11z M285 244l10-17 10 17h-6l9 11h-25l8-11z" />
          </g>
          <g fill="#cbe6e8" aria-hidden="true">
            <path d="M145 209c-6 16-6 26 7 44 5 8 4 17 0 25l6 2c5-11 6-22 0-32-12-16-12-24-6-37z" />
            <ellipse cx="408" cy="68" rx="30" ry="21" />
            <ellipse cx="121" cy="354" rx="24" ry="17" />
          </g>
          <g fill="#41382c" fontFamily="system-ui, sans-serif" fontSize="17" fontWeight="650" aria-hidden="true">
            <text x="163" y="122" textAnchor="middle">{guide.zones[0]}</text>
            <text x="320" y="199" textAnchor="middle">{guide.zones[1]}</text>
            <text x="153" y="359">{guide.zones[2]}</text>
            <text x="111" y="407">{guide.zones[3]}</text>
            <text x="42" y="41" textAnchor="middle">N</text>
            <path d="M42 46l8 20-8-4-8 4z" />
          </g>
          {orizabaRoutes.map((route) => (
            <polyline
              key={route.key}
              points={route.stops.flatMap(({ point }, index) =>
                route.key === 'family' && index === 1 ? ['322,118', '283,128', point.join(',')] : [point.join(',')],
              ).join(' ')}
              fill="none"
              stroke={route.color}
              strokeWidth="3.4"
              strokeDasharray={route.dash}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
          {orizabaRoutes.flatMap((route) => route.stops.map(({ key, point }, index) => (
            <g key={key} transform={`translate(${point[0]} ${point[1]})`} aria-hidden="true">
              <circle r="15.5" fill={route.color} stroke="#faf4e2" strokeWidth="2" />
              <text
                y="5"
                textAnchor="middle"
                fill="#fff"
                fontSize="14"
                fontWeight="750"
                fontFamily="system-ui, sans-serif"
              >
                {route.code}{index + 1}
              </text>
            </g>
          )))}
        </svg>
      </div>
      <figcaption className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
        {guide.mapCaption}
      </figcaption>
    </figure>
  );
}

export default async function OrizabaTravelMap({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const guide = guides[locale];

  return (
    <>
      <Header />
      <main>
        <section className="px-4 pb-10 pt-28 text-white sm:px-6 sm:pt-32" style={{ background: '#183d30' }}>
          <div className="mx-auto max-w-4xl">
            <p className="mb-3 text-sm font-semibold text-emerald-100">Orizaba, Veracruz</p>
            <h1 className="font-display max-w-3xl text-3xl font-bold leading-tight sm:text-5xl">{guide.heading}</h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-emerald-50 sm:text-lg">{guide.intro}</p>
          </div>
        </section>
        <div className="mx-auto max-w-4xl space-y-10 px-4 py-8 sm:px-6 sm:py-12">
          <ItineraryMap guide={guide} />
          <nav aria-label={guide.routeList}>
            <ul className="grid gap-2 sm:grid-cols-2">
              {orizabaRoutes.map((route) => (
                <li key={route.key}>
                  <a
                    href={`#${route.key}`}
                    className="flex min-h-12 items-center gap-3 rounded-lg border px-3 py-2 underline underline-offset-4"
                    style={{ borderColor: 'var(--border-color)' }}
                  >
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white" style={{ background: route.color }}>
                      {route.code}
                    </span>
                    {guide.routes[route.key][0]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{guide.timing}</p>
          {orizabaRoutes.map((route) => {
            const [title, duration, overview, advice] = guide.routes[route.key];
            return (
              <section id={route.key} key={route.key} className="scroll-mt-24 border-t pt-6" style={{ borderColor: 'var(--border-color)' }}>
                <h2 className="font-display text-2xl font-bold sm:text-3xl">{route.code} · {title}</h2>
                <p className="mt-2 font-semibold">{duration}</p>
                <p className="mt-2 leading-relaxed">{overview}</p>
                <ol className="mt-5 grid gap-3">
                  {route.stops.map((stop, index) => {
                    const [name, time, details] = guide.stops[stop.key];
                    return (
                      <li key={stop.key} className="rounded-xl border p-4 sm:p-5" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
                        <h3 className="flex items-start gap-3 text-lg font-semibold">
                          <span className="inline-flex h-7 w-8 shrink-0 items-center justify-center rounded-full text-sm text-white" style={{ background: route.color }}>
                            {route.code}{index + 1}
                          </span>
                          {name}
                        </h3>
                        <p className="mt-2 text-sm font-semibold">{time}</p>
                        <p className="mt-2 leading-relaxed">{details}</p>
                        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                          {stop.sitePath !== undefined && (
                            <a className="underline underline-offset-4" href={`/${locale}${stop.sitePath}`} aria-label={`${guide.linked} · ${name}`}>
                              {guide.linked}
                            </a>
                          )}
                          <a className="underline underline-offset-4" href={stop.official} aria-label={`${guide.official} · ${name}`}>
                            {guide.official}
                          </a>
                        </div>
                      </li>
                    );
                  })}
                </ol>
                <p className="mt-4 leading-relaxed">{advice}</p>
              </section>
            );
          })}
          <section>
            <h2 className="font-display mb-3 text-2xl font-bold">{guide.tipsTitle}</h2>
            <ul className="list-disc space-y-2 pl-5 leading-relaxed">
              {guide.tips.map((tip) => <li key={tip}>{tip}</li>)}
            </ul>
          </section>
          <section>
            <h2 className="font-display mb-3 text-2xl font-bold">{guide.faqTitle}</h2>
            <div className="space-y-3">
              {guide.faqs.map(([question, answer]) => (
                <details key={question} className="rounded-lg border px-4" style={{ borderColor: 'var(--border-color)' }}>
                  <summary className="cursor-pointer py-3 font-semibold">{question}</summary>
                  <p className="pb-4 leading-relaxed">{answer}</p>
                </details>
              ))}
            </div>
          </section>
          <section>
            <h2 className="font-display mb-3 text-2xl font-bold">{guide.sources}</h2>
            <ul className="list-disc space-y-2 pl-5">
              {Object.values(orizabaSources).map((url, index) => (
                <li key={url}><a className="underline underline-offset-4" href={url}>{guide.sourceNames[index]}</a></li>
              ))}
            </ul>
          </section>
          <div className="flex flex-wrap gap-x-5 gap-y-3">
            <a className="underline underline-offset-4" href={`/${locale}/precios-horarios`}>{guide.tickets}</a>
            <a className="underline underline-offset-4" href={`/${locale}`}>{guide.home}</a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
