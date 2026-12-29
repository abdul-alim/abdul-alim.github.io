/* The Family Field Books — the shelf's own offline copy.
   Its scope is /diary/ only. It never touches the Ooty notebook, which has
   its own worker under /diary/ooty/, and it only removes "fieldbooks-" caches. */
const CACHE = "fieldbooks-v3";
const CORE = [
  "./",
  "./index.html",
  "./shelf.css",
  "./shelf.js",
  "./manifest.webmanifest",
  "./favicon.ico",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/maskable-192.png",
  "./icons/maskable-512.png",
  "ooty/assets/fonts/newsreader.woff2",
  "ooty/assets/fonts/newsreader-italic.woff2",
  "ooty/assets/fonts/plex-sans.woff2",
  "ooty/assets/fonts/plex-mono.woff2",
  "ooty/assets/fonts/plex-mono-500.woff2",
  "../kerala/fonts/gloock-latin.woff2",
  "../kerala/photos/plates/05.jpg",
  "ooty/assets/plates/train.jpg"
];
const SCOPE = new URL(self.registration.scope).pathname;
const OOTY = new URL("ooty", self.registration.scope).pathname;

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
      keys.filter((key) => key.startsWith("fieldbooks-") && key !== CACHE).map((key) => caches.delete(key))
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

  /* Ooty is another book with its own notebook worker. Hands off. */
  if (url.pathname === OOTY || url.pathname.startsWith(OOTY + "/")) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(new Request(request, { cache: "reload" }))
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
