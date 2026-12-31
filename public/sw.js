/* Service Worker - Expo Parque de los Dinosaurios (static site PWA) */
const CACHE = 'parque-dinosaurios-orizaba-v1';
const CORE_PAGES = ['/', '/zh/', '/en/', '/es/'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      // 预缓存各语言首页（best-effort，个别失败不影响注册）
      await Promise.allSettled(
        CORE_PAGES.map((url) => cache.add(url))
      );
      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) {
    return cached;
  }
  try {
    const response = await fetch(request);
    if (response && response.status === 200) {
      const cache = await caches.open(CACHE);
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    return Response.error();
  }
}

async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    const response = await fetch(request);
    if (response && response.status === 200) {
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    const cached = await cache.match(request);
    if (cached) {
      return cached;
    }
    // 离线兜底：任何语言首页
    const fallback = await cache.match('/es/');
    if (fallback) {
      return fallback;
    }
    return Response.error();
  }
}

const MAP_OFFLINE = {
  es: {
    title: 'Mapa de Orizaba sin conexión',
    message: 'Cuando recuperes la conexión, podrás volver a la página de inicio o abrir el mapa de nuevo.',
    home: 'Ir a la guía del Dinoparque',
  },
  en: {
    title: 'Orizaba map unavailable offline',
    message: 'Once you’re back online, you can return to the home page or reopen the map.',
    home: 'Go to the Dinosaur Park guide',
  },
  zh: {
    title: '离线时无法打开奥里萨巴地图',
    message: '恢复网络连接后，你可以返回网站首页或重新打开地图。',
    home: '前往恐龙公园攻略',
  },
};

const MAP_LOCALE_BY_PATH = new Map(
  Object.keys(MAP_OFFLINE).flatMap((locale) => {
    const path = `/${locale}/orizaba-travel-map`;
    return ['', '/', '.html', '/index.html'].map((suffix) => [path + suffix, locale]);
  })
);

async function fetchTravelMap(request, locale) {
  try {
    return await fetch(request, { cache: 'no-store' });
  } catch {
    const { title, message, home } = MAP_OFFLINE[locale];
    const html = `<!doctype html>
<html lang="${locale}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>${title}</title>
</head>
<body>
  <main>
    <h1>${title}</h1>
    <p>${message}</p>
    <a href="/${locale}">${home}</a>
  </main>
</body>
</html>`;
    return new Response(html, {
      status: 503,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Content-Language': locale,
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex',
      },
    });
  }
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  const mapLocale = MAP_LOCALE_BY_PATH.get(url.pathname);
  if (mapLocale) {
    if (request.method === 'GET' && url.origin === self.location.origin) {
      event.respondWith(fetchTravelMap(request, mapLocale));
    }
    return;
  }

  if (request.method !== 'GET' || !request.url.startsWith(self.location.origin)) {
    return;
  }

  // 页面导航：网络优先，离线回退缓存
  if (request.mode === 'navigate') {
    event.respondWith(networkFirst(request));
    return;
  }

  // 静态资源（css/js/图片等）：缓存优先 + 后台更新
  event.respondWith(cacheFirst(request));
});
