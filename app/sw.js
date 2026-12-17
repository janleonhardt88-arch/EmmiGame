// Offline-Unterstützung.
// Jede veröffentlichte Version bekommt einen eigenen Cache mit allen Programmdateien –
// so passen HTML, CSS und JavaScript immer zusammen. __BUILD__ wird beim Veröffentlichen
// (GitHub-Workflow) durch die Versionsnummer ersetzt.
const BUILD = '__BUILD__';
const CACHE = 'emmigame-app-' + BUILD;
// Musik und Sprachdateien bleiben über Versionen hinweg gespeichert.
// Die Zahl erhöhen, wenn vorhandene Audiodateien durch neue ersetzt werden.
const MEDIA = 'emmigame-media-4';

const BOOK = [
  'anchor', 'ballet', 'balloons', 'basket', 'bedsoil', 'bell', 'bench',
  'birdhouse', 'book', 'build-0', 'build-1', 'build-2', 'build-3', 'build-4',
  'build-5', 'bunny', 'bunny-hello', 'bunny-move', 'can', 'carrot', 'carrot-0',
  'carrot-1', 'chest', 'chicken', 'chicken-hello', 'chicken-move', 'climb', 'compass',
  'craft', 'dojo', 'drop', 'earth', 'flower', 'forest', 'garden',
  'gift', 'globe', 'guitar', 'hammer', 'harbor', 'hedgehog', 'hedgehog-hello',
  'hedgehog-move', 'house', 'lamp', 'lock', 'map', 'map-icon', 'music',
  'origami', 'paint', 'place-ballet', 'place-climb', 'place-cottage', 'place-craft', 'place-dojo',
  'place-forest', 'place-garden', 'place-globe', 'place-harbor', 'place-mill', 'place-shop', 'place-stage',
  'pond', 'pumpkin', 'pumpkin-0', 'pumpkin-1', 'pumpkin-2', 'pumpkin-3', 'pumpkin-4',
  'radish', 'radish-0', 'radish-1', 'ring', 'room-balloons', 'room-bed', 'room-cat',
  'room-chair', 'room-clock', 'room-flowers', 'room-kite', 'room-mirror', 'room-piano', 'room-picture',
  'room-plant', 'room-rainbow', 'room-sofa', 'room-teddy', 'room-trophy', 'room-yarn', 'scope',
  'sheep', 'sheep-hello', 'sheep-move', 'shells', 'shop', 'slippers', 'sound',
  'stage', 'star', 'strawberry', 'strawberry-0', 'strawberry-1', 'strawberry-2', 'sunflower',
  'sunflower-0', 'sunflower-1', 'sunflower-2', 'sunflower-3', 'tank', 'tomato', 'tomato-0',
  'tomato-1', 'tomato-2', 'welcome',
].map((id) => `book/${id}.webp`);

const FILES = [
  ...BOOK,
  './', 'index.html', 'manifest.webmanifest', 'css/style.css', 'css/scenes.css', 'css/book.css',
  'js/main.js', 'js/version.js', 'js/art.js', 'js/audio.js', 'js/data.js', 'js/math.js', 'js/state.js',
  'js/core.js', 'js/vocab.js', 'js/words.js', 'js/ui.js', 'js/daily.js', 'js/parents.js', 'js/playtime.js',
  'js/recorder.js', 'js/music.js', 'js/wardrobe.js', 'js/update.js',
  'js/games/garden.js', 'js/games/dojo.js', 'js/games/shop.js', 'js/games/market.js',
  'js/games/stage.js', 'js/games/craft.js', 'js/games/climb.js', 'js/games/ballet.js',
  'js/games/forest.js', 'js/games/house.js', 'js/games/globe.js', 'js/games/quiz.js',
  'js/sachkunde.js', 'js/seefahrt.js', 'js/bastel.js', 'js/games/craft2.js', 'js/worldmap.js', 'js/mapart.js', 'js/piano.js', 'js/games/harbor.js', 'js/erdkunde.js', 'js/house-data.js', 'js/fun.js',
  'voice/index.json',
  'fonts/nunito-latin-600-normal.woff2', 'fonts/nunito-latin-800-normal.woff2',
  'icons/book-192.png', 'icons/book-512.png', 'icons/book-maskable-512.png', 'icons/book-180.png',
];
const isMedia = (url) => /\/(voice|music)\/.+\.mp3$/.test(url);

self.addEventListener('install', (e) => {
  // cache: 'reload' umgeht den Zwischenspeicher des Browsers, damit wirklich die neuen Dateien geholt werden
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== MEDIA).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const url = e.request.url;
  if (e.request.method !== 'GET' || new URL(url).origin !== location.origin) return;
  if (url.includes('/version.json')) return; // Versionsprüfung immer frisch aus dem Netz

  if (isMedia(url)) {
    // Audio wird in Teilen angefragt (Range); wir holen immer die ganze Datei, damit sie in den Cache passt
    e.respondWith(caches.open(MEDIA).then(async (cache) => {
      const hit = await cache.match(url);
      if (hit) return hit;
      const res = await fetch(url);
      if (res.status === 200) cache.put(url, res.clone());
      return res;
    }));
    return;
  }

  // Programmdateien: immer aus dem Cache dieser Version, sonst aus dem Netz
  e.respondWith(caches.open(CACHE).then(async (cache) => (await cache.match(e.request, { ignoreSearch: true })) || fetch(e.request)));
});
