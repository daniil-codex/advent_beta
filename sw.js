const CACHE_NAME = 'advent-v3';

const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './manifest.json',
  './image/elka.png',
  
  './js/core.js',
  './js/data.js',
  './js/shell.js',
  './js/helpers.js',
  './js/registry.js',
  './js/app.js',

  './js/games/balls.js',
  './js/games/bells.js',
  './js/games/cipher.js',
  './js/games/cross.js',
  './js/games/fake.js',
  './js/games/final.js',
  './js/games/flow.js',
  './js/games/garland.js',
  './js/games/hanoi.js',
  './js/games/ice.js',
  './js/games/lights.js',
  './js/games/magic.js',
  './js/games/match.js',
  './js/games/memory.js',
  './js/games/mail.js',
  './js/games/icebridges.js',
  './js/games/factory.js',
  './js/games/merge.js',
  './js/games/mines.js',
  './js/games/nono.js',
  './js/games/paint.js',
  './js/games/picture.js',
  './js/games/pour.js',
  './js/games/route.js',
  './js/games/rush.js',
  './js/games/safe.js',
  './js/games/safe2.js',
  './js/games/slide.js',
  './js/games/sokoban.js',
  './js/games/sudoku.js',
  './js/games/tetris.js',
  './js/games/window.js',
  './js/games/word.js',
  './js/games/words.js'
];

self.addEventListener('install', (e) => {
  self.skipWaiting(); 
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('Кэширование файлов приложения...');
      return cache.addAll(ASSETS);
    })
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;

  e.respondWith(
    caches.match(e.request).then((cached) => {
      if (cached) {
        return cached;
      }
      
      return fetch(e.request).then((resp) => {
        if (resp && resp.status === 200 && resp.type === 'basic') {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(e.request, clone);
          });
        }
        return resp;
      }).catch(() => {
      });
    })
  );
});
