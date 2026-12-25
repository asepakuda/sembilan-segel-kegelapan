// Membuat game bisa dipasang sebagai aplikasi dan tetap terbuka tanpa internet.
// Versi terbaru selalu dicoba lebih dulu. Kalau internet lambat atau mati, salinan di HP yang dipakai.
const LACI = 'langkah-senja-2';
const BERKAS = ['./', './index.html', './manifest.json', './ikon-192.png', './ikon-512.png'];
const SABAR = 4000; // milidetik menunggu internet sebelum memakai salinan

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(LACI).then(c => Promise.all(BERKAS.map(b => c.add(new Request(b, { cache: 'no-cache' })).catch(() => {})))));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const n of await caches.keys()) if (n.startsWith('langkah-senja') && n !== LACI) await caches.delete(n);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const alamat = new URL(e.request.url);
  if (e.request.method !== 'GET' || alamat.origin !== location.origin) return;
  e.respondWith((async () => {
    const laci = await caches.open(LACI);
    const simpanan = await laci.match(e.request, { ignoreSearch: true }) || (e.request.mode === 'navigate' ? await laci.match('./index.html') : undefined);
    const jaringan = fetch(e.request, { cache: 'no-cache' }).then(jawab => {
      if (jawab.ok && jawab.type === 'basic') laci.put(e.request, jawab.clone()).catch(() => {});
      return jawab;
    });
    if (!simpanan) return jaringan;
    jaringan.catch(() => {});
    const tunggu = new Promise(r => setTimeout(() => r(null), SABAR));
    try { const jawab = await Promise.race([jaringan, tunggu]); return jawab && (jawab.ok || jawab.status === 304) ? jawab : simpanan; } catch (galat) { return simpanan; }
  })());
});
