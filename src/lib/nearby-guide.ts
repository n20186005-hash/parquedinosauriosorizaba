import type { Locale } from '@/i18n/routing';

type TripCopy = { lodging: string; caution: string; tickets: string };
const church = new Set(['santuario-de-la-concordia', 'catedral-san-miguel', 'iglesia-del-carmen', 'iglesia-del-calvario', 'san-juan-de-dios', 'templo-de-los-dolores']);
const markets = new Set(['mercado-cerritos', 'mercado-melchor-ocampo', 'mercado-de-artesanias']);
const trail = new Set(['500-escalones', 'cerro-del-borrego', 'puente-metlac']);
const publicSpace = new Set(['paseo-del-rio', 'ojo-de-agua', 'parque-castillo', 'plaza-bicentenario', 'alameda']);

const advice: Record<string, Record<Locale, Omit<TripCopy, 'lodging'>>> = {
  church: {
    es: { caution: 'Deja libre el paso durante el culto y guarda el móvil si hay una celebración. Cuando las puertas estén cerradas, dedica la visita a la portada y al espacio público frente al templo.', tickets: 'Para acceder al templo, sigue el horario parroquial. Pregunta por separado por el acceso a la torre o a una visita guiada.' },
    en: { caution: 'Keep doorways clear during worship and put your phone away during services. If the doors are closed, look at the portal and the public space in front of the church.', tickets: 'Plan interior visits around the church schedule. Ask separately about tower access or guided tours.' },
    zh: { caution: '礼拜时保持入口畅通，仪式期间请收起手机。教堂闭门时，可在门前公共区域看门廊和立面。', tickets: '入内按教堂礼拜与开放安排。登塔或参加导览时，单独询问场次和票务。' },
  },
  market: {
    es: { caution: 'Lleva cambio para compras pequeñas y pide permiso antes de fotografiar puestos. Mantén libres las esquinas de carga y los pasillos estrechos.', tickets: 'Organiza la visita en torno a los puestos que te interesan. La comida y las compras se pagan a cada vendedor.' },
    en: { caution: 'Bring small bills for purchases and ask before photographing stalls. Keep loading areas and narrow aisles clear.', tickets: 'Plan around the stalls you want to visit. Pay individual vendors for food and purchases.' },
    zh: { caution: '小额消费可备零钱，拍摄摊位前先询问。遇到卸货区和狭窄摊道，注意让出通行空间。', tickets: '按想逛的摊位安排到访时段，餐饮和商品直接向摊主结账。' },
  },
  trail: {
    es: { caution: 'Usa calzado con agarre y calcula el regreso antes de bajar o alejarte. Si el acceso está cerrado, sigue la señalización local.', tickets: 'Distingue el acceso peatonal de los servicios de transporte o de visita guiada al planear el presupuesto.' },
    en: { caution: 'Wear shoes with grip and plan the return before descending or walking far. Follow posted closures.', tickets: 'Budget separately for transport or a guided visit when planning a walk.' },
    zh: { caution: '穿抓地力好的鞋，开始下坡或走远前先安排返程。遇到封闭路段，按现场标识折返。', tickets: '预算时把步行到访与交通或导览服务分别计算。' },
  },
  public: {
    es: { caution: 'Usa los pasos peatonales y mantente en los recorridos señalizados. Cerca del agua, quédate en los tramos secos y evita los bordes resbaladizos.', tickets: 'Distingue el paseo al aire libre de las actividades con taquilla o consumo dentro del recinto.' },
    en: { caution: 'Use pedestrian crossings and stay on marked paths. Near water, stick to dry stretches and avoid slippery edges.', tickets: 'Plan the outdoor walk separately from ticketed activities or purchases inside the grounds.' },
    zh: { caution: '过街走人行横道，进入后沿标识步行。靠水时选择干燥路段，避开湿滑边缘。', tickets: '室外散步与有售票或消费的单项体验分开安排。' },
  },
  factory: {
    es: { caution: 'Permanece en la acera de Avenida Veracruz. Sigue las indicaciones del organizador si coincides con un evento dentro del recinto.', tickets: 'Planea la parada como visita exterior desde la calle. Para un evento en el recinto, consulta la convocatoria correspondiente.' },
    en: { caution: 'Stay on the public sidewalk along Avenida Veracruz. Follow the event organizer’s instructions for any event inside the grounds.', tickets: 'Plan a street-side exterior visit. For an event inside the grounds, check that event’s listing for admission.' },
    zh: { caution: '参观时留在韦拉克鲁斯大道的公共人行道。赶上厂区活动时，按主办方现场指示进入。', tickets: '按街边外观参观来安排。若要参加厂区活动，门票和入场规则看对应活动公告。' },
  },
  venue: {
    es: { caution: 'Antes de hacer fila, pregunta por el último acceso y por las actividades que tienen turno propio. Si viajas en grupo, fija un punto de encuentro cerca de la salida.', tickets: 'Consulta en la ficha del recinto qué cubre el boleto. Las funciones, salas especiales y actividades con turno pueden tener su propia entrada.' },
    en: { caution: 'Before queuing, ask about last admission and activities with separate time slots. If you are in a group, choose a meeting point by the exit.', tickets: 'Use the venue listing to check what admission covers. Shows, special galleries and timed activities may need separate tickets.' },
    zh: { caution: '排队前先问最后入场时间，以及哪些体验单独按场次安排。多人同行可在出口附近约好集合点。', tickets: '从场馆资料查看票包含的项目。演出、特展和分时段体验可能单独售票。' },
  },
};

const lodging: Record<string, Record<Locale, string>> = {
  center: { es: 'Busca alojamiento entre Parque Castillo y Madero Norte para volver a pie después de recorrer el centro.', en: 'Stay near Parque Castillo or Madero Norte to walk back after a day in the historic center.', zh: '想把老城多处景点串成步行线，可住在卡斯蒂略广场或马德罗北街一带。' },
  east: { es: 'Oriente 6 es una base práctica para enlazar Poliforum y el sector familiar del este; elige el alojamiento según la primera parada de la mañana.', en: 'Oriente 6 is a practical base for Poliforum and the eastern family attractions. Pick a hotel with your first morning stop in mind.', zh: '游览文化中心和东区亲子景点时，可沿东方六街选住宿，优先靠近第二天早上的第一站。' },
  west: { es: 'Para combinar el centro y el río, busca alojamiento en Poniente 5 o Poniente 7 y comprueba el camino de regreso a nivel de calle.', en: 'For both downtown and the river walk, look along Poniente 5 or Poniente 7 and plan your return at street level.', zh: '想兼顾老城和河滨，可选西五街或西七街一带，返程提前看好街面路线。' },
  north: { es: 'Si también vas al centro, duerme en Orizaba y reserva un traslado al norte para unir Cerritos y Aeroparque sin cambiar de hotel.', en: 'If downtown is also on your itinerary, stay in Orizaba and plan one northbound trip for Cerritos and Aeroparque.', zh: '计划同时逛老城时，可住奥里萨巴市区，把塞里托斯市场和航空公园安排在同一趟北区行程。' },
  regional: { es: 'Usa Orizaba como base y organiza la ida y la vuelta al municipio de la visita de antemano.', en: 'Base yourself in Orizaba and arrange the round trip to the municipality you are visiting ahead of time.', zh: '以奥里萨巴为住宿基地，出发前安排好所去市镇的往返交通。' },
};

export function tripCopy(slug: string, zone: string, locale: Locale): TripCopy {
  const kind = church.has(slug) ? 'church'
    : markets.has(slug) ? 'market'
    : trail.has(slug) ? 'trail'
    : publicSpace.has(slug) ? 'public'
    : slug === 'ex-fabrica-textil-rio-blanco' ? 'factory'
    : 'venue';
  return { ...advice[kind][locale], lodging: lodging[zone][locale] };
}
