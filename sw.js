/* يعرض صفحة «لا يوجد إنترنت» داخل التطبيق فقط. لا يخزن صفحات الموقع، فيصل كل تعديل إلى الجميع مباشرة */
const C = 'offline-1';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.add('/offline.html'))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).catch(() => caches.match('/offline.html'))); });
