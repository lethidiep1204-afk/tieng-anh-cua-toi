/* Lưu sẵn app trong máy để học được khi không có mạng.
   Mỗi lần sửa data.js hoặc index.html, tăng số phiên bản dưới đây (v1 → v2…) */
const CACHE = "tienganh-v11";
const FILES = ["./", "index.html", "data.js", "manifest.json", "icon-192.png", "icon-512.png", "bg-home.jpg", "bg-vocab.jpg", "bg-grammar.jpg", "bg-speak.jpg", "bg-games.jpg", "bg-ai.jpg", "bg-hero.jpg"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.hostname.includes("generativelanguage")) return;
  if (u.origin === location.origin) {
    // Mạng trước (để luôn có bài mới), mất mạng thì dùng bản lưu
    e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
  } else if (u.hostname.includes("fonts.")) {
    e.respondWith(caches.match(e.request).then(m => m || fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })));
  }
});
