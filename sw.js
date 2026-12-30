/* Consultation hors ligne. La version et PHOTOS sont remplis par generer.py. */
// version 76e3b5bc30
const PHOTOS = ["photos/bifalda.webp", "photos/chantier-echafaudage.webp", "photos/chantier-enduit.webp", "photos/chantier-facade.webp", "photos/chantier-soir.webp", "photos/couloir-actuel.webp", "photos/couloir-projet.webp", "photos/nephly-mavinga-2.webp", "photos/ntsimba.webp", "photos/nzousi.webp", "photos/projet-villa.webp", "photos/salon-actuel.webp", "photos/salon-projet.webp", "photos/sylvain.webp", "photos/terrain.webp", "photos/villa-entree.webp", "photos/villa-soir.webp", "photos/visite-dalle.webp", "photos/visite-evier.webp", "photos/visite-humidite.webp", "photos/visite-mur.webp"];
const PAGES = "fritz-page", IMAGES = "fritz-photos";
const ACCUEIL = new URL("./", self.registration.scope).href;

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(PAGES).then((c) => c.addAll([ACCUEIL, "manifest.webmanifest", "icone-192.png"])).then(() => self.skipWaiting()));
});

// Nettoie les photos qui ne servent plus, sans retélécharger les autres.
self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(IMAGES), garder = new Set(PHOTOS.map((p) => new URL(p, self.registration.scope).href));
    for (const r of await c.keys()) if (!garder.has(r.url)) await c.delete(r);
    await self.clients.claim();
  })());
});

// La page demande les photos une fois affichée, sauf en mode économie de données.
self.addEventListener("message", (e) => {
  if (e.data !== "photos") return;
  e.waitUntil((async () => {
    const c = await caches.open(IMAGES);
    for (const p of PHOTOS) { try { if (!(await c.match(p))) await c.add(p); } catch { /* réessai à la prochaine visite */ } }
  })());
});

self.addEventListener("fetch", (e) => {
  const { request } = e, url = new URL(request.url);
  if (request.method !== "GET" || !url.href.startsWith(self.registration.scope)) return;
  if (request.mode === "navigate") {
    // Réseau d'abord (le navigateur ne retélécharge que si la page a changé), copie locale si le réseau est absent ou trop lent.
    e.respondWith((async () => {
      const c = await caches.open(PAGES), copie = await c.match(ACCUEIL);
      const reseau = fetch(ACCUEIL, { cache: "no-cache" }).then((r) => { if (r.ok) { const k = r.clone(); e.waitUntil(c.put(ACCUEIL, k)); } return r.ok || !copie ? r : copie; });
      if (!copie) return reseau;
      return Promise.race([reseau.catch(() => copie), new Promise((ok) => setTimeout(() => ok(copie), 4000))]);
    })());
    return;
  }
  if (/\/photos\//.test(url.pathname)) {
    e.respondWith((async () => {
      const c = await caches.open(IMAGES), copie = await c.match(request, { ignoreSearch: true });
      if (copie) return copie;
      const r = await fetch(request);
      if (r.ok) e.waitUntil(c.put(request, r.clone()));
      return r;
    })());
    return;
  }
  e.respondWith(caches.match(request).then((m) => m || fetch(request)));
});
