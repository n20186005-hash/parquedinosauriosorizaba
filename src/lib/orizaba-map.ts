import { routing, type Locale } from '@/i18n/routing';
import { SITE } from '@/lib/site-config';

export const orizabaMapSlug = 'orizaba-travel-map';

export function orizabaMapPath(locale: Locale) {
  return `/${locale}/${orizabaMapSlug}`;
}

export function orizabaMapAlternates() {
  return Object.fromEntries([...routing.locales, 'x-default' as const].map((locale) => [
    locale, SITE.baseUrl + orizabaMapPath(locale === 'x-default' ? routing.defaultLocale : locale),
  ]));
}

export const orizabaMapLabels = {
  es: 'Mapa de Orizaba y cinco rutas',
  en: 'Orizaba map and five itineraries',
  zh: '奥里萨巴地图与五条路线',
} satisfies Record<Locale, string>;

type Stop = {
  key: string;
  point: [number, number];
  official: string;
  sitePath?: string;
};

type Route = {
  key: string;
  code: string;
  color: string;
  dash: string;
  stops: Stop[];
};

// Positions are schematic. The center and the east-side park circuit are enlarged
// relative to the regional excursion. The points are not turn-by-turn directions.
export const orizabaRoutes: Route[] = [
  {
    key: 'culture', code: 'A', color: '#803650', dash: '9 4',
    stops: [
      { key: 'cityHall', point: [141, 188], official: 'https://www.orizaba.travel/palacio-de-orizaba/', sitePath: '/cerca/palacio-municipal' },
      { key: 'cathedral', point: [186, 161], official: 'https://www.orizaba.travel/catedral-san-miguel/', sitePath: '/cerca/catedral-san-miguel' },
      { key: 'theater', point: [225, 181], official: 'https://www.orizaba.travel/teatro-llave/', sitePath: '/cerca/teatro-ignacio-de-la-llave' },
    ],
  },
  {
    key: 'nature', code: 'B', color: '#276649', dash: '3 5',
    stops: [
      { key: 'borrego', point: [44, 188], official: 'https://www.orizaba.travel/teleferico-y-ecoparque-cerro-del-borrego/', sitePath: '/cerca/cerro-del-borrego' },
      { key: 'alameda', point: [99, 219], official: 'https://www.orizaba.travel/alameda/', sitePath: '/cerca/alameda' },
      { key: 'biori', point: [240, 265], official: 'https://www.orizaba.travel/biori-jardin-botanico/', sitePath: '/cerca/biori' },
    ],
  },
  {
    key: 'water', code: 'C', color: '#225c83', dash: '12 5 3 5',
    stops: [
      { key: 'river', point: [156, 230], official: 'https://www.orizaba.travel/paseo-del-rio/', sitePath: '/cerca/paseo-del-rio' },
      { key: 'steps', point: [409, 245], official: 'https://www.orizaba.travel/500-escalones/', sitePath: '/cerca/500-escalones' },
      { key: 'springs', point: [408, 68], official: 'https://www.orizaba.travel/ojo-de-agua/', sitePath: '/cerca/ojo-de-agua' },
    ],
  },
  {
    key: 'family', code: 'D', color: '#96471e', dash: '7 5',
    stops: [
      { key: 'casavegas', point: [360, 139], official: 'https://www.orizaba.travel/casavegas/', sitePath: '/cerca/casavegas' },
      { key: 'dinosaurs', point: [283, 159], official: SITE.tourismParkPageUrl, sitePath: '' },
      { key: 'smiles', point: [321, 159], official: 'https://www.orizaba.travel/ciudad-sonrisas/', sitePath: '/cerca/parque-de-las-sonrisas' },
    ],
  },
  {
    key: 'valley', code: 'E', color: '#5a4788', dash: '14 5',
    stops: [
      { key: 'nogales', point: [121, 354], official: 'https://www.veracruz.gob.mx/2026/12/18/las-altas-montanas-un-encuentro-con-la-naturaleza-y-aventura/' },
      { key: 'ahuehuetes', point: [80, 404], official: 'https://www.veracruz.gob.mx/2024/10/16/ciudad-de-los-ahuehuetes-nuevo-espacio-de-conservacion-y-patrimonio-de-las-altas-montanas/' },
      { key: 'santaRosa', point: [38, 382], official: 'https://puntosantarosa.com/la-fabrica/' },
    ],
  },
];

export const orizabaSources = {
  cityMap: 'https://www.orizaba.travel/wp-content/uploads/2025/06/MAPA-ORIZABA-2025.pdf',
  parkTickets: 'https://www.casavegas.mx/costos_casavegas/',
  cathedralTower: 'https://www.orizaba.travel/torre-de-catedral/',
  touristTicketOffice: 'https://www.orizaba.travel/taquillaturisticaPoliforum/',
  forest: 'https://www.veracruz.mx/atractivo.php?idnota=657',
  emergencies: 'https://www.gob.mx/911/es/articulos/que-es-el-911emergencias',
};
