const SHELL_CACHE = "nihaonihongo-shell-v4";
const RUNTIME_CACHE = "nihaonihongo-runtime-v4";
const MAX_RUNTIME_ENTRIES = 120;
const STATIC_ASSETS = [
  "/",
  "/manifest.json",
  "/app-icon.svg",
  "/favicon-32x32.png",
  "/apple-touch-icon.png",
];

async function trimRuntimeCache() {
  try {
    const cache = await caches.open(RUNTIME_CACHE);
    const keys = await cache.keys();
    if (keys.length <= MAX_RUNTIME_ENTRIES) return;
    const excess = keys.length - MAX_RUNTIME_ENTRIES;
    for (let i = 0; i < excess; i += 1) {
      await cache.delete(keys[i]);
    }
  } catch {
    // ignore cache cleanup failures
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.addAll(STATIC_ASSETS))
      .catch(() => undefined)
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k !== SHELL_CACHE && k !== RUNTIME_CACHE)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => trimRuntimeCache())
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

  // Persistent app-shell icons/manifest stay separate from runtime chunks
  if (STATIC_ASSETS.includes(url.pathname)) {
    event.respondWith(
      caches.open(SHELL_CACHE).then((shell) =>
        shell.match(req).then((cached) => {
          const network = fetch(req)
            .then((res) => {
              if (res && res.ok) shell.put(req, res.clone()).catch(() => undefined);
              return res;
            })
            .catch(() => cached);
          return cached || network;
        })
      )
    );
    return;
  }

  // Network-First for HTML, JS, CSS runtime chunks with bounded runtime cache
  if (
    req.mode === "navigate" ||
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
              .open(RUNTIME_CACHE)
              .then((cache) => cache.put(req, copy))
              .then(() => trimRuntimeCache())
              .catch(() => undefined);
          }
          return res;
        })
        .catch(() =>
          caches.match(req).then(
            (cached) =>
              cached ||
              (req.mode === "navigate"
                ? caches.open(SHELL_CACHE).then((s) => s.match("/"))
                : undefined)
          )
        )
    );
    return;
  }

  event.respondWith(caches.match(req).then((cached) => cached || fetch(req)));
});
