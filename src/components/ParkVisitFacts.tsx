import type { Locale } from '@/i18n/routing';
import { SITE } from '@/lib/site-config';

const copy = {
  es: {
    heading: 'Información práctica del parque', operator: 'Administración', authority: 'Ayuntamiento de Orizaba',
    address: 'Dirección', access: 'Acceso', directions: 'Entrada por Casavegas. El autobús municipal Gallo tiene parada en el complejo.',
    reviews: 'Puntuación y opiniones de visitantes', snapshot: '4.7/5 (9,918 reseñas) · Google, vía Wanderlog · consulta del 7 de diciembre de 2026', maps: 'Consultar en Google Maps',
    source: 'Ficha del parque en Orizaba Turismo', transit: 'Ruta municipal Gallo',
  },
  en: {
    heading: 'Dinosaur Park visitor information', operator: 'Operator', authority: 'Orizaba municipal government',
    address: 'Address', access: 'Getting there', directions: 'Enter through Casavegas. The municipal Gallo bus stops at the complex.',
    reviews: 'Visitor rating and reviews', snapshot: '4.7/5 (9,918 reviews) · Google via Wanderlog · accessed December 7, 2026', maps: 'View on Google Maps',
    source: 'Orizaba Tourism park listing', transit: 'Municipal Gallo bus route',
  },
  zh: {
    heading: '恐龙公园基本信息', operator: '管理主体', authority: '奥里萨巴市政府',
    address: '地址', access: '交通与入口', directions: '从卡萨维加斯进入。市政 Gallo 公交在该园区设站。',
    reviews: '游客评分与评价', snapshot: '4.7/5（9,918 条评价）· Wanderlog 转引 Google · 2026 年 12 月 7 日查阅', maps: '查看 Google 地图上的实时评分与评论',
    source: '奥里萨巴市旅游局公园资料', transit: '市政 Gallo 公交路线',
  },
};

export default function ParkVisitFacts({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <section className="mb-10 rounded-xl border p-5" style={{ background: 'var(--bg-tertiary)', borderColor: 'var(--border-color)' }}>
      <h2 className="font-display mb-4 text-2xl font-semibold">{t.heading}</h2>
      <dl className="grid gap-4 sm:grid-cols-2">
        <div><dt className="font-semibold">{t.operator}</dt><dd>{t.authority}</dd></div>
        <div><dt className="font-semibold">{t.address}</dt><dd>{SITE.streetAddress}, {SITE.postalCode}, Orizaba</dd></div>
        <div><dt className="font-semibold">{t.access}</dt><dd>{t.directions} <a className="underline" href="https://www.orizaba.travel/movilidadmunicipal/">{t.transit}</a></dd></div>
        <div><dt className="font-semibold">{t.reviews}</dt><dd>
          <a className="underline" href="https://wanderlog.com/place/details/17311/expo-parque-de-los-dinosaurios">{t.snapshot}</a>
          <br /><a className="underline" href={SITE.mapsShareUrl}>{t.maps}</a>
        </dd></div>
      </dl>
      <a className="mt-4 inline-block underline" href={SITE.tourismParkPageUrl}>{t.source}</a>
    </section>
  );
}
