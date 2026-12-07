import type { Locale } from '@/i18n/routing';

type Statement = Record<Locale, string>;

const city = {
  es: 'El Ayuntamiento de Orizaba ofrece información para la visita. Consulta al personal del recinto sobre el acceso y las actividades del día.',
  en: 'The Orizaba municipal government provides visitor information. Ask venue staff about admission and activities on the day.',
  zh: '奥里萨巴市政府提供该景点的游客信息。当天入场和活动安排可向现场工作人员查询。',
};
const publicSpace = {
  es: 'El Ayuntamiento de Orizaba es la referencia para avisos de uso del espacio público y cierres temporales.',
  en: 'The Orizaba municipal government publishes notices about use of public space and temporary closures.',
  zh: '公共空间使用与临时关闭事项可查询奥里萨巴市政府公告。',
};
const church = {
  es: 'El acceso durante el culto se organiza en el propio templo. Consulta sus avisos o a su personal para saber cuándo puedes visitar el interior.',
  en: 'The church handles access around worship. Check its notices or ask church staff when you can visit the interior.',
  zh: '礼拜期间的入内安排由教堂现场负责。参观内部可先看教堂公告或向工作人员询问。',
};
const market = {
  es: 'Sigue los avisos de la administración del mercado para el acceso a los pasillos. Cada puesto informa su horario y atiende sus ventas.',
  en: 'Follow the market administration’s notices for access to the aisles. Individual stalls set their service hours and handle sales.',
  zh: '市场内部通行依市场管理处公告，各摊位自行公布营业时间并负责交易。',
};

const statements: Record<string, Statement> = {
  'parque-de-las-sonrisas': city, casavegas: city, 'ojo-de-agua': city,
  'poliforum-mier-y-pesado': {
    es: 'El Ayuntamiento de Orizaba publica la información del complejo cultural. Consulta su taquilla para las salas y exposiciones abiertas.',
    en: 'The Orizaba municipal government publishes information about the cultural complex. Check its ticket desk for open galleries and exhibitions.',
    zh: '奥里萨巴市政府发布文化中心参观信息。当天开放的馆室与展览由现场票务处告知。',
  },
  'museo-de-arte-del-estado': {
    es: 'El museo forma parte de la Secretaría de Cultura de Veracruz. Para salas, exposiciones y acceso, consulta la programación del museo.',
    en: 'The museum is part of Veracruz’s Secretariat of Culture. Use the museum program for galleries, exhibitions and admission.',
    zh: '州立艺术博物馆隶属韦拉克鲁斯州文化部门，展室、展览及入场请查博物馆公告。',
  },
  'santuario-de-la-concordia': church, 'catedral-san-miguel': church,
  'iglesia-del-carmen': church, 'iglesia-del-calvario': church,
  'san-juan-de-dios': church, 'templo-de-los-dolores': church,
  'mercado-cerritos': market, 'mercado-melchor-ocampo': market, 'mercado-de-artesanias': market,
  biori: city, 'paseo-del-rio': publicSpace, teleferico: city, 'cerro-del-borrego': city,
  'tobogan-de-la-montana': city, '500-escalones': city, 'ex-convento-san-jose': city,
  'palacio-de-hierro': city, 'parque-castillo': publicSpace, 'plaza-bicentenario': publicSpace,
  'teatro-ignacio-de-la-llave': {
    es: 'La taquilla y la cartelera del teatro indican las funciones y las condiciones de entrada.',
    en: 'The theater box office and program list performances and admission arrangements.',
    zh: '剧院售票处和节目公告负责发布演出及入场安排。',
  },
  'museo-hoteleria-mexicana': city, 'casa-de-las-leyendas': city,
  'puente-metlac': {
    es: 'El INAH documenta el puente y el antiguo tramo ferroviario. Para el paso por el sendero, sigue la señalización local y los avisos de Protección Civil.',
    en: 'Mexico’s INAH documents the bridge and former railway. For trail access, follow local signage and Civil Protection notices.',
    zh: '墨西哥国家人类学与历史研究所（INAH）记录了旧铁路和桥梁遗产。步道通行依现场标识和民防部门公告。',
  },
  'ex-fabrica-textil-rio-blanco': {
    es: 'El INAH cataloga la fábrica como monumento histórico. El municipio documenta su conservación; las actividades dentro del recinto se rigen por los avisos de sus organizadores.',
    en: 'Mexico’s INAH lists the factory as a historic monument. The municipality documents its conservation, and event organizers publish access arrangements for the grounds.',
    zh: '墨西哥国家人类学与历史研究所（INAH）将旧厂登记为历史建筑。市政府公布保护规划，厂区活动的进入安排以主办方公告为准。',
  },
};

export function managementNote(slug: string, locale: Locale) {
  return statements[slug]?.[locale];
}
