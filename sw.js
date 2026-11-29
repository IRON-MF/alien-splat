/*
  This little helper saves the game onto the iPad.

  The first time you open the game from the internet, it stores
  a copy of the files. After that, the home-screen icon can open
  the game even if the Wi-Fi is off.

  It only saves this game. It does not watch you or send anything away.
*/

// Every name starts with ./ so the saved files stay in this folder.
// That matters on GitHub Pages, where the game is at /alien-splat/.
const CACHE = 'slimy-alien-splat-v2';

const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (box) {
      return box.addAll(FILES);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (key) { return key !== CACHE; })
          .map(function (key) { return caches.delete(key); })
      );
    })
  );
  self.clients.claim();
});

// If we already saved a file, use that copy.
self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then(function (saved) {
      if (saved) return saved;
      return fetch(event.request);
    })
  );
});
