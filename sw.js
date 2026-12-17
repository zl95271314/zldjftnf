const CACHE_NAME = "fx-cache-v1";
const ALLOW_HOSTS = [
  location.hostname,
  "pan.baidu.com",
  "yunpan.360.cn",
  "lanzou.com",
  "qupan.com",
  "xunlei.com"
];

self.addEventListener("install", (e) => {
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", async (e) => {
  const req = e.request;
  const url = new URL(req.url);

  const pass = ALLOW_HOSTS.some(h => url.hostname.includes(h));
  if (pass) return;

  e.respondWith(
    caches.match(req).then(cachedRes => {
      if (cachedRes) return cachedRes;
      return fetch(req).then(netRes => {
        if (netRes && netRes.ok) {
          const copy = netRes.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy));
        }
        return netRes;
      });
    })
  );
});
