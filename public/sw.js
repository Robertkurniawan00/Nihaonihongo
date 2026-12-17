const CACHE_NAME = "nihaonihongo-v3";
const MAX_CACHED_ASSETS = 140;
const STATIC_ASSETS = ["/", "/manifest.json", "/app-icon.svg", "/favicon-32x32.png", "/apple-touch-icon.png"];

async function trimAssetCache() {
  try {
    const cache = await caches.open(CACHE_NAME);
    const keys = await cache.keys();
    if (keys.length <= MAX_CACHED_ASSETS) return;
    const removable = keys.filter((k) => {
      const path = new URL(k.url).pathname;
      return !STATIC_ASSETS.includes(path);
    });
    const excess = keys.length - MAX_CACHED_ASSETS;
    for (let i = 0; i < Math.min(excess, removable.length); i += 1) {
      await cache.delete(removable[i]);
    }
  } catch {
    // ignore cache cleanup failures
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(STATIC_ASSETS))
      .catch(() => undefined)
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => trimAssetCache())
      .catch(() => undefined)
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (url.pathname.startsWith("/api/")) {
    event.respondWith(fetch(req));
    return;
  }

  // Network-First with cache fallback for HTML, JS, CSS, and SPA routes so offline PWA stays functional
  if (
    req.mode === "navigate" ||
    url.pathname === "/" ||
    url.pathname.endsWith(".html") ||
    url.pathname.endsWith(".js") ||
    url.pathname.endsWith(".css")
  ) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches
              .open(CACHE_NAME)
              .then((cache) => cache.put(req, copy))
              .then(() => trimAssetCache())
              .catch(() => undefined);
          }
          return res;
        })
        .catch(() =>
          caches.match(req).then((cached) => cached || (req.mode === "navigate" ? caches.match("/") : undefined))
        )
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => cached || fetch(req))
  );
});
