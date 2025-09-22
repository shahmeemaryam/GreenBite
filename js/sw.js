const CACHE_NAME = 'greenbite-v1';
const urlsToCache = [
  './',
  'css/style.css',
  'index.html',
  'recipes.html',
  'calculator.html',
  'contact.html',
  'mindfulness.html',
  'workout.html',
  'favicons/favicon/android-icon-192x192.png',
  'favicons/favicon/favicon-32x32.png',
  'js/main.js',
  'js/calculator.js',
  'js/contact.js',
  'js/mindfulness.js',
  'js/recipes.js',
  'js/workout.js'
];

// Install service worker and cache files
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('Opened cache');
      return cache.addAll(urlsToCache);
    })
  );
});

// Activate service worker and remove old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cache => {
          if (cache !== CACHE_NAME) {
            console.log('Deleting old cache:', cache);
            return caches.delete(cache);
          }
        })
      );
    })
  );
});

// Fetch cached resources
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      // Return cached file or fetch new one
      return response || fetch(event.request);
    })
  );
});
