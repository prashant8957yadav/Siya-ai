self.addEventListener('install', function (e) {
  self.skipWaiting();
});

self.addEventListener('activate', function (e) {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function (e) {
  e.respondWith(
    fetch(e.request).catch(function () {
      return new Response('SIYA offline है। इंटरनेट चालू करो।', {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    })
  );
});
