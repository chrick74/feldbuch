// Feldbuch – Offline-Cache. Bei Änderungen an der App die Versionsnummer erhöhen.
const C = 'feldbuch-v11';
const TILES = 'feldbuch-kacheln';
const TILE_HOSTS = ['tile.openstreetmap.org', 'sgx.geodatenzentrum.de', 'www.wms.nrw.de'];
const FILES = ['./', './index.html', './parser.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './leaflet.js', './leaflet.css'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C && k !== TILES).map(k => caches.delete(k)))));
  self.clients.claim();
});
// Sofort aus dem Cache antworten (funktioniert ohne Netz), im Hintergrund aktualisieren.
// Kartenkacheln: einmal angesehene Gebiete bleiben offline verfügbar (max. ca. 3000 Kacheln)
async function tile(req) {
  const c = await caches.open(TILES);
  const hit = await c.match(req);
  if (hit) return hit;
  try {
    const r = await fetch(req);
    if (r.ok || r.type === 'opaque') {
      await c.put(req, r.clone());
      const keys = await c.keys();
      if (keys.length > 3000) for (const k of keys.slice(0, keys.length - 3000)) await c.delete(k);
    }
    return r;
  } catch (e) { return hit || Response.error(); }
}
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (TILE_HOSTS.includes(new URL(e.request.url).hostname)) { e.respondWith(tile(e.request)); return; }
  e.respondWith(caches.open(C).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
