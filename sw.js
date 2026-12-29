/* The Family Field Books — root gateway worker.
   The root URL is now just a doorway to /diary/. This worker keeps that
   doorway working offline, and leaves the field books and Kerala to their
   own workers and caches. */
const CACHE = "kerala-gateway-v32";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.all(["./", "./index.html"].map((url) => cache.add(new Request(url, { cache: "reload" })).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key.startsWith("kerala-") && !key.startsWith("kerala-gateway-") && !key.startsWith("kerala-app-"))
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  /* /diary/ (the shelf + Ooty notebook) and /kerala/ (Volume I) have their own
     workers. Never intercept them here. */
  if (url.pathname.startsWith(new URL("diary/", self.registration.scope).pathname)) return;
  if (url.pathname.startsWith(new URL("kerala/", self.registration.scope).pathname)) return;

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
  }
});
