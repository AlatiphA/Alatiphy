/* =====================================================
   Alatiphy — Service Worker
   ─────────────────────────────────────────────────
   HOW TO UPDATE:
   Run node tools/release.cjs MAJOR.MINOR.PATCH.
   version.json is the source of truth; the release
   command synchronizes the app, worker and manifest.
   Existing listening sessions are not reloaded.
===================================================== */

const APP_VERSION = "7.13.10";

const CACHE_NAME = `alatiphy-beta-pwa-${APP_VERSION}`;
const SONG_CACHE = `alatiphy-songs-pwa-${APP_VERSION}`;



/* ====================
   APP SHELL
==================== */
const ASSETS = [
  "./",
  "./index.html",
  "./faq.html",
  "./app.js",
  "./updates.js",
  "./sw.js",
  "./install.js",
  "./style.css",
  "./manifest.json",
  "./version.json",
  "./icon-192.png",
  "./icon-512.png",
  "./assets/default-cover.png",
  "./assets/fontawesome/css/all.min.css",
  "./assets/fontawesome/webfonts/fa-solid-900.woff2",
  "./assets/fontawesome/webfonts/fa-regular-400.woff2",
  "./assets/fontawesome/webfonts/fa-brands-400.woff2",
  "./assets/fontawesome/webfonts/fa-v4compatibility.woff2",
];

/* ====================
   INSTALL
==================== */
self.addEventListener("install", (event) => {

  // Updates wait for the listener to choose Install update.

  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(async (cache) => {

        // All packaged files, including images and icon fonts, must be saved
        // before a release is offered as ready for offline use.
        const results = await Promise.allSettled(
          // A new cache must contain the published release, not a still-fresh
          // HTTP-cached script from the previous release.
          ASSETS.map((url) => cache.add(new Request(new URL(url, self.registration.scope), { cache: "reload" })))
        );

        // Never offer an update that is missing the files needed to run the app.
        const required = ASSETS;
        if (results.some((result, i) => result.status === "rejected" && required.includes(ASSETS[i]))) {
          throw new Error("The update could not download all required app files.");
        }

        results.forEach((result, i) => {
          if (result.status === "rejected") {
            console.warn(
              "Precache failed for:",
              ASSETS[i],
              result.reason
            );
          }
        });
      })
  );
});

/* ====================
   ACTIVATE
==================== */
self.addEventListener("activate", (event) => {

  event.waitUntil(

    (async () => {

      const keys = await caches.keys();

      await Promise.all(

        keys.map((key) => {

          if (
            (key.startsWith("alatiphy-beta-pwa-") || key.startsWith("alatiphy-songs-pwa-")) &&
            key !== CACHE_NAME &&
            key !== SONG_CACHE
          ) {
            return caches.delete(key);
          }
        })
      );

      await self.clients.claim();

      // Existing player pages keep running; updates apply on the next visit.

    })()
  );
});

/* ====================
   FETCH
==================== */
self.addEventListener("fetch", (event) => {

  const request = event.request;
  const url = new URL(request.url);
  // Release checks must reach the network, never a cached version.json.
  if (url.origin === self.location.origin &&
      url.pathname === new URL("./version.json", self.registration.scope).pathname) return;


  /* ====================
     1. MANUAL DOWNLOADS
     BYPASS SERVICE WORKER
  ==================== */

  if (
    request.headers.get("x-download-request") === "true"
  ) {

    event.respondWith(
      fetch(request)
    );

    return;
  }

  /* Cross-origin songs (archive.org) are opaque and can never be saved here.
     Let the browser stream them directly: a worker relaying the stream can be
     suspended while the screen is locked, which stalls the next track. */
  if (
    request.destination === "audio" &&
    url.origin !== self.location.origin
  ) {
    return;
  }

  /* ====================
     2. AUDIO STREAMS
     CACHE FIRST
  ==================== */

  if (
    request.destination === "audio" &&
    request.method === "GET"
  ) {

    event.respondWith(
      cacheAudioFirst(request)
    );

    return;
  }

  /* Images and fonts are cached before returning their response. The promise
     given to respondWith keeps these writes alive when the page closes. */
  if (request.destination === "image" || request.destination === "font") {
    event.respondWith(cacheVisualAsset(request));
    return;
  }

  /* ====================
     4. HTML NAVIGATION
     NETWORK FIRST
  ==================== */

  if (request.mode === "navigate") {

    event.respondWith(

      fetch(request, {
        cache: "no-store"
      })

      .then((response) => {

        if (
          response &&
          response.status === 200
        ) {

          caches.open(CACHE_NAME)
            .then((cache) => {

              cache.put(
                request,
                response.clone()
              );
            });
        }

        return response;
      })

      .catch(() => {

        return caches.match("./index.html");
      })
    );

    return;
  }

  /* ====================
     5. OTHER ASSETS
     CACHE FIRST
  ==================== */

  event.respondWith(

    caches.match(request)

      .then((cached) => {

        if (cached) {
          return cached;
        }

        return fetch(request)

          .then((networkResponse) => {

            if (
              networkResponse &&
              networkResponse.status === 200 &&
              networkResponse.type === "basic"
            ) {

              caches.open(CACHE_NAME)
                .then((cache) => {

                  cache.put(
                    request,
                    networkResponse.clone()
                  );
                });
            }

            return networkResponse;
          })

          .catch(() => {

            return new Response(
              "Offline",
              {
                status: 503,
                statusText: "Service Unavailable"
              }
            );
          });
      })
  );
});

/* Package artwork is required at install; future/custom images are optional. */
async function cacheVisualAsset(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  if (cached) return cached;
  try {
    const response = await fetch(request);
    if (response && (response.status === 200 || response.type === "opaque")) {
      try { await cache.put(request, response.clone()); }
      catch (error) { console.warn("Could not save visual asset", error); }
      return response;
    }
    if (request.destination !== "image") return response;
  } catch (error) {
    if (request.destination !== "image") return Response.error();
  }
  // Also works for cross-origin image URLs that were never visited online.
  const fallback = await cache.match(new URL("./assets/default-cover.png", self.registration.scope).href)
    || await cache.match(new URL("./icon-192.png", self.registration.scope).href);
  return fallback || Response.error();
}

/* ====================
   AUDIO CACHE STRATEGY
==================== */

async function cacheAudioFirst(request) {

  const cache =
    await caches.open(SONG_CACHE);

  const cached =
    await cache.match(request);

  if (cached) {
    return cached;
  }

  try {

    const response =
      await fetch(request);

    if (
      response &&
      response.status === 200
    ) {

      await cache.put(
        request,
        response.clone()
      );
    }

    return response;

  } catch (err) {

    return new Response(
      "Audio not available offline",
      {
        status: 404,
        statusText: "Not Found"
      }
    );
  }
}

/* ====================
   MANUAL UPDATE CONTROL
==================== */

self.addEventListener("message", (event) => {
  if (event.data === "GET_VERSION") {
    event.ports[0]?.postMessage(APP_VERSION);
    return;
  }


  if (
    event.data &&
    event.data.type === "SKIP_WAITING"
  ) {

    self.skipWaiting();
  }
});
