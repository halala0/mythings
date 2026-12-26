const CACHE_NAME = 'mythings-app-v4.2.0'
const CORE_ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/collection.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './0.png',
  './1.png',
  './2.png',
  './3.png',
  './4.png',
  './5.png',
  './6.png',
  './7.png'
]

self.addEventListener('install', event => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then(cache => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  )
})

self.addEventListener('activate', event => {
  event.waitUntil(
    caches
      .keys()
      .then(keys =>
        Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', event => {
  const req = event.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  if (url.origin !== self.location.origin) return
  if (
    url.pathname.startsWith('/health') ||
    url.pathname.startsWith('/status') ||
    url.pathname.startsWith('/sync') ||
    url.pathname.endsWith('session.js')
  ) {
    return
  }

  event.respondWith(
    fetch(req)
      .then(res => {
        if (res && res.status === 200) {
          const clone = res.clone()
          caches.open(CACHE_NAME).then(cache => cache.put(req, clone)).catch(() => {})
        }
        return res
      })
      .catch(() => caches.match(req).then(cached => cached || caches.match('./index.html')))
  )
})

self.addEventListener('notificationclick', event => {
  event.notification.close()
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clients => {
      for (const client of clients) {
        if ('focus' in client) return client.focus()
      }
      if (self.clients.openWindow) return self.clients.openWindow('./index.html')
    })
  )
})
