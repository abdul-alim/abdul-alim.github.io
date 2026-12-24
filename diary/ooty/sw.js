/* The Nilgiri Notebook — offline copies of its own pages and photos.
   This cache is deliberately narrow: it only ever removes "nilgiri-" caches. */
const CACHE = "nilgiri-v2";
const CORE = [
  "./",
  "./index.html",
  "./ooty.css",
  "./data.js",
  "./app.js",
  "./manifest.webmanifest",
  "./favicon.ico",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/maskable-192.png",
  "./icons/maskable-512.png",
  "assets/fonts/newsreader-italic.woff2",
  "assets/fonts/newsreader.woff2",
  "assets/fonts/plex-mono-500.woff2",
  "assets/fonts/plex-mono.woff2",
  "assets/fonts/plex-sans.woff2",
  "assets/plates/elephant.jpg",
  "assets/plates/family1.jpg",
  "assets/plates/family2.jpg",
  "assets/plates/flowers.jpg",
  "assets/plates/groundcover.jpg",
  "assets/plates/kotagiri.jpg",
  "assets/plates/lilies.jpg",
  "assets/plates/lilypads.jpg",
  "assets/plates/needle.jpg",
  "assets/plates/pykara.jpg",
  "assets/plates/rhodo.jpg",
  "assets/plates/succulent.jpg",
  "assets/plates/tea.jpg",
  "assets/plates/town.jpg",
  "assets/plates/train.jpg",
  "assets/plates/waterfall.jpg",
  "assets/plates/wetleaves.jpg",
  "assets/thumbs/elephant.jpg",
  "assets/thumbs/family1.jpg",
  "assets/thumbs/family2.jpg",
  "assets/thumbs/flowers.jpg",
  "assets/thumbs/groundcover.jpg",
  "assets/thumbs/kotagiri.jpg",
  "assets/thumbs/lilies.jpg",
  "assets/thumbs/lilypads.jpg",
  "assets/thumbs/needle.jpg",
  "assets/thumbs/pykara.jpg",
  "assets/thumbs/rhodo.jpg",
  "assets/thumbs/succulent.jpg",
  "assets/thumbs/tea.jpg",
  "assets/thumbs/town.jpg",
  "assets/thumbs/train.jpg",
  "assets/thumbs/waterfall.jpg",
  "assets/thumbs/wetleaves.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.all(CORE.map((url) => cache.add(new Request(url, { cache: "reload" })).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((key) => key.startsWith("nilgiri-") && key !== CACHE).map((key) => caches.delete(key))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (event.data === "skip-waiting") self.skipWaiting();
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put("./index.html", copy));
          }
          return response;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
