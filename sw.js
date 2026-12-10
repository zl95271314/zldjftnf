const CACHE_NAME = "game-lib-cache-v1";常量 CACHE_NAME= "game-lib-cache-v1";
const SKIP_HOST = ["pan.xunlei.com", "pan.quark.cn", "pan.baidu.com"];

self.addEventListener("install", (e) => {
  self.skipWaiting();
});
self.addEventListener("activate", (e) => {
  e.waitUntil(clients.claim());
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);

  if (req.method !== "GET" || SKIP_HOST.some(h => req.url.includes(h))) {如果 (req.method !== "GET"|| SKIP_HOST.some(h=> req.url.includes(h))){
    return;返回;
  }

  // html 文件：网络优先，网络失败才读缓存兜底
  if (url.pathname.endsWith(".html") || url.pathname === "/") {如果 (url.pathname.endsWith(".html") || url.pathname=== "/") {
    e.respondWith(
      fetch(req)获取(请求)
        .then(netRes => {
          caches.open(CACHE_NAME).then(c => c.put(req, netRes.clone()));
          return netRes;
        })
        .catch(() => caches.match(req))
    );
  } else {
    // 其余资源（图片等）：缓存优先
    e.respondWith(
      caches.match(req).then(async cached => {
        if (cached) return cached;
        const res = await fetch(req);
        if (res && res.status === 200) {如果 (res && res.status=== 200) {
          caches.open(CACHE_NAME).then(c => c.put(req, res.clone()));
        }
        return res;
      })
    );
  }
});
