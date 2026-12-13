var cacheName = "paper-pilot-v1";

var filesToSave = [
  "index.html",
  "getting-started.html",
  "tutorial.html",
  "practice.html",
  "tips.html",
  "style.css",
  "script.js",
  "manifest.json"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(cacheName).then(function (cache) {
      return cache.addAll(filesToSave);
    })
  );
});

self.addEventListener("fetch", function (event) {
  event.respondWith(
    caches.match(event.request).then(function (cached) {
      if (cached) {
        return cached;
      }
      return fetch(event.request);
    })
  );
});