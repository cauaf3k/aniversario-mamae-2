const CACHE_NAME = "presente-mamae-v2";
const ARQUIVOS = [
  "./","./index.html","./style.css","./script.js","./manifest.json",
  "./imagens/foto1.jpg","./imagens/foto2.jpg","./imagens/foto3.jpg","./imagens/foto4.jpg","./imagens/foto5.jpg",
  "./imagens/icone.png","./imagens/icone-512.png","./audio/naohaoutrolugar.mp3"
];
self.addEventListener("install", event => event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ARQUIVOS))));
self.addEventListener("activate", event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))));
self.addEventListener("fetch", event => event.respondWith(caches.match(event.request).then(res => res || fetch(event.request))));
