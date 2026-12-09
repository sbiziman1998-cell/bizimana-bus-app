// Durban Bus Schedules: keeps the app working with no data.
// The app and timetables are saved on the phone; map squares are saved as you look at them.
const VERSION = 'v1';
const APP = 'bizimana-app-' + VERSION, LIBS = 'bizimana-libs', TILES = 'bizimana-tiles';
const CORE = ['./', './index.html', './routes.json', './manifest.json', './icon-192.png', './icon-512.png'];
const MAX_TILES = 4000;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(APP).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('bizimana-app-') && k !== APP).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

const isTile = u => /tile\.openstreetmap\.org|basemaps\.cartocdn\.com/.test(u.hostname);
const isLib = u => /cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com/.test(u.hostname);

async function trimTiles(){
  const c = await caches.open(TILES), keys = await c.keys();
  for (let i = 0; i < keys.length - MAX_TILES; i++) await c.delete(keys[i]);
}
// saved copy first, then the internet (for map squares and libraries, which don't change)
async function savedFirst(req, name){
  const hit = await caches.match(req); if (hit) return hit;
  const res = await fetch(req);
  if (res && (res.ok || res.type === 'opaque')) { const c = await caches.open(name); c.put(req, res.clone()); if (name === TILES && Math.random() < 0.05) trimTiles(); }
  return res;
}
// the internet first so updates arrive, the saved copy when there's no data
async function freshFirst(req){
  try {
    const res = await fetch(req);
    if (res && res.ok) { const c = await caches.open(APP); c.put(req, res.clone()); }
    return res;
  } catch (err) {
    const hit = await caches.match(req, {ignoreSearch: true}) || (req.mode === 'navigate' ? await caches.match('./index.html') : null);
    if (hit) return hit; throw err;
  }
}
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (isTile(u)) e.respondWith(savedFirst(req, TILES));
  else if (isLib(u)) e.respondWith(savedFirst(req, LIBS));
  else if (u.origin === location.origin) e.respondWith(freshFirst(req));
});
