// Membuat game bisa dipasang sebagai aplikasi dan tetap terbuka tanpa internet.
// Versi terbaru selalu dicoba lebih dulu. Kalau internet lambat atau mati, salinan di HP yang dipakai.
const VERSI = '01689b4e71', LACI = 'sembilan-segel-' + VERSI;
const WAJIB = ['./', './index.html', './game.js?v=' + VERSI], PELENGKAP = ['./manifest.json', './ikon-192.png', './ikon-512.png'];
const SABAR = 4000; // milidetik menunggu internet sebelum memakai salinan
const ambil = (laci, b) => laci.add(new Request(b, { cache: 'no-cache' }));

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(LACI).then(async c => { await Promise.all(PELENGKAP.map(b => ambil(c, b).catch(() => {}))); await Promise.all(WAJIB.map(b => ambil(c, b))); }));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const n of await caches.keys()) if (n.startsWith('sembilan-segel-') && n !== LACI) await caches.delete(n);
    // Sisa salinan dari versi game yang lebih lama di alamat ini.
    if (await caches.has('langkah-senja-2')) { const c = await caches.open('langkah-senja-2'); for (const q of await c.keys()) if (q.url.startsWith(self.registration.scope)) await c.delete(q); }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const alamat = new URL(e.request.url);
  if (e.request.method !== 'GET' || alamat.origin !== location.origin) return;
  e.respondWith((async () => {
    const laci = await caches.open(LACI);
    const simpanan = await laci.match(e.request) || (e.request.mode === 'navigate' ? await laci.match('./index.html') : undefined);
    const jaringan = fetch(e.request, { cache: 'no-cache' }).then(jawab => {
      if (jawab.ok && jawab.type === 'basic') laci.put(e.request, jawab.clone()).catch(() => {});
      return jawab;
    });
    jaringan.catch(() => {});
    if (simpanan) {
      const tunggu = new Promise(r => setTimeout(() => r(null), SABAR));
      try { const jawab = await Promise.race([jaringan, tunggu]); return jawab && (jawab.ok || jawab.status === 304) ? jawab : simpanan; } catch (galat) { return simpanan; }
    }
    // Versi ini belum tersimpan: tunggu internet. Kalau gagal, pakai salinan versi sebelumnya.
    const lama = await laci.match(e.request, { ignoreSearch: true });
    try { const jawab = await jaringan; return jawab.ok || !lama ? jawab : lama; } catch (galat) { if (lama) return lama; throw galat; }
  })());
});
