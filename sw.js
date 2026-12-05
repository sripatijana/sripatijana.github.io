/* ==========================================================================
   sw.js — Root-Scoped Offline Service Worker for ChemStudio & All 9 Tools
   Scope: https://sripatijana.github.io/
   Strategy:
     - Fast Network-First (with 3.5s lab-Wi-Fi fallback) for HTML & live JSON feeds
     - Stale-While-Revalidate for JS, CSS, WASM, Fonts, Images & Chemistry CDNs
   ========================================================================== */

const CACHE_NAME = 'chemstudio-pwa-vault-v4';

const CORE_ASSETS = [
  '/chemstudio/',
  '/chemstudio/index.html',
  '/chemstudio/style.css',
  '/chemstudio/app.js',
  '/chemstudio/manifest.webmanifest',
  '/chemstudio/icons/apple-touch-icon.png',
  '/chemstudio/icons/icon-192.png',
  '/chemstudio/icons/icon-512.png',

  // Tool 1: pKa Toolkit
  '/pka-toolkit/',
  '/pka-toolkit/index.html',
  '/pka-toolkit/style.css',
  '/pka-toolkit/pka-data.js',
  '/pka-toolkit/app.js',

  // Tool 2: Photoredox Toolkit
  '/photoredox-toolkit/',
  '/photoredox-toolkit/index.html',

  // Tool 3: ChemDataProof
  '/chemdataproof/',
  '/chemdataproof/index.html',
  '/chemdataproof/css/style.css',
  '/chemdataproof/js/app.js',
  '/chemdataproof/js/batch.js',
  '/chemdataproof/js/config.js',
  '/chemdataproof/js/examples.js',
  '/chemdataproof/js/name.js',
  '/chemdataproof/js/ocsr.js',
  '/chemdataproof/js/core/abbrev.js',
  '/chemdataproof/js/core/checks.js',
  '/chemdataproof/js/core/document.js',
  '/chemdataproof/js/core/docx.js',
  '/chemdataproof/js/core/exchangeable.js',
  '/chemdataproof/js/core/formula.js',
  '/chemdataproof/js/core/index.js',
  '/chemdataproof/js/core/parse.js',
  '/chemdataproof/js/core/structure.js',

  // Tool 4: Chem Radar shell
  '/chemradar/',
  '/chemradar/index.html',
  '/chemradar/journals.json',

  // Shared 2D structure CDN library
  'https://cdn.jsdelivr.net/npm/smiles-drawer@1.2.0/dist/smiles-drawer.min.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      // Cache each core asset resiliently so a single missing/slow URL never aborts install
      await Promise.allSettled(
        CORE_ASSETS.map((url) =>
          fetch(url, { cache: 'reload' }).then((res) => {
            if (res.ok || res.type === 'opaque') {
              return cache.put(url, res);
            }
          })
        )
      );
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k.startsWith('chemstudio-pwa-') && k !== CACHE_NAME)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

const BYPASS_HOSTS = ['goatcounter.com', 'gc.zgo.at', 'hits.sh', 'formspree.io'];
const ALLOWED_CDNS = [
  'cdn.jsdelivr.net',
  'cdnjs.cloudflare.com',
  'unpkg.com',
  'fonts.googleapis.com',
  'fonts.gstatic.com'
];

function networkWithTimeout(request, ms) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('timeout')), ms);
    fetch(request).then(
      (res) => {
        clearTimeout(timer);
        resolve(res);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      }
    );
  });
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (BYPASS_HOSTS.some((h) => url.hostname.includes(h))) return;

  const isSameOrigin = url.origin === self.location.origin;
  const isAllowedCDN = ALLOWED_CDNS.some((h) => url.hostname.includes(h));
  if (!isSameOrigin && !isAllowedCDN) return;

  const isHTMLOrJSON =
    req.mode === 'navigate' ||
    (req.headers.get('accept') || '').includes('text/html') ||
    url.pathname.endsWith('/') ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('.json');

  if (isHTMLOrJSON) {
    // Network-First with 3.5s timeout -> falls back immediately to offline cache
    event.respondWith(
      networkWithTimeout(req, 3500)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(async () => {
          const cached =
            (await caches.match(req)) ||
            (await caches.match(url.pathname)) ||
            (url.pathname.endsWith('/') ? await caches.match(url.pathname + 'index.html') : null);
          return cached || caches.match('/chemstudio/index.html');
        })
    );
  } else {
    // Stale-While-Revalidate for JS, CSS, WASM, Fonts, Images
    event.respondWith(
      caches.match(req).then((cached) => {
        const netFetch = fetch(req)
          .then((res) => {
            if (res && (res.ok || res.type === 'opaque')) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((c) => c.put(req, copy));
            }
            return res;
          })
          .catch(() => cached);
        return cached || netFetch;
      })
    );
  }
});
