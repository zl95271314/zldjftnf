const CACHE_NAME = "game-lib-cache-v1";
const SKIP_HOST = ["pan.xunlei.com", "pan.quark.cn", "pan.baidu.com", "abacus.jasoncameron.dev"];

self.addEventListener("install", (e) => {
  self.skipWaiting();
});
self.addEventListener("activate", (e) => {
  e.waitUntil(clients.claim());
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);

  if (req.method !== "GET" || SKIP_HOST.some(h => req.url.includes(h))) {
    return;
  }

  if (url.pathname.endsWith(".html") || url.pathname === "/") {
    e.respondWith(
      fetch(req)
        .then(netRes => {
          if (netRes.ok) {
            caches.open(CACHE_NAME).then(c => c.put(req, netRes.clone()));
          }
          return netRes;
        })
        .catch(() => caches.match(req))
    );
  } else {
    e.respondWith(
      caches.match(req).then(async cached => {
        if (cached) return cached;
        const res = await fetch(req);
        if (res.ok) {
          caches.open(CACHE_NAME).then(c => c.put(req, res.clone()));
        }
        return res;
      })
    );
  }
});