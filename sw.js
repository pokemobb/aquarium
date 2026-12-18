const C = 'tank-4321a1462c', FILES = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "sounds/bubbles.mp3", "sounds/filter.mp3", "sounds/rain.mp3", "sounds/river.mp3", "sounds/stonyriver.mp3", "sounds/swale.mp3", "sounds/trickle.mp3", "sounds/waterfall.mp3"];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(K => Promise.all(K.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// the page first from the web when there is one (so updates arrive), else from the phone; sounds and icons from the phone
self.addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const page = e.request.mode === 'navigate' || u.pathname.endsWith('/index.html');
  if (page) e.respondWith(fetch(e.request).then(r => { const k = r.clone(); caches.open(C).then(c => c.put('index.html', k)); return r; }).catch(() => caches.match('index.html')));
  else e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });
