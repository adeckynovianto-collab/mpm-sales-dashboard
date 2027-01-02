const CACHE = "sales-m4z-20270102080528";
self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(["./manifest.json", "./icon-192.png", "./icon-512.png"]).catch(() => {})));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  if (e.request.url.includes("drive.google.com") || e.request.url.includes("googleusercontent.com")) return;
  e.respondWith(
    fetch(e.request, { cache: "no-store" }).then(resp => {
      const clone = resp.clone();
      caches.open(CACHE).then(c => c.put(e.request, clone)).catch(() => {});
      return resp;
    }).catch(() => caches.match(e.request))
  );
});