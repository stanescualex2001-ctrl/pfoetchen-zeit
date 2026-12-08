// Macht das Spiel offline spielbar. Mit Netz wird immer die neueste Version geladen.
const CACHE = "pfoetchen-v13";
const FILES = ["./", "index.html", "style.css", "dog.js", "game.js", "extra.js", "brain.js", "places.js", "world.js", "walk.js", "more.js", "pets.js", "brazil.js", "manifest.webmanifest", "icon-192.png", "icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request, { cache:"no-cache" })      // sofort die neue Version
      .then(r => {
        const copy = r.clone();
        if (r.ok) caches.open(CACHE).then(c => c.put(e.request, copy));
        return r;
      })
      .catch(() => caches.match(e.request))
  );
});
