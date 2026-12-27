// Minimal PWA Service Worker for Trường THCS Xuân Đỉnh (network-first so updates show immediately)
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  // Pass through to network so live scores & code updates are always fresh
  event.respondWith(fetch(event.request));
});
