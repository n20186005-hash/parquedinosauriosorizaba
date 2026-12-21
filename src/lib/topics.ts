import type { Locale } from '@/i18n/routing';

export type TopicSlug =
  | 'precios-horarios'
  | 'como-llegar'
  | 'fotos'
  | 'visitar-con-ninos';

export type TopicSection = { id: string; title: string; body: string[] };
export type TopicFaq = { q: string; a: string };

export type TopicContent = {
  h1: string;
  intro: string;
  sections: TopicSection[];
  faq: TopicFaq[];
};

export const TOPIC_SLUGS: TopicSlug[] = [
  'precios-horarios',
  'como-llegar',
  'fotos',
  'visitar-con-ninos',
];

export const topicMeta: Record<
  TopicSlug,
  Record<Locale, { title: string; description: string }>
> = {
  'precios-horarios': {
    es: {
      title: 'Precios y Horarios del Parque de los Dinosaurios Orizaba',
      description:
        'Horarios de temporada del Parque de los Dinosaurios de Orizaba, entrada por Casavegas y tarifas publicadas por Turismo de Orizaba.',
    },
    en: {
      title: 'Orizaba Dinosaur Park Prices & Opening Hours',
      description:
        'See Orizaba Dinosaur Park’s regular and holiday hours, the Casavegas entrance and ticket prices published by Orizaba Tourism.',
    },
    zh: {
      title: '奥里萨巴恐龙公园门票与开放时间',
      description:
        '查看奥里萨巴恐龙公园常规及假期开放时间、Casavegas 入口，以及市旅游局公布的外地票价和本地居民入园条件。',
    },
  },
  'como-llegar': {
    es: {
      title: 'Cómo Llegar al Parque de los Dinosaurios en Orizaba',
      description:
        'Cómo llegar al Parque de los Dinosaurios en Orizaba, Veracruz: desde el aeropuerto de Veracruz, desde la Ciudad de México, en transporte público y en coche con estacionamiento.',
    },
    en: {
      title: 'How to Get to the Dinosaur Park in Orizaba',
      description:
        'How to reach the Dinosaur Park in Orizaba, Veracruz: from Veracruz airport, from Mexico City, by public transport, and by car with parking.',
    },
    zh: {
      title: '如何前往奥里萨巴恐龙公园',
      description:
        '如何前往奥里萨巴恐龙公园：从韦拉克鲁斯机场、从墨西哥城、搭乘公共交通，以及自驾与停车信息。',
    },
  },
  fotos: {
    es: {
      title: 'Fotos del Parque de los Dinosaurios en Orizaba',
      description:
        'Galería y consejos de fotografía del Parque de los Dinosaurios en Orizaba: modelos a tamaño real, zona interactiva, mejores horarios para fotografiar y consejos.',
    },
    en: {
      title: 'Photos of the Dinosaur Park in Orizaba',
      description:
        'Photo gallery and photography tips for the Dinosaur Park in Orizaba: life-size models, the interactive zone, best times to shoot and handy tips.',
    },
    zh: {
      title: '奥里萨巴恐龙公园照片',
      description:
        '奥里萨巴恐龙公园的相册与拍照建议：真实尺寸模型、互动体验区、最佳拍摄时间与实用技巧。',
    },
  },
  'visitar-con-ninos': {
    es: {
      title: 'Visita al Parque de los Dinosaurios con Niños en Orizaba',
      description:
        'Guía para visitar el Parque de los Dinosaurios en Orizaba con niños: por qué les encanta, consejos para familias, atracciones cercanas y un plan de medio día.',
    },
    en: {
      title: 'Visiting the Dinosaur Park with Kids in Orizaba',
      description:
        'Family guide to the Dinosaur Park in Orizaba with kids: why they love it, tips for families, nearby kid-friendly attractions and a half-day plan.',
    },
    zh: {
      title: '带小孩游览奥里萨巴恐龙公园',
      description:
        '带小孩游览奥里萨巴恐龙公园的家庭攻略：孩子为何喜欢、家庭建议、邻近亲子景点与半日行程。',
    },
  },
};

export const topicContent: Record<TopicSlug, Record<Locale, TopicContent>> = {
  'precios-horarios': {
    es: {
      h1: 'Precios y Horarios del Parque de los Dinosaurios en Orizaba',
      intro:
        'El Expo Parque de los Dinosaurios de Orizaba se visita entrando por Casavegas. La ficha municipal del Dinoparque publica horarios distintos para temporada regular y vacacional.',
      sections: [
        {
          id: 'horarios',
          title: 'Horarios de apertura',
          body: [
            'En temporada regular, abre de jueves a domingo de 10:00 a 22:00. En temporada vacacional, abre todos los días en ese mismo horario.',
            'Si planeas ir de lunes a miércoles, consulta con Turismo de Orizaba si el horario vacacional aplica a tu fecha.',
          ],
        },
        {
          id: 'precios',
          title: 'Precios de entrada',
          body: [
            'Turismo de Orizaba publica una tarifa de $150 MXN para quienes visitan desde fuera de Orizaba. Los residentes pueden entrar gratis con credencial de elector de Orizaba.',
            'La tarifa publicada para foráneos cubre Casavegas, el Museo de la Tortura, el Parque de los Dinosaurios y el Parque de las Sonrisas. Si quieres hacer una actividad adicional, confirma sus condiciones en taquilla.',
            'La guía municipal de Casavegas indica entrada gratuita para niños de hasta 1,20 m de estatura, sean residentes o visitantes. Confirma la aplicación de esta regla antes de pagar.',
          ],
        },
        {
          id: 'mejor-momento',
          title: 'Mejor momento para visitar',
          body: [
            'Las visitas por la tarde suelen ser más frescas y cómodas; los días de semana tienen menos afluencia que los fines de semana y puentes.',
            'Llega temprano si vas en familia los fines de semana: el estacionamiento y las áreas interactivas se llenan rápido.',
          ],
        },
      ],
      faq: [
        {
          q: '¿Cuánto cuesta la entrada al Parque de los Dinosaurios en Orizaba?',
          a: 'La ficha del Dinoparque publica $150 MXN para visitantes de fuera de Orizaba. Confirma la tarifa vigente para tu fecha.',
        },
        {
          q: '¿El parque abre los lunes?',
          a: 'Los lunes, martes y miércoles abre de 10:00 a 22:00 durante la temporada vacacional. En temporada regular, el horario publicado es de jueves a domingo.',
        },
        {
          q: '¿Qué incluye el boleto de $150 MXN?',
          a: 'La ficha municipal incluye Casavegas, el Museo de la Tortura, el Parque de los Dinosaurios y el Parque de las Sonrisas. Pregunta en taquilla por cualquier actividad adicional.',
        },
        {
          q: '¿Dónde se entra al Parque de los Dinosaurios?',
          a: 'Entra por Casavegas, en la colonia Agrícola Moctezuma de Orizaba. El acceso al Dinoparque forma parte de ese complejo.',
        },
        {
          q: '¿Qué identificación necesitan los residentes?',
          a: 'Turismo de Orizaba indica entrada gratuita con credencial de elector de Orizaba. Lleva esa credencial para acreditar la residencia en el acceso.',
        },
        {
          q: '¿Los niños pagan entrada?',
          a: 'La ficha municipal de Casavegas indica que los niños de hasta 1,20 m entran gratis. Confirma que la regla se aplica a tu visita antes de comprar.',
        },
      ],
    },
    en: {
      h1: 'Prices & Opening Hours of the Dinosaur Park in Orizaba',
      intro:
        'Enter Orizaba Dinosaur Park through Casavegas. The municipal Dinoparque listing gives separate schedules for the regular and holiday seasons.',
      sections: [
        {
          id: 'horarios',
          title: 'Opening hours',
          body: [
            'In the regular season, the park opens Thursday through Sunday from 10:00 to 22:00. During holiday season it opens daily at the same hours.',
            'If you plan to visit Monday through Wednesday, check with Orizaba Tourism that the holiday schedule applies to your date.',
          ],
        },
        {
          id: 'precios',
          title: 'Admission prices',
          body: [
            'Orizaba Tourism lists MXN 150 for visitors from outside Orizaba. Orizaba residents enter free with an Orizaba voter ID.',
            'The published non-resident ticket covers Casavegas, the Museum of Torture, the Dinosaur Park and Parque de las Sonrisas. Ask at the ticket office about any extra activity you plan to do.',
            'The municipal Casavegas guide lists free entry for children up to 1.20 m tall, whether they live in Orizaba or are visiting. Confirm the rule before paying.',
          ],
        },
        {
          id: 'mejor-momento',
          title: 'Best time to visit',
          body: [
            'Afternoon visits are usually cooler and more comfortable; weekdays are less crowded than weekends and holiday bridges.',
            'Arrive early if you go with family on weekends: parking and the interactive areas fill up fast.',
          ],
        },
      ],
      faq: [
        {
          q: 'How much does it cost to enter the Dinosaur Park in Orizaba?',
          a: 'The Dinoparque listing quotes MXN 150 for visitors from outside Orizaba. Confirm the current rate for the date you plan to visit.',
        },
        {
          q: 'Is the park open on Mondays?',
          a: 'During holiday season the park opens from 10:00 to 22:00 on Mondays, Tuesdays and Wednesdays. The regular-season schedule runs Thursday through Sunday.',
        },
        {
          q: 'What does the MXN 150 ticket cover?',
          a: 'The municipal park listing includes Casavegas, the Museum of Torture, the Dinosaur Park and Parque de las Sonrisas. Ask at the ticket office about any extra activity.',
        },
        {
          q: 'Which entrance should I use for the Dinosaur Park?',
          a: 'Enter through Casavegas in the Agrícola Moctezuma neighbourhood of Orizaba. The Dinosaur Park is part of that complex.',
        },
        {
          q: 'What ID do Orizaba residents need?',
          a: 'Orizaba Tourism lists free admission with an Orizaba voter ID. Bring that card to show at the entrance.',
        },
        {
          q: 'Do children need a ticket?',
          a: 'The municipal Casavegas guide lists free admission for children up to 1.20 m tall. Confirm that the rule applies to your visit before buying tickets.',
        },
      ],
    },
    zh: {
      h1: '奥里萨巴恐龙公园的门票与开放时间',
      intro:
        '奥里萨巴恐龙公园（Expo Parque de los Dinosaurios）从卡萨维加斯（Casavegas）进入。市旅游局的恐龙公园专页分别公布了常规和假期时段。',
      sections: [
        {
          id: 'horarios',
          title: '开放时间',
          body: [
            '常规时段为周四至周日 10:00–22:00。假期时段为周一至周日 10:00–22:00。',
            '如果计划周一至周三前往，请先向奥里萨巴市旅游局确认当天是否采用假期时段。',
          ],
        },
        {
          id: 'precios',
          title: '门票价格',
          body: [
            '市旅游局公布的外地游客票价为 150 墨西哥比索。奥里萨巴居民凭本地选民证免费入园。',
            '外地游客的门票包含 Casavegas、刑具博物馆、恐龙公园和笑颜公园。如果想参加额外活动，可在售票处确认适用条件。',
            '市旅游局的 Casavegas 指南写明，身高不超过 1.20 米的儿童可免费入园，适用于本地居民和外地游客。付款前请确认当天适用的规则。',
          ],
        },
        {
          id: 'mejor-momento',
          title: '最佳游览时间',
          body: [
            '下午通常较凉爽舒适；工作日比周末与连假人潮更少。',
            '若周末带家人前往，建议提早到达：停车场与互动区很快就会满。',
          ],
        },
      ],
      faq: [
        {
          q: '奥里萨巴恐龙公园门票多少钱？',
          a: '恐龙公园专页公布的外地游客票价为 150 墨西哥比索。请确认到访当天的票价。',
        },
        {
          q: '公园周一开放吗？',
          a: '假期时段周一、周二和周三均开放，时间为 10:00–22:00。常规时段仅周四至周日开放。',
        },
        {
          q: '150 墨西哥比索的门票包含什么？',
          a: '市旅游局的公园专页列出 Casavegas、刑具博物馆、恐龙公园和笑颜公园。额外活动的条件可向售票处确认。',
        },
        {
          q: '去恐龙公园从哪里入园？',
          a: '从奥里萨巴 Agrícola Moctezuma 社区的卡萨维加斯（Casavegas）入口进入。恐龙公园位于这个园区内。',
        },
        {
          q: '本地居民需要出示什么证件？',
          a: '市旅游局注明，奥里萨巴居民凭本地选民证免费入园，到入口时请出示该证件。',
        },
        {
          q: '儿童需要买票吗？',
          a: '市旅游局的 Casavegas 指南写明，身高不超过 1.20 米的儿童免费。购买其他家庭成员的门票前，可在入口确认当天是否适用。',
        },
      ],
    },
  },

  'como-llegar': {
    es: {
      h1: 'Cómo Llegar al Parque de los Dinosaurios en Orizaba',
      intro:
        'El Expo Parque de los Dinosaurios se encuentra sobre Priv. de Circunvalación, en la colonia Agrícola Moctezuma, al sur de Orizaba, Veracruz. Aquí tienes las formas más comunes de llegar.',
      sections: [
        {
          id: 'desde-aeropuerto',
          title: 'Desde el Aeropuerto de Veracruz (VER)',
          body: [
            'El aeropuerto internacional más cercano es el de Veracruz (Aeropuerto Internacional General Heriberto Jara, código VER), a unas 1.5–2 horas en coche de Orizaba.',
            'Desde el aeropuerto puedes rentar un auto o tomar un autobús interurbano (líneas como ADO) hasta la central de autobuses de Orizaba, y luego un taxi o colectivo al parque.',
          ],
        },
        {
          id: 'desde-cdmx',
          title: 'Desde la Ciudad de México',
          body: [
            'En coche, Orizaba está a unas 2.5–3 horas por la autopista (ruta hacia Veracruz/Córdoba).',
            'En autobús, varias líneas (por ejemplo ADO) conectan la Ciudad de México con la central de autobuses de Orizaba; desde ahí toma un taxi de unos 15–20 minutos al parque.',
          ],
        },
        {
          id: 'transporte-local',
          title: 'Transporte público local',
          body: [
            'Desde el centro de Orizaba puedes tomar un taxi o un colectivo (transporte público) hacia la zona de Circunvalación / Agrícola Moctezuma.',
            'Si viajas ligero, las apps de taxi o los taxis de sitio son la opción más directa para llegar a la entrada.',
          ],
        },
        {
          id: 'en-coche',
          title: 'En coche y estacionamiento',
          body: [
            'Usa el navegador con la dirección «Priv. de Circunvalación, Agrícola Moctezuma, Orizaba» y aparcamiento cerca de la entrada principal (acceso por Casavegas).',
            'Hay zonas públicas de estacionamiento junto a la entrada y sobre la Circunvalación; los fines de semana y festivos se llenan pronto, así que llega fuera de las horas punta.',
          ],
        },
      ],
      faq: [
        {
          q: '¿A qué distancia está el parque del centro de Orizaba?',
          a: 'Está a unos 15–20 minutos en taxi desde el centro, sobre la Circunvalación en la colonia Agrícola Moctezuma.',
        },
        {
          q: '¿El estacionamiento tiene costo?',
          a: 'Suele haber zonas públicas de estacionamiento cerca de la entrada; confirma el costo y disponibilidad en el lugar, ya que varían por temporada.',
        },
        {
          q: '¿Qué taxi o transporte recomiendan desde la central de autobuses?',
          a: 'Desde la central de autobuses de Orizaba, un taxi de sitio o una app de movilidad te deja en la entrada en unos 15–20 minutos.',
        },
        {
          q: '¿Se puede llegar en transporte público sin carro?',
          a: 'Sí. Toma un autobús interurbano a Orizaba y luego taxi o colectivo local hacia la zona de Circunvalación.',
        },
      ],
    },
    en: {
      h1: 'How to Get to the Dinosaur Park in Orizaba',
      intro:
        'Expo Dinosaur Park sits along Priv. de Circunvalación in the Agrícola Moctezuma neighbourhood, south of Orizaba, Veracruz. Here are the most common ways to get there.',
      sections: [
        {
          id: 'desde-aeropuerto',
          title: 'From Veracruz Airport (VER)',
          body: [
            'The nearest major airport is Veracruz International Airport (Aeropuerto Internacional General Heriberto Jara, code VER), about 1.5–2 hours by car from Orizaba.',
            'From the airport you can rent a car or take an intercity bus (e.g. ADO) to Orizaba’s bus terminal, then a taxi or colectivo to the park.',
          ],
        },
        {
          id: 'desde-cdmx',
          title: 'From Mexico City',
          body: [
            'By car, Orizaba is about 2.5–3 hours via the toll highway (towards Veracruz/Córdoba).',
            'By bus, several lines (for example ADO) connect Mexico City with Orizaba’s bus terminal; from there a taxi takes about 15–20 minutes to the park.',
          ],
        },
        {
          id: 'transporte-local',
          title: 'Local public transport',
          body: [
            'From downtown Orizaba you can take a taxi or a colectivo (public transport) towards the Circunvalación / Agrícola Moctezuma area.',
            'If you travel light, ride-hailing apps or sitio taxis are the most direct way to reach the entrance.',
          ],
        },
        {
          id: 'en-coche',
          title: 'By car and parking',
          body: [
            'Use your navigator with the address «Priv. de Circunvalación, Agrícola Moctezuma, Orizaba» and park near the main entrance (Casavegas access).',
            'Public parking areas sit by the entrance and along Circunvalación; they fill up quickly on weekends and holidays, so arrive off-peak.',
          ],
        },
      ],
      faq: [
        {
          q: 'How far is the park from downtown Orizaba?',
          a: 'It is about a 15–20 minute taxi ride from the centre, along Circunvalación in the Agrícola Moctezuma neighbourhood.',
        },
        {
          q: 'Does parking cost money?',
          a: 'There are usually public parking areas near the entrance; confirm cost and availability on site, as they vary by season.',
        },
        {
          q: 'Which taxi or transport do you recommend from the bus terminal?',
          a: 'From Orizaba’s bus terminal, a sitio taxi or ride-hailing app will drop you at the entrance in about 15–20 minutes.',
        },
        {
          q: 'Can I get there by public transport without a car?',
          a: 'Yes. Take an intercity bus to Orizaba, then a local taxi or colectivo towards the Circunvalación area.',
        },
      ],
    },
    zh: {
      h1: '如何前往奥里萨巴恐龙公园',
      intro:
        'Expo 恐龙公园位于韦拉克鲁斯州奥里萨巴市南侧的 Agrícola Moctezuma 区、Circunvalación 私有路上。以下是最常见的到达方式。',
      sections: [
        {
          id: 'desde-aeropuerto',
          title: '从韦拉克鲁斯机场（VER）',
          body: [
            '最近的主要机场是韦拉克鲁斯国际机场（Aeropuerto Internacional General Heriberto Jara，代码 VER），距奥里萨巴约 1.5–2 小时车程。',
            '从机场可租车，或搭乘城际巴士（如 ADO）前往奥里萨巴客运总站，再转乘出租车或 colectivo 前往公园。',
          ],
        },
        {
          id: 'desde-cdmx',
          title: '从墨西哥城',
          body: [
            '自驾经收费公路（往韦拉克鲁斯／科尔多瓦方向），奥里萨巴约 2.5–3 小时车程。',
            '搭乘巴士，多家公司（如 ADO）连接墨西哥城与奥里萨巴客运总站；出站后打车约 15–20 分钟即达公园。',
          ],
        },
        {
          id: 'transporte-local',
          title: '当地公共交通',
          body: [
            '从奥里萨巴市中心可搭乘出租车或 colectivo（公共小巴）前往 Circunvalación／Agrícola Moctezuma 一带。',
            '若行李不多，叫车软件或站点出租车是直达入口最方便的选择。',
          ],
        },
        {
          id: 'en-coche',
          title: '自驾与停车',
          body: [
            '在导航中输入地址「Priv. de Circunvalación, Agrícola Moctezuma, Orizaba」，并停在主入口附近（Casavegas 入口）。',
            '入口旁与 Circunvalación 沿线有公共停车区；周末与假日很快停满，建议避开高峰时段到达。',
          ],
        },
      ],
      faq: [
        {
          q: '公园离奥里萨巴市中心多远？',
          a: '从市中心打车约 15–20 分钟，位于 Agrícola Moctezuma 区的 Circunvalación 一带。',
        },
        {
          q: '停车要收费吗？',
          a: '入口附近通常有公共停车区；费用与 availability 随季节变动，请以现场为准。',
        },
        {
          q: '从客运总站建议搭什么车？',
          a: '从奥里萨巴客运总站，站点出租车或叫车软件约 15–20 分钟即可送达入口。',
        },
        {
          q: '没有车也能靠公共交通到达吗？',
          a: '可以。先搭城际巴士到奥里萨巴，再转乘当地出租车或 colectivo 前往 Circunvalación 一带。',
        },
      ],
    },
  },

  fotos: {
    es: {
      h1: 'Fotos del Parque de los Dinosaurios en Orizaba',
      intro:
        'El Expo Parque de los Dinosaurios es uno de los lugares más fotografiados de Orizaba: modelos a tamaño real, una zona interactiva y mucho espacio al aire libre. Aquí abajo puedes ver la galería y algunos consejos para tus propias fotos.',
      sections: [
        {
          id: 'que-veras',
          title: 'Qué verás en las fotos',
          body: [
            'Los modelos a tamaño real de dinosaurios del Jurásico y el Cretácico: Tyrannosaurus rex, Triceratops, Diplodocus, Spinosaurus y más, con notas educativas junto a cada pieza.',
            'También aparecen la zona interactiva (excavaciones simuladas), las áreas familiares y el entorno del parque sobre la Circunvalación.',
          ],
        },
        {
          id: 'mejor-hora',
          title: 'Mejor hora para fotografiar',
          body: [
            'La luz dorada al amanecer o poco antes del cierre es la más suave y favorece las fotos; evita el mediodía, cuando el sol es fuerte y las sombras duras.',
            'Los días de semana temprano suelen tener menos gente, ideal para fotos generales sin multitudes.',
          ],
        },
        {
          id: 'consejos',
          title: 'Consejos de fotografía',
          body: [
            'Lleva un gran angular para las panorámicas de los modelos grandes y un teleobjetivo para los detalles.',
            'Respeta las reglas del lugar si usas trípode en horas concurridas, y protege tu equipo si hay lluvia por la tarde.',
          ],
        },
      ],
      faq: [
        {
          q: '¿Se puede volar un dron en el parque?',
          a: 'Las reglas sobre drones pueden variar; sigue los avisos vigentes del parque y, de ser necesario, solicita permiso antes de volar.',
        },
        {
          q: '¿Cuáles son los modelos más fotografiados?',
          a: 'El Tyrannosaurus rex, el Triceratops y el Spinosaurus son los favoritos, junto con las escenas de excavación interactiva.',
        },
        {
          q: '¿Las fotos son de libre uso?',
          a: 'Las imágenes de este sitio pertenecen a sus respectivos fotógrafos; para uso comercial o publicación, contacta a los autores originales.',
        },
      ],
    },
    en: {
      h1: 'Photos of the Dinosaur Park in Orizaba',
      intro:
        'Expo Dinosaur Park is one of the most photographed spots in Orizaba: life-size models, an interactive zone and lots of open space. Below you can browse the gallery and find a few tips for your own photos.',
      sections: [
        {
          id: 'que-veras',
          title: 'What you will see in the photos',
          body: [
            'Life-size Jurassic and Cretaceous dinosaur models: Tyrannosaurus rex, Triceratops, Diplodocus, Spinosaurus and more, each with an educational note.',
            'You will also see the interactive zone (simulated digs), the family areas and the park’s setting along Circunvalación.',
          ],
        },
        {
          id: 'mejor-hora',
          title: 'Best time to photograph',
          body: [
            'Golden light at sunrise or just before closing is the softest and most flattering; avoid midday, when the sun is harsh and shadows are strong.',
            'Early on weekdays tends to be less crowded, ideal for crowd-free wide shots.',
          ],
        },
        {
          id: 'consejos',
          title: 'Photography tips',
          body: [
            'Bring a wide lens for big-model panoramas and a telephoto for details.',
            'Respect site rules if you use a tripod at busy times, and protect your gear if afternoon rain comes.',
          ],
        },
      ],
      faq: [
        {
          q: 'Can I fly a drone in the park?',
          a: 'Drone rules may vary; follow the park’s current notices and, if needed, request permission before flying.',
        },
        {
          q: 'Which models are the most photographed?',
          a: 'The Tyrannosaurus rex, Triceratops and Spinosaurus are the favourites, along with the interactive dig scenes.',
        },
        {
          q: 'Are the photos free to use?',
          a: 'Images on this site belong to their respective photographers; for commercial use or publication, contact the original authors.',
        },
      ],
    },
    zh: {
      h1: '奥里萨巴恐龙公园照片',
      intro:
        'Expo 恐龙公园是奥里萨巴最受拍照欢迎的地点之一：真实尺寸的模型、互动体验区与大量开阔空间。下方可浏览相册，并参考一些拍照建议。',
      sections: [
        {
          id: 'que-veras',
          title: '照片中会看到什么',
          body: [
            '侏罗纪与白垩纪真实尺寸的恐龙模型：暴龙、三角龙、雷龙、棘龙等，每件作品旁都有科普说明。',
            '还会看到互动体验区（模拟挖掘）、家庭活动区，以及公园位于 Circunvalación 一带的环境。',
          ],
        },
        {
          id: 'mejor-hora',
          title: '最佳拍摄时间',
          body: [
            '日出或闭园前的黄金光线最柔和、最上镜；请避开正午，此时阳光强烈、阴影生硬。',
            '工作日上午人潮较少，适合拍摄无人干扰的全景。',
          ],
        },
        {
          id: 'consejos',
          title: '拍照建议',
          body: [
            '带广角镜头拍摄大型模型全景，用长焦捕捉细节。',
            '高峰时段使用三脚架请遵守园区规定；若有午后阵雨，请保护好器材。',
          ],
        },
      ],
      faq: [
        {
          q: '可以在公园飞无人机吗？',
          a: '无人机规定可能变动；请遵守园区最新公告，必要时先申请许可再飞行。',
        },
        {
          q: '哪些模型最上镜？',
          a: '暴龙、三角龙与棘龙最受欢迎，互动挖掘场景也很受喜爱。',
        },
        {
          q: '照片可以免费使用吗？',
          a: '本站图片归各自摄影师所有；如需商用或公开发布，请联系原作者。',
        },
      ],
    },
  },

  'visitar-con-ninos': {
    es: {
      h1: 'Visita al Parque de los Dinosaurios con Niños en Orizaba',
      intro:
        'El Expo Parque de los Dinosaurios es una de las opciones familiares más populares de Orizaba. Aquí tienes por qué les encanta a los niños, consejos prácticos y atracciones cercanas para combinar en el mismo día.',
      sections: [
        {
          id: 'por-que',
          title: 'Por qué a los niños les encanta',
          body: [
            'Los modelos a tamaño real despiertan la curiosidad: T. rex, Triceratops y compañía son fáciles de reconocer y emocionan a los más pequeños.',
            'La zona interactiva con excavaciones simuladas y cuestionarios los mantiene entretenidos mientras aprenden sobre la era de los dinosaurios.',
          ],
        },
        {
          id: 'consejos',
          title: 'Consejos para familias',
          body: [
            'Lleva protección solar, agua y toallitas; la mayoría del recorrido es al aire libre y puede llover por la tarde.',
            'Usa ropa y calzado cómodos, y planea descansos en las áreas de sombra. Un paraguas plegable ligero es útil en temporada de lluvias.',
          ],
        },
        {
          id: 'cercanos',
          title: 'Atracciones cercanas para niños',
          body: [
            'Justo al lado está el Parque de las Sonrisas, con áreas de juego con temática de mini ciudad, ideal para los más pequeños.',
            'El Eco parque Cerro de la Escamela, sobre la Circunvalación, ofrece juegos infantiles y senderos; el Teleférico de Orizaba es otra opción panorámica para la familia.',
          ],
        },
        {
          id: 'plan',
          title: 'Plan de medio día en familia',
          body: [
            'Empiecen por los dinosaurios grandes y fáciles de reconocer, prueben la excavación simulada y entrelacen explicaciones breves.',
            'Descansen y merienden en el área de descanso, y cierren con fotos en su modelo favorito antes de ir a jugar al Parque de las Sonrisas.',
          ],
        },
      ],
      faq: [
        {
          q: '¿El parque es apto para niños pequeños?',
          a: 'Sí. El recorrido principal es plano y está pensado para familias; los modelos y la zona interactiva gustan mucho a los niños. Supervisa a los menores cerca de las barreras.',
        },
        {
          q: '¿Se puede llevar coche de bebé?',
          a: 'El circuito principal es accesible y plano, así que los coches de bebé suelen manejarse bien; confirma los caminos accesibles en el lugar.',
        },
        {
          q: '¿Cuánto tiempo conviene dedicarle en familia?',
          a: 'Unas 3–4 horas son suficientes para disfrutar los modelos y la zona interactiva sin prisa; una visita completa con descansos puede llegar a 5–6 horas.',
        },
        {
          q: '¿Hay comida dentro del parque?',
          a: 'Alrededor del parque hay puestos de comida y restaurantes locales; también puedes llevar tu propia agua y snacks donde las reglas del parque lo permitan.',
        },
      ],
    },
    en: {
      h1: 'Visiting the Dinosaur Park with Kids in Orizaba',
      intro:
        'Expo Dinosaur Park is one of the most popular family options in Orizaba. Here is why kids love it, practical tips, and nearby attractions to combine on the same day.',
      sections: [
        {
          id: 'por-que',
          title: 'Why kids love it',
          body: [
            'The life-size models spark curiosity: T. rex, Triceratops and friends are easy to recognise and thrill little ones.',
            'The interactive zone with simulated digs and quizzes keeps them entertained while they learn about the age of dinosaurs.',
          ],
        },
        {
          id: 'consejos',
          title: 'Tips for families',
          body: [
            'Bring sun protection, water and wipes; most of the route is outdoors and afternoon rain is possible.',
            'Wear comfortable clothes and shoes, plan shade breaks, and a light foldable umbrella helps in the rainy season.',
          ],
        },
        {
          id: 'cercanos',
          title: 'Nearby kid-friendly attractions',
          body: [
            'Right next door is Parque de las Sonrisas, with miniature-city themed play areas, ideal for younger children.',
            'Eco parque Cerro de la Escamela, along Circunvalación, has children’s play areas and trails; the Orizaba cable car is another panoramic family option.',
          ],
        },
        {
          id: 'plan',
          title: 'Half-day family plan',
          body: [
            'Start with the big, easy-to-recognise dinosaurs, try the simulated dig, and weave in short explanations.',
            'Rest and snack in the rest area, and finish with photos at a favourite model before heading to play at Parque de las Sonrisas.',
          ],
        },
      ],
      faq: [
        {
          q: 'Is the park suitable for small children?',
          a: 'Yes. The main loop is flat and designed for families; the models and interactive zone are big hits with kids. Supervise children near the barriers.',
        },
        {
          q: 'Can I bring a stroller?',
          a: 'The main loop is accessible and flat, so strollers generally work well; confirm accessible paths on site.',
        },
        {
          q: 'How long should we plan for as a family?',
          a: 'About 3–4 hours is enough to enjoy the models and interactive zone at a relaxed pace; a full visit with breaks can reach 5–6 hours.',
        },
        {
          q: 'Is there food inside the park?',
          a: 'Around the park there are food stalls and local restaurants; you can also bring your own water and snacks where park rules allow.',
        },
      ],
    },
    zh: {
      h1: '带小孩游览奥里萨巴恐龙公园',
      intro:
        'Expo 恐龙公园是奥里萨巴最受欢迎的家庭景点之一。以下说明孩子为何喜欢、实用建议，以及可在同一天顺游的邻近亲子景点。',
      sections: [
        {
          id: 'por-que',
          title: '孩子为何喜欢',
          body: [
            '真实尺寸的模型激发好奇心：暴龙、三角龙等容易辨认，让小朋友兴奋不已。',
            '模拟挖掘与问答等互动体验区，让孩子在玩乐中认识恐龙时代。',
          ],
        },
        {
          id: 'consejos',
          title: '家庭建议',
          body: [
            '请携带防晒、饮水与湿纸巾；大部分步道在户外，午后可能有雨。',
            '穿舒适衣物与鞋子，安排遮荫休息；雨季带一把轻便折叠伞很实用。',
          ],
        },
        {
          id: 'cercanos',
          title: '邻近亲子景点',
          body: [
            '紧邻公园的是笑颜公园（Parque de las Sonrisas），有迷你城市主题的游乐区，适合幼儿。',
            '位于 Circunvalación 沿线的 Cerro de la Escamela 生态公园有儿童游乐设施与步道；奥里萨巴缆车是另一项全家可享的全景观光选择。',
          ],
        },
        {
          id: 'plan',
          title: '半日家庭行程',
          body: [
            '从容易辨认的大型恐龙开始，体验模拟挖掘，并穿插简短的解说。',
            '在休息区吃点心，最后在最喜欢的模型前拍照，再前往笑颜公园游玩。',
          ],
        },
      ],
      faq: [
        {
          q: '公园适合幼儿吗？',
          a: '适合。主步道平坦、专为家庭设计；模型与互动区深受孩子喜爱。请在护栏附近看管好小孩。',
        },
        {
          q: '可以推婴儿车吗？',
          a: '主步道平坦且无障碍，婴儿车通常可行；无障碍路线请以现场为准。',
        },
        {
          q: '全家游览建议预留多久？',
          a: '约 3–4 小时即可从容欣赏模型与互动区；含休息的完整游览可达 5–6 小时。',
        },
        {
          q: '公园内有餐饮吗？',
          a: '公园周边有小吃摊与当地餐厅；在园区规定允许的范围内，也可自备饮水与零食。',
        },
      ],
    },
  },
};
