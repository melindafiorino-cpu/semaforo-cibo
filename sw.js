// Service worker: salva l'app nel telefono per farla aprire anche offline.
// Quando aggiorni un file, cambia il numero di versione qui sotto (v1 -> v2).
const CACHE = "semaforo-v2";
const FILES = ["./", "./index.html", "./app.js", "./config.js", "./foods.js",
               "./manifest.json", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  // Open Food Facts: sempre dalla rete (dati aggiornati)
  if (url.hostname.includes("openfoodfacts")) return;
  // File dell'app e librerie: prima dalla cache, altrimenti dalla rete
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
      if (res.ok && (url.origin === location.origin || url.hostname === "cdn.jsdelivr.net")) {
        const copia = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copia));
      }
      return res;
    }))
  );
});
