// Primero la red (para recibir actualizaciones); sin conexión, la copia guardada.
self.addEventListener('install', e => e.waitUntil(caches.open('eq-1').then(c => c.add('/')).then(() => self.skipWaiting())))
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()))
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url)
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open('eq-1').then(x => x.put(e.request, c)) } return r }).catch(() => caches.match(e.request)))
})
