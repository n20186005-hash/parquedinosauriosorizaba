import { useTranslations } from 'next-intl';
import { SITE } from '@/lib/site-config';

export default function Hero() {
  const t = useTranslations('hero');
  const mapsUrl = SITE.mapsShareUrl;

  return (
    <section className="relative min-h-screen flex items-end pt-24 pb-16 sm:pt-0 sm:pb-24 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/gallery/expo-parque-de-los-dinosaurios-orizaba-1.jpg"
          alt={`${SITE.fullName} - Main view in ${SITE.city}, ${SITE.country}`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'var(--hero-overlay)' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 w-full">
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4 animate-fade-in-up">
            {t('title')}
          </h1>
          <p className="text-lg sm:text-xl text-white/80 mb-8 animate-fade-in-up animation-delay-100 font-light">
            {t('subtitle')}
          </p>

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-4 mb-6 animate-fade-in-up animation-delay-200">
            <div className="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm rounded-full px-4 py-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#f0b429" stroke="none">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
              <span className="text-white text-xs uppercase tracking-wide opacity-80">{t('googleLabel')}</span>
              <span className="text-white text-sm font-medium">{t('rating')}</span>
              <span className="text-white/60 text-xs">({t('reviewCount')})</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm rounded-full px-4 py-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
              <span className="text-white text-sm">{t('hours')}</span>
            </div>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm rounded-full px-4 py-2 hover:bg-white/25 transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <span className="text-white text-sm">{t('openMaps')}</span>
            </a>
            <a
              href="#hours"
              className="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm rounded-full px-4 py-2 hover:bg-white/25 transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
              <span className="text-white text-sm">{t('hoursCta')}</span>
            </a>
            <a
              href="#tickets"
              className="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm rounded-full px-4 py-2 hover:bg-white/25 transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M2 9a3 3 0 0 1 0 6v2h20v-2a3 3 0 0 1 0-6V7H2z"/>
                <line x1="13" y1="7" x2="13" y2="17"/>
              </svg>
              <span className="text-white text-sm">{t('pricesCta')}</span>
            </a>
          </div>

          {/* Quick facts: hours / price / location (first-screen intent) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 animate-fade-in-up animation-delay-300">
            <QuickFact label={t('quickHoursLabel')} value={t('quickHours')} />
            <QuickFact label={t('quickPriceLabel')} value={t('quickPrice')} />
            <QuickFact label={t('quickLocationLabel')} value={t('quickLocation')} />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" opacity="0.5">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </div>
    </section>
  );
}

function QuickFact({ label, value }: { label: string; value: string }) {
  return (
    <div
      className="rounded-xl px-4 py-3 backdrop-blur-sm"
      style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.18)' }}
    >
      <p className="text-[11px] uppercase tracking-wide text-white/70 mb-1">{label}</p>
      <p className="text-sm font-semibold text-white leading-snug">{value}</p>
    </div>
  );
}
