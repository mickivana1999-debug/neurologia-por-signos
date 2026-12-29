const V = "ns-1db7c1d2ed";
const BASE = ["./", "index.html", "manifest.webmanifest", "icono-192.png", "fuentes/BricolageGrotesque.woff", "fuentes/Figtree.woff"];
const IMGS = ["img/mapa-01.webp", "img/mapa-02.webp", "img/mapa-03.webp", "img/mapa-04.webp", "img/mapa-05.webp", "img/mapa-06.webp", "img/mapa-07.webp", "img/mapa-08.webp", "img/mapa-09.webp", "img/mapa-10.webp", "img/mapa-11.webp", "img/mapa-12.webp", "img/mapa-13.webp", "img/mapa-14.webp", "img/mapa-15.webp", "img/mapa-16.webp", "img/mapa-17.webp", "img/mapa-18.webp", "img/mapa-19.webp", "img/mapa-20.webp", "img/mapa-21.webp", "img/mapa-22.webp", "img/mapa-23.webp", "img/mapa-24.webp", "img/mini-01.webp", "img/mini-02.webp", "img/mini-03.webp", "img/mini-04.webp", "img/mini-05.webp", "img/mini-06.webp", "img/mini-07.webp", "img/mini-08.webp", "img/mini-09.webp", "img/mini-10.webp", "img/mini-11.webp", "img/mini-12.webp", "img/mini-13.webp", "img/mini-14.webp", "img/mini-15.webp", "img/mini-16.webp", "img/mini-17.webp", "img/mini-18.webp", "img/mini-19.webp", "img/mini-20.webp", "img/mini-21.webp", "img/mini-22.webp", "img/mini-23.webp", "img/mini-24.webp"];
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(BASE)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("ns-") && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()).then(() => caches.open(V)).then(c => Promise.all(IMGS.map(u => c.add(u).catch(() => {}))))));
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || u.pathname.includes("/descargas/")) return;
  if (r.mode === "navigate") { e.respondWith(fetch(r).then(x => { if (x.ok) { const k = x.clone(); caches.open(V).then(c => c.put("index.html", k)); } return x; }).catch(() => caches.match("index.html"))); return; }
  e.respondWith(caches.match(r).then(h => h || fetch(r).then(x => { if (x.ok) { const k = x.clone(); caches.open(V).then(c => c.put(r, k)); } return x; })));
});
