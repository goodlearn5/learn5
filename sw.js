// StudyHub PWA Service Worker (雙池分層快取：資產 Cache-First、題庫/筆記 JSON 獨立池 Stale-While-Revalidate、HTML Network-First、API 透傳)
const CACHE_NAME = 'studyhub-static-v3';
const DATA_CACHE_NAME = 'studyhub-data-v4';
const MAX_CACHE_ENTRIES = 360;
const MAX_DATA_ENTRIES = 90;
const ACTIVE_CACHES = new Set([CACHE_NAME, DATA_CACHE_NAME]);

self.addEventListener('install', () => {});

self.addEventListener('message', (event) => {
  if (event?.data?.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => !ACTIVE_CACHES.has(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function putWithLimit(request, response, cacheName = CACHE_NAME, maxEntries = MAX_CACHE_ENTRIES) {
  if (!response || !response.ok || response.type !== 'basic') return;
  try {
    const cache = await caches.open(cacheName);
    const keys = await cache.keys();
    while (keys.length >= maxEntries) {
      const oldest = keys.shift();
      if (!oldest) break;
      await cache.delete(oldest);
    }
    await cache.put(request, response);
  } catch (_) {}
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  let url;
  try {
    url = new URL(request.url);
  } catch (_) {
    return;
  }

  // 跨網域請求（Google/LINE/Worker/Fonts）與 API、離線快照一律透傳，避免污染快取
  if (url.origin !== self.location.origin) return;
  if (url.pathname.includes('/api/') || url.pathname.endsWith('/fallback-snapshot.json')) return;

  // 同源靜態題庫與單元筆記 JSON (/data/*.json)：獨立 DATA_CACHE_NAME Stale-While-Revalidate，避免擠掉 KaTeX 字型與核心 JS
  if (url.pathname.includes('/data/') && url.pathname.endsWith('.json')) {
    event.respondWith(
      caches.open(DATA_CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(request);
        const networkPromise = fetch(request)
          .then(async (networkRes) => {
            if (networkRes && networkRes.ok) {
              await putWithLimit(request, networkRes.clone(), DATA_CACHE_NAME, MAX_DATA_ENTRIES);
            }
            return networkRes;
          })
          .catch(() => null);
        if (cached) {
          event.waitUntil(networkPromise);
          return cached;
        }
        const net = await networkPromise;
        return net || Response.error();
      })
    );
    return;
  }

  // 同源帶雜湊靜態資源 (/assets/*)：Cache-First + 近似 LRU，離線快取未命中絕不拋出未處理拒絕
  if (url.pathname.includes('/assets/')) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) {
          event.waitUntil(
            (async () => {
              try {
                const clone = cached.clone();
                await cache.delete(request);
                await cache.put(request, clone);
              } catch (_) {}
            })()
          );
          return cached;
        }
        try {
          const networkRes = await fetch(request);
          if (networkRes && networkRes.ok) {
            event.waitUntil(putWithLimit(request, networkRes.clone()));
          }
          return networkRes;
        } catch (_) {
          return Response.error();
        }
      }).catch(() => Response.error())
    );
    return;
  }

  // 同源導航請求 (HTML)：Network-First with Offline Fallback（同步快取固定殼鍵 ./index.html）
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((networkRes) => {
          if (networkRes && networkRes.ok) {
            event.waitUntil(
              Promise.all([
                putWithLimit(request, networkRes.clone()),
                putWithLimit('./index.html', networkRes.clone())
              ])
            );
          }
          return networkRes;
        })
        .catch(async () => {
          const cache = await caches.open(CACHE_NAME);
          return (
            (await cache.match(request, { ignoreSearch: true })) ||
            (await cache.match('./index.html')) ||
            (await cache.match('./')) ||
            Response.error()
          );
        })
    );
  }
});
