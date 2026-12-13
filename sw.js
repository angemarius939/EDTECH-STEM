/* Offline support for CHP.
   Network first: learners always get the newest version when online,
   and the saved copy is used when the internet is weak or missing. */
const CACHE = 'chp-v37';
const FILES = ['./', './index.html', './styles.css', './core.js', './defs.js', './teach.js', './teach2.js', './physlearn.js', './lower.js', './middle.js', './upper.js', './scenes3d.js', './scenes3d-all.js', './stories.js', './learn.js', './more.js', './more2.js', './more3.js', './play.js', './practical.js', './lite.js', './gen.js', './more5.js', './more6.js', './more7.js', './more8.js', './more9.js', './more10.js', './more11.js', './more12.js', './more13.js', './more14.js', './more15.js', './more16.js', './more17.js', './more18.js', './more19.js', './more20.js', './more21.js', './more22.js', './more23.js', './more24.js', './more25.js', './more26.js', './explain.js', './climate.js', './cartoon.js', './lab.js', './physlab.js', './projects.js', './projects2.js', './config.js', './supabase.min.js', './store.js', './accounts.js', './homework.js', './teacher.js', './i18n.js', './i18n2.js', './tr-p6.js', './tr-p6b.js', './tr-s1.js', './tr-s2.js', './tr-s3.js', './tr-s4.js', './tr-s5.js', './tr-s6.js', './tr-ai.js', './tr-p45.js', './ai.js', './i18n3.js', './tutor.js', './elements.js', './more4.js', './games.js', './three.min.js', './chemistry.js', './physics.js', './computing.js', './icon.svg', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png', './manifest.webmanifest'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = e.request.url;
  if (!url.startsWith(self.location.origin) && !url.includes('fonts.g')) return;
  // network first, but on a weak connection use the saved copy after 3.5 s (the network copy still refreshes the cache)
  const net = fetch(e.request).then((res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); } return res; });
  const saved = () => caches.match(e.request, { ignoreSearch: true });
  e.respondWith(new Promise((resolve) => {
    let done = false; const finish = (r) => { if (!done && r) { done = true; resolve(r); } };
    const t = setTimeout(() => saved().then(finish), 3500);
    net.then((r) => { clearTimeout(t); finish(r); }).catch(() => { clearTimeout(t); saved().then((hit) => finish(hit || caches.match('./index.html'))).then(() => { if (!done) caches.match('./index.html').then((x) => finish(x || Response.error())); }); });
  }));
});
