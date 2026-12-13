// sw.js - Misaki-app v2.0.8 離線快取 Service Worker（全相對路徑，支援 GitHub Pages）
const CACHE_NAME = 'misaki-app-cache-v2.0.8';

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './brain.js?v=2.0.8',
  './locations.js?v=2.0.8',
  './vocab_extra.js?v=2.0.8',
  './vocab_batch_2.js?v=2.0.8',
  './vocab_batch_3.js?v=2.0.8',
  './vocab_batch_4.js?v=2.0.8',
  './vocab_batch_5.js?v=2.0.8',
  './vocab_batch_6.js?v=2.0.8',
  './vocab_batch_7.js?v=2.0.8',
  './vocab_batch_8.js?v=2.0.8',
  './vocab_batch_9.js?v=2.0.8',
  './app.js?v=2.0.8',
  './news.json'
];

const OPTIONAL_MEDIA_ASSETS = [
  './char_closed.png?v=2.0.8',
  './char_open.png?v=2.0.8',
  './char_happy.png?v=2.0.8',
  './char_sad.png?v=2.0.8',
  './char_angry.png?v=2.0.8',
  './char_expectant.png?v=2.0.8',
  './char_surprised.png?v=2.0.8',
  './bg_1.jpg?v=2.0.8',
  './bg_2.jpg?v=2.0.8',
  './bg_3.jpg?v=2.0.8',
  './bg_4.jpg?v=2.0.8',
  './bg_5.jpg?v=2.0.8',
  './bg_6.jpg?v=2.0.8',
  './bg_7.jpg?v=2.0.8',
  './bg_8.jpg?v=2.0.8',
  './bg_9.jpg?v=2.0.8',
  './bg_10.jpg?v=2.0.8',
  './bg_11.jpg?v=2.0.8',
  './bg_12.jpg?v=2.0.8',
  './story_bus_1.jpg?v=2.0.8',
  './story_bus_2.jpg?v=2.0.8',
  './story_nex_1.jpg?v=2.0.8',
  './story_nex_2.jpg?v=2.0.8'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(CORE_ASSETS);
      // 媒體圖片逐張嘗試快取，避免個別檔案缺失導致整體安裝失敗
      await Promise.allSettled(
        OPTIONAL_MEDIA_ASSETS.map((url) =>
          fetch(url).then((res) => {
            if (res && res.ok) return cache.put(url, res);
          }).catch(() => {})
        )
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) return caches.delete(key);
        })
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // 外部 AI API 請求不走快取，直接連線
  if (url.origin !== self.location.origin) return;

  // news.json 採用 Network-First（有網抓最新新聞，斷網退回快取）
  if (url.pathname.endsWith('news.json')) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  // 其餘靜態資源採用 Cache-First ＋ 背景更新（Stale-While-Revalidate）
  event.respondWith(
    caches.match(req, { ignoreSearch: false }).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => null);

      return cached || networkFetch || caches.match(req, { ignoreSearch: true });
    })
  );
});
