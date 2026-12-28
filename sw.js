// sw.js - Misaki-app v2.4.0 離線快取 Service Worker（全相對路徑，支援 GitHub Pages）
const CACHE_NAME = 'misaki-app-cache-v2.4.0';

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './brain.js?v=2.4.0',
  './locations.js?v=2.4.0',
  './free_scenes.js?v=2.4.0',
  './free_scenes_vocab_patch.js?v=2.4.0',
  './free_scenes_voice_matcher.js?v=2.4.0',
  './vocab_extra.js?v=2.4.0',
  './vocab_batch_2.js?v=2.4.0',
  './vocab_batch_3.js?v=2.4.0',
  './vocab_batch_4.js?v=2.4.0',
  './vocab_batch_5.js?v=2.4.0',
  './vocab_batch_6.js?v=2.4.0',
  './vocab_batch_7.js?v=2.4.0',
  './vocab_batch_8.js?v=2.4.0',
  './vocab_batch_9.js?v=2.4.0',
  './app.js?v=2.4.0',
  './news.json'
];

const OPTIONAL_MEDIA_ASSETS = [
  './char_closed.png?v=2.4.0',
  './char_open.png?v=2.4.0',
  './char_happy.png?v=2.4.0',
  './char_sad.png?v=2.4.0',
  './char_angry.png?v=2.4.0',
  './char_expectant.png?v=2.4.0',
  './char_surprised.png?v=2.4.0',
  './char_happy_open.png?v=2.4.0',
  './char_sad_open.png?v=2.4.0',
  './char_angry_open.png?v=2.4.0',
  './char_expectant_open.png?v=2.4.0',
  './char_surprised_open.png?v=2.4.0',
  './bg_1.jpg?v=2.4.0',
  './bg_2.jpg?v=2.4.0',
  './bg_3.jpg?v=2.4.0',
  './bg_4.jpg?v=2.4.0',
  './bg_5.jpg?v=2.4.0',
  './bg_6.jpg?v=2.4.0',
  './bg_7.jpg?v=2.4.0',
  './bg_8.jpg?v=2.4.0',
  './bg_9.jpg?v=2.4.0',
  './bg_10.jpg?v=2.4.0',
  './bg_11.jpg?v=2.4.0',
  './bg_12.jpg?v=2.4.0',
  './bg_1_evening.jpg?v=2.4.0',
  './bg_2_evening.jpg?v=2.4.0',
  './bg_3_evening.jpg?v=2.4.0',
  './bg_4_evening.jpg?v=2.4.0',
  './bg_5_evening.jpg?v=2.4.0',
  './bg_6_evening.jpg?v=2.4.0',
  './bg_7_evening.jpg?v=2.4.0',
  './bg_8_evening.jpg?v=2.4.0',
  './bg_9_evening.jpg?v=2.4.0',
  './bg_10_evening.jpg?v=2.4.0',
  './bg_11_evening.jpg?v=2.4.0',
  './bg_12_evening.jpg?v=2.4.0',
  './bg_16_evening.jpg?v=2.4.0',
  './bg_16_dusk.jpg?v=2.4.0',
  './bg_15_evening.jpg?v=2.4.0',
  './bg_15_dusk.jpg?v=2.4.0',
  './bg_14_evening.jpg?v=2.4.0',
  './bg_14_dusk.jpg?v=2.4.0',
  './bg_13_evening.jpg?v=2.4.0',
  './bg_13_dusk.jpg?v=2.4.0',
  './bg_free_unagi.jpg?v=2.4.0',
  './bg_free_sushi.jpg?v=2.4.0',
  './bg_free_ramen.jpg?v=2.4.0',
  './bg_free_apparel.jpg?v=2.4.0',
  './bg_free_shoe.jpg?v=2.4.0',
  './bg_free_souvenir.jpg?v=2.4.0',
  './bg_free_electronics.jpg?v=2.4.0',
  './bg_free_anime.jpg?v=2.4.0',
  './bg_13.jpg?v=2.4.0',
  './bg_14.jpg?v=2.4.0',
  './bg_15.jpg?v=2.4.0',
  './bg_16.jpg?v=2.4.0',
  './story_bus_1.jpg?v=2.4.0',
  './story_bus_2.jpg?v=2.4.0',
  './story_nex_1.jpg?v=2.4.0',
  './story_nex_2.jpg?v=2.4.0',
  './story_aquarium_1.jpg?v=2.4.0',
  './story_aquarium_2.jpg?v=2.4.0',
  './story_aquarium_3.jpg?v=2.4.0',
  './bg_4_night.jpg?v=2.4.0',
  './story_koban_a.jpg?v=2.4.0',
  './story_koban_b.jpg?v=2.4.0',
  './story_workshop_cat.jpg?v=2.4.0',
  './story_workshop_flower.jpg?v=2.4.0',
  './story_workshop_matcha.jpg?v=2.4.0',
  './story_workshop_takeout.jpg?v=2.4.0',
  './okami_closed.png?v=2.4.0',
  './okami_open.png?v=2.4.0',
  './story_izakaya_sauce.jpg?v=2.4.0',
  './assets/quests/cafe_rain_quest_v1/story_cafe_queue.jpg?v=2.4.0',
  './assets/quests/cafe_rain_quest_v1/staff_closed.jpg?v=2.4.0',
  './assets/quests/cafe_rain_quest_v1/staff_open.jpg?v=2.4.0',
  './assets/quests/cafe_rain_quest_v1/cg_01_coffee_spill_hit.jpg?v=2.4.0',
  './assets/quests/cafe_rain_quest_v1/cg_02_coffee_spill_sad.jpg?v=2.4.0',
  './assets/quests/cafe_rain_quest_v1/cg_03_rain_run_smile.jpg?v=2.4.0',
  './assets/quests/cafe_rain_quest_v1/cg_04_rain_run_back.jpg?v=2.4.0',
  './assets/quests/cafe_rain_quest_v1/cg_05_sickbed_medicine.jpg?v=2.4.0',
  './assets/quests/cafe_rain_quest_v1/cg_06_door_203_pov.jpg?v=2.4.0'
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
