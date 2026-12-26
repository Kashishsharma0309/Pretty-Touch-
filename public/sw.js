/* Keeps the app quick to reopen and usable on a weak connection. */
const APP = 'pt-app-1', PHOTOS = 'pt-photos-1', MAX_PHOTOS = 160;

self.addEventListener('install', e => { e.waitUntil(caches.open(APP).then(c => c.add('/')).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== APP && k !== PHOTOS).map(k => caches.delete(k)))).then(() => self.clients.claim())); });

async function keep(name, req, max) {
  const cache = await caches.open(name), hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) {
    await cache.put(req, res.clone());
    if (max) { const keys = await cache.keys(); if (keys.length > max) await cache.delete(keys[0]); }
  }
  return res;
}

self.addEventListener('fetch', e => {
  const { request } = e, url = new URL(request.url);
  if (request.method !== 'GET') return;
  if (request.mode === 'navigate') {
    e.respondWith(fetch(request).then(res => { if (res.ok) { const copy = res.clone(); caches.open(APP).then(c => c.put('/', copy)); } return res; }).catch(() => caches.match('/')));
  } else if (url.origin === location.origin && url.pathname.startsWith('/assets/')) {
    e.respondWith(keep(APP, request));
  } else if (url.hostname === 'images.unsplash.com') {
    /* Ask with CORS so the reply can be read by the cut-out tool and stored safely. */
    e.respondWith(keep(PHOTOS, new Request(request.url, { mode: 'cors', credentials: 'omit' }), MAX_PHOTOS));
  }
});
