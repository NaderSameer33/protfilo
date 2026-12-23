const CACHE_NAME = "nader-portfolio-v3";
const PRECACHE_URLS = [
  "./optimized/me-cutout.webp",
  "./optimized/thimar-home.webp",
  "./optimized/thimar-categories.webp",
  "./optimized/thimar-account.webp",
  "./optimized/euraka-student.webp",
  "./optimized/euraka-teacher.webp",
  "./optimized/euraka-splash.webp",
  "./optimized/etmaen-home.webp",
  "./optimized/etmaen-doctor.webp",
  "./optimized/etmaen-splash.webp",
  "./optimized/waheed-home.webp",
  "./optimized/waheed-products.webp",
  "./optimized/waheed-splash.webp",
  "./optimized/avon-home.webp",
  "./optimized/avon-cart.webp",
  "./optimized/avon-profile.webp",
  "./optimized/cert-growfet.webp",
  "./optimized/cert-flutter-complete.webp",
  "./optimized/cert-bloc-mvvm.webp",
  "./optimized/cert-responsive-ui.webp",
  "./optimized/cert-google-maps.webp",
  "./optimized/cert-payments.webp",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const isStaticAsset =
    /\.(webp|png|jpe?g|svg|woff2?|css|js)$/i.test(url.pathname) ||
    url.pathname.includes("/optimized/") ||
    url.pathname.includes("/assets/");

  if (isStaticAsset) {
    // Cache-First: instant 0ms loads on repeat visits
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        });
      })
    );
    return;
  }

  // Network-First for HTML navigations so code updates arrive immediately
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request))
    );
  }
});
