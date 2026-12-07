import type { Locale } from '@/i18n/routing';

type Kind = 'family' | 'museum' | 'worship' | 'market' | 'park' | 'trail' | 'heritage' | 'ride';
const groups: Record<Kind, readonly string[]> = {
  family: ['casavegas', 'parque-de-las-sonrisas', 'planetario', 'aeroparque'],
  museum: ['poliforum-mier-y-pesado', 'museo-de-arte-del-estado', 'museo-hoteleria-mexicana', 'casa-de-las-leyendas'],
  worship: ['santuario-de-la-concordia', 'catedral-san-miguel', 'iglesia-del-carmen', 'iglesia-del-calvario', 'san-juan-de-dios', 'templo-de-los-dolores'],
  market: ['mercado-cerritos', 'mercado-melchor-ocampo', 'mercado-de-artesanias'],
  park: ['ojo-de-agua', 'biori', 'alameda', 'parque-castillo', 'plaza-bicentenario'],
  trail: ['paseo-del-rio', 'cerro-del-borrego', '500-escalones', 'puente-metlac'],
  heritage: ['palacio-municipal', 'ex-convento-san-jose', 'palacio-de-hierro', 'teatro-ignacio-de-la-llave', 'ex-fabrica-textil-rio-blanco'],
  ride: ['teleferico', 'tobogan-de-la-montana'],
};

type Profile = { type: string; access: string };
const profiles: Record<Kind, Record<Locale, Profile>> = {
  family: {
    es: { type: 'Atracción familiar', access: 'Entrada por la recepción o taquilla del recinto. Empieza por las actividades con turno.' },
    en: { type: 'Family attraction', access: 'Enter through the venue reception or ticket office. Start with timed activities.' },
    zh: { type: '亲子景点', access: '从场馆接待处或售票口进入，先安排分场次的体验。' },
  },
  museum: {
    es: { type: 'Museo o centro cultural', access: 'Pasa primero por recepción y elige las salas que quieres recorrer.' },
    en: { type: 'Museum or cultural venue', access: 'Start at reception and choose the galleries you want to visit.' },
    zh: { type: '博物馆或文化场馆', access: '先到接待处看当日展厅安排，再选参观顺序。' },
  },
  worship: {
    es: { type: 'Templo en activo', access: 'Empieza en el atrio o la acera. Reserva el interior para un momento entre oficios.' },
    en: { type: 'Active place of worship', access: 'Start in the forecourt or on the sidewalk. Visit the interior between services.' },
    zh: { type: '仍用于礼拜的教堂', access: '可从前庭或人行道看外观，入内参观安排在礼拜间隙。' },
  },
  market: {
    es: { type: 'Mercado local', access: 'Elige la entrada principal y recorre los pasillos antes de sentarte a comer o comprar.' },
    en: { type: 'Local market', access: 'Use the main entrance and walk the aisles before stopping to eat or shop.' },
    zh: { type: '本地市场', access: '走主入口，先逛摊道，再决定在哪家用餐或采购。' },
  },
  park: {
    es: { type: 'Parque, jardín o plaza', access: 'Empieza por el acceso peatonal indicado en el mapa y recorre primero los espacios abiertos.' },
    en: { type: 'Park, garden or square', access: 'Start at the pedestrian approach shown on the map and explore the outdoor areas first.' },
    zh: { type: '公园、花园或广场', access: '按地图到步行入口，先走室外开放空间。' },
  },
  trail: {
    es: { type: 'Paseo o recorrido al aire libre', access: 'Define el punto de regreso antes de internarte en el recorrido. Sigue las indicaciones de acceso en el lugar.' },
    en: { type: 'Outdoor walk or trail', access: 'Pick your turnaround point before setting out. Follow access signs on site.' },
    zh: { type: '户外步道或散步路线', access: '出发前选好折返点，沿途按现场通行标识行走。' },
  },
  heritage: {
    es: { type: 'Edificio o conjunto histórico', access: 'Empieza por la vista exterior desde el espacio público y sitúa el acceso de visitantes en el mapa.' },
    en: { type: 'Historic building or complex', access: 'Start with the exterior from public space and locate the visitor entrance on the map.' },
    zh: { type: '历史建筑或建筑群', access: '先从公共空间看外观，再在地图上辨认游客入口。' },
  },
  ride: {
    es: { type: 'Atracción con punto de embarque', access: 'Dirígete a la estación o taquilla antes de hacer fila; organiza el regreso desde ese punto.' },
    en: { type: 'Ride with a designated boarding point', access: 'Go to the station or ticket office first and plan your return from there.' },
    zh: { type: '设有专属乘坐点的体验', access: '先去车站或售票处，再安排排队、乘坐与返程。' },
  },
};

const accessOverrides: Record<string, Record<Locale, string>> = {
  'parque-de-las-sonrisas': {
    es: 'Entra por Casavegas y sigue las indicaciones hacia la ciudad infantil.',
    en: 'Enter through Casavegas and follow signs to the children’s town.',
    zh: '从卡萨维加斯入场，再沿指示前往儿童城。',
  },
  'puente-metlac': {
    es: 'Ubica la antigua vía Sumidero–Fortín. El destino es el puente ferroviario histórico sobre la barranca.',
    en: 'Locate the former Sumidero–Fortín railway. The destination is the historic railway bridge over the ravine.',
    zh: '沿苏米德罗—福尔廷旧铁路寻找入口，目的地是跨越峡谷的旧铁路桥。',
  },
  'ex-fabrica-textil-rio-blanco': {
    es: 'Observa el frente desde la acera pública de Avenida Veracruz.',
    en: 'View the mill frontage from the public sidewalk on Avenida Veracruz.',
    zh: '在韦拉克鲁斯大道公共人行道看厂房正面。',
  },
};

export function nearbyProfile(slug: string, locale: Locale): Profile {
  const kind = (Object.keys(groups) as Kind[]).find((key) => groups[key].includes(slug));
  if (!kind) throw new Error(`Missing visitor profile for ${slug}`);
  return { ...profiles[kind][locale], access: accessOverrides[slug]?.[locale] ?? profiles[kind][locale].access };
}

export const accessFaq: Partial<Record<string, Record<Locale, readonly [string, string]>>> = {
  'puente-metlac': {
    es: ['¿Es el mismo puente que el de la autopista?', 'La visita se dirige al puente de la antigua vía Sumidero–Fortín. Busca «Antiguo Puente de Metlac» y usa el acceso peatonal señalizado.'],
    en: ['Is this the same bridge as the motorway bridge?', 'The visit is to the bridge on the former Sumidero–Fortín railway. Search for Antiguo Puente de Metlac and follow the marked pedestrian approach.'],
    zh: ['地图上的高速公路桥是同一座吗？', '这里介绍的是苏米德罗—福尔廷旧铁路桥。搜索 Antiguo Puente de Metlac，并按当地的步行入口标识前往。'],
  },
  'ex-fabrica-textil-rio-blanco': {
    es: ['¿Cómo veo la fábrica sin entrar al recinto?', 'Toma Avenida Veracruz 34 como referencia y recorre la fachada desde la acera pública. Para entrar durante un evento, consulta su cartelera.'],
    en: ['How can I see the mill from outside?', 'Use 34 Avenida Veracruz as your reference and view the frontage from the public sidewalk. Check the event listing for access during scheduled events.'],
    zh: ['怎样从外面参观旧纺织厂？', '以韦拉克鲁斯大道 34 号为参照，沿公共人行道看厂房正面。参加厂区活动时，按该活动公告安排入场。'],
  },
  'parque-de-las-sonrisas': {
    es: ['¿Dónde se entra a la Ciudad de las Sonrisas?', 'Entra por Casavegas. El acceso para visitantes de fuera de Orizaba incluye la Ciudad de las Sonrisas.'],
    en: ['Where do I enter the children’s town?', 'Enter through Casavegas. Its nonresident admission includes the children’s town.'],
    zh: ['儿童城从哪里进？', '从卡萨维加斯入场。外地游客的卡萨维加斯门票包含儿童城。'],
  },
  'paseo-del-rio': {
    es: ['¿Puedo empezar el paseo junto al teleférico?', 'Sí. Ve a Plaza Pichucalco, al lado de la estación inferior, y toma el acceso al paseo del río.'],
    en: ['Can I start the walk by the cable car?', 'Yes. Go to Plaza Pichucalco by the lower cable-car station and take the river walk entrance.'],
    zh: ['能从缆车站旁开始走河滨步道吗？', '可以。到缆车下站边的皮丘卡尔科广场，再从那里进入河滨步道。'],
  },
};
