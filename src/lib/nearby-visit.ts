import type { Locale } from '@/i18n/routing';

type Localized = Record<Locale, string>;
type Visit = { hours?: Localized; price?: Localized; operator?: Localized };
const daily = (hours: string) => ({ es: `Todos los días, ${hours}`, en: `Daily, ${hours}`, zh: `每天 ${hours}` });
const free = { es: 'Entrada libre', en: 'Free admission', zh: '免费入场' };
const municipal = { es: 'Ayuntamiento de Orizaba', en: 'Orizaba municipal government', zh: '奥里萨巴市政府' };

export const visitFacts: Record<string, Visit> = {
  casavegas: {
    hours: { es: 'Jueves a domingo, 10:00–21:00 en temporada regular. A diario en vacaciones.', en: 'Thursday to Sunday, 10:00–21:00 in regular season. Daily during holiday periods.', zh: '常规时段为周四至周日 10:00–21:00，假期每天开放。' },
    price: { es: 'Visitantes foráneos: $150 MXN. Residentes de Orizaba: acceso con credencial de elector; algunas actividades se cobran por separado.', en: 'Nonresidents: MXN 150. Orizaba residents: entry with voter ID; some activities cost extra.', zh: '外地游客 150 墨西哥比索。奥里萨巴居民凭选民证入场，部分项目另收费。' },
  },
  'parque-de-las-sonrisas': {
    hours: { es: 'Jueves a domingo, 10:00–22:00. En vacaciones abre todos los días.', en: 'Thursday to Sunday, 10:00–22:00. Daily during holiday periods.', zh: '周四至周日 10:00–22:00，假期每天开放。' },
    price: { es: 'Incluido en el acceso de Casavegas para foráneos, $150 MXN. Residentes de Orizaba: entrada libre con credencial de elector.', en: 'Included in the MXN 150 Casavegas admission for nonresidents. Orizaba residents enter free with voter ID.', zh: '外地游客的 150 墨西哥比索卡萨维加斯门票包含儿童城。本地居民凭选民证免费入场。' },
  },
  'ojo-de-agua': { hours: daily('06:00–20:30'), price: free },
  'poliforum-mier-y-pesado': {
    hours: { es: 'Jardines: 08:00–22:00. Museos: 10:00–19:00. Ambos a diario.', en: 'Gardens: 08:00–22:00. Museums: 10:00–19:00. Both open daily.', zh: '花园 08:00–22:00，博物馆 10:00–19:00，均每天开放。' },
    price: { es: 'Jardines gratis. Pase de museos para foráneos: $25 MXN.', en: 'Gardens are free. Museum pass for nonresidents: MXN 25.', zh: '花园免费。外地游客博物馆通票 25 墨西哥比索。' },
  },
  'paseo-del-rio': { hours: daily('09:00–20:00'), price: free },
  biori: {
    hours: daily('10:00–18:00'),
    price: { es: 'Foráneos: $50 MXN. Residentes con credencial: $30 MXN.', en: 'Nonresidents: MXN 50. Residents with ID: MXN 30.', zh: '外地游客 50 墨西哥比索，持当地居民证 30 墨西哥比索。' },
  },
  'ex-convento-san-jose': {
    hours: { es: 'Martes a domingo, 10:00–18:00. Abre también los lunes en vacaciones y puentes.', en: 'Tuesday to Sunday, 10:00–18:00. Mondays also open during holidays and long weekends.', zh: '周二至周日 10:00–18:00。假期和连休期间周一也开放。' },
    price: { es: 'Entrada general $50 MXN. Residentes con credencial INE: $30 MXN.', en: 'General admission MXN 50. Residents with voter ID: MXN 30.', zh: '普通门票 50 墨西哥比索，持选民证的本地居民 30 墨西哥比索。' },
  },
  'museo-de-arte-del-estado': { price: free },
  '500-escalones': { hours: daily('07:00–18:00'), price: free },
  'tobogan-de-la-montana': {
    hours: { es: 'Jueves a lunes, 10:00–18:30 en temporada regular. A diario en vacaciones.', en: 'Thursday to Monday, 10:00–18:30 in regular season. Daily during holiday periods.', zh: '常规时段为周四至周一 10:00–18:30，假期每天开放。' },
    price: { es: '$90 MXN por persona', en: 'MXN 90 per person', zh: '每人 90 墨西哥比索' },
  },
  alameda: { hours: daily('06:00–22:00'), price: free, operator: municipal },
  'parque-castillo': { price: free },
  'plaza-bicentenario': { price: free },
  'museo-hoteleria-mexicana': {
    price: { es: 'Pase Oritour: $50 MXN.', en: 'Oritour pass: MXN 50.', zh: 'Oritour 通票 50 墨西哥比索。' },
  },
  aeroparque: {
    hours: { es: 'Miércoles a lunes, 11:00–19:00 en temporada regular. A diario en vacaciones.', en: 'Wednesday to Monday, 11:00–19:00 in regular season. Daily during holiday periods.', zh: '常规时段为周三至周一 11:00–19:00，假期每天开放。' },
    price: { es: 'Entrada general $50 MXN. Simulador $50 MXN por separado.', en: 'General admission MXN 50. Simulator MXN 50 separately.', zh: '普通门票 50 墨西哥比索，模拟器另收费 50 墨西哥比索。' },
    operator: municipal,
  },
  planetario: {
    hours: { es: 'Lunes a viernes 09:00–18:00. Fines de semana 10:30–19:30.', en: 'Weekdays 09:00–18:00. Weekends 10:30–19:30.', zh: '工作日 09:00–18:00，周末 10:30–19:30。' },
    price: { es: 'Entrada general $80 MXN.', en: 'General admission MXN 80.', zh: '普通门票 80 墨西哥比索。' },
    operator: municipal,
  },
  'palacio-municipal': { operator: municipal },
};

export const zoneTransport: Record<string, Localized> = {
  east: {
    es: 'Si sales del centro en taxi, indica el nombre del sitio y su entrada. El autobús municipal Gallo tiene paradas en Casavegas, Tobogán de la Montaña y Poliforum.',
    en: 'From downtown, tell your taxi driver the venue and its entrance. The municipal Gallo bus stops at Casavegas, the Mountain Coaster and Poliforum.',
    zh: '从老城搭出租车时，可把景点名称和入口给司机看。市政 Gallo 公交停靠卡萨维加斯、山地滑车和文化中心。',
  },
  center: {
    es: 'Parte del Parque Castillo para recorrer el centro a pie. Si llegas en coche, deja el vehículo antes de enlazar varias paradas del centro.',
    en: 'Start at Parque Castillo and explore downtown on foot. If you drive in, park before linking several stops downtown.',
    zh: '可以从卡斯蒂略广场出发步行逛老城。自驾抵达时，停好车再串联几处市中心景点。',
  },
  west: {
    es: 'Para el corredor del río, usa Plaza Pichucalco como referencia. Los accesos de la ladera y del cañón se ubican por separado en el mapa.',
    en: 'For the river corridor, use Plaza Pichucalco as a landmark. Follow the separate map pins for the hillside and canyon entrances.',
    zh: '去河滨一带可把皮丘卡尔科广场作为参照。前往山坡或峡谷时，分别按地图查找各自入口。',
  },
  regional: {
    es: 'Desde Orizaba, usa el nombre del municipio y el del sitio al solicitar un taxi. Organiza el regreso antes de salir del centro de Fortín o Río Blanco.',
    en: 'From Orizaba, give your taxi driver the municipality and site name. Arrange the return before leaving central Fortín or Río Blanco.',
    zh: '从奥里萨巴搭出租车时，同时报出市镇名和景点名。离开福尔廷或里奥布兰科镇中心前，先安排返程。',
  },
  north: {
    es: 'Mercado Cerritos y Aeroparque tienen paradas propias del autobús municipal Gallo. Para un taxi, indica cuál de las dos paradas es tu destino.',
    en: 'Cerritos Market and Aeroparque each have a municipal Gallo bus stop. If taking a taxi, give the driver your specific destination.',
    zh: '塞里托斯市场和航空公园都有各自的市政 Gallo 公交站。搭出租车时，直接告诉司机要去哪个景点。',
  },
};
