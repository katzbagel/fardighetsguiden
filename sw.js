/* Färdighetsguiden: gör att sidan fungerar utan nät.
   Byt VERSION när filer ändras, så hämtas de nya filerna. */
const VERSION='fg-v1';
const FILES=[
  './',
  'index.html',
  'manifest.webmanifest',
  'icon.svg',
  'icon-192.png',
  'icon-512.png',
  "img/burk.jpg",
  "img/hand.jpg",
  "img/handskar.jpg",
  "img/kanyl.jpg",
  "img/komp.jpg",
  "img/plaster.jpg",
  "img/ror-bla.jpg",
  "img/ror-gra.jpg",
  "img/ror-gron.jpg",
  "img/ror-gul.jpg",
  "img/ror-lila.jpg",
  "img/ror-ljusgron.jpg",
  "img/ror-rod.jpg",
  "img/ror-rosa.jpg",
  "img/sprit.jpg",
  "img/stas.jpg",
  "img/ven-arm.jpg",
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  /* Sidan själv: hämta ny version från nätet om det går, annars den sparade. */
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(VERSION).then(x=>x.put('index.html',c));return res}).catch(()=>caches.match('index.html')));return}
  /* Bilder, typsnitt med mera: sparad kopia först, annars nätet (och spara den). */
  if(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(VERSION).then(x=>x.put(r,c))}return res})))}
});
