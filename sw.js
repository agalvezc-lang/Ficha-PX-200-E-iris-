const CACHE_NAME = 'ficha-vespa-v1';
const APP_SHELL = [
  './',
  './index.html',
  './p200e-dn-ficha-1.html',
  './px200e-iris-ficha-5.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './splash.jpg'
];

self.addEventListener('install', function(event){
  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache){
      return cache.addAll(APP_SHELL);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', function(event){
  event.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(
        keys.filter(function(k){ return k !== CACHE_NAME; })
            .map(function(k){ return caches.delete(k); })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', function(event){
  event.respondWith(
    caches.match(event.request).then(function(cached){
      if (cached) return cached;
      return fetch(event.request).then(function(response){
        if (response && response.status === 200 && event.request.method === 'GET'){
          var responseClone = response.clone();
          caches.open(CACHE_NAME).then(function(cache){
            cache.put(event.request, responseClone);
          });
        }
        return response;
      }).catch(function(){
        if (event.request.mode === 'navigate') return caches.match('./index.html');
      });
    })
  );
});
