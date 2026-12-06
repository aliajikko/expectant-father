const CACHE = "father-v11";
const ASSETS = ["./", "./index.html", "./manifest.webmanifest", "./reads.js", "./apple-touch-icon.png", "./fruit-1.webp", "./fruit-2.webp", "./fruit-3.webp", "./fruit-4.webp", "./fruit-5.webp", "./fruit-6.webp", "./fruit-7.webp", "./fruit-8.webp", "./fruit-9.webp", "./icon-192.png", "./icon-512.png", "./mark.webp", "./raptor-1-anim.webp", "./raptor-1.webp", "./raptor-2-anim.webp", "./raptor-2.webp", "./raptor-3-anim.webp", "./raptor-3.webp", "./raptor-4-anim.webp", "./raptor-4.webp", "./raptor-5-anim.webp", "./raptor-5.webp", "./raptor-6-anim.webp", "./raptor-6.webp", "./raptor-7-anim.webp", "./raptor-7.webp", "./raptor-8-anim.webp", "./raptor-8.webp", "./raptor-9-anim.webp", "./raptor-9.webp", "./raptor-mama.webp", "./raptor-mark.webp"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: "reload" }))))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  // Only this app's old caches. Other apps served from the same address keep theirs.
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("father-") && k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin === location.origin) {
    if (e.request.mode === "navigate") {
      // Network first so updates arrive, cached copy when offline
      e.respondWith(fetch(new Request(e.request.url, { cache: "no-cache" })).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put("./index.html", cp)); return r; })
        .catch(() => caches.open(CACHE).then(c => c.match("./index.html"))));
      return;
    }
    e.respondWith(caches.open(CACHE).then(c => c.match(e.request)).then(r => r || fetch(e.request)));
    return;
  }
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(caches.open(CACHE).then(c => c.match(e.request).then(r => r || fetch(e.request).then(res => { c.put(e.request, res.clone()); return res; }))));
  }
});
