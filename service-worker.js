// Handle notification clicks before Firebase registers its own listener.
self.addEventListener("notificationclick", (event) => {
  event.stopImmediatePropagation();
  event.notification.close();
  event.waitUntil((async () => {
    const target = new URL("./", self.registration.scope).href;
    const windows = await self.clients.matchAll({type: "window", includeUncontrolled: true});
    for (const client of windows) {
      if (client.url.startsWith(target) && "focus" in client) {
        try { await client.focus(); return; } catch (_) {}
      }
    }
    await self.clients.openWindow(target);
  })());
});

// FCM shares the existing PWA worker; SDK handles background notification payloads.
try {
  importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js",
                "https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js");
  firebase.initializeApp({
    apiKey: "AIzaSyBm33pdR24GJsMMZs7wdmWvhoHZ0OUUIao",
    projectId: "la-roca-online",
    messagingSenderId: "1026954001141",
    appId: "1:1026954001141:web:35c2abb62d72158d1023bc"
  });
  firebase.messaging();
  console.info("FCM inicializado correctamente en el Service Worker.");
} catch (error) {
  console.warn("FCM no disponible en el Service Worker:", error?.name, error?.message, error);
}

const CACHE_NAME = "la-roca-v67";

const ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./message-audio.js",
  "./i18n.js",
  "./push.js",
  "./maintenance.js",
  "./online.js",
  "./firebase-config.js",
  "./manifest.json",
  "./icons/favicon.ico",
  "./icons/favicon-48.png",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/logo-la-roca.png",
  "./icons/ministerio.png",
  "./icons/flags/ar.png",
  "./icons/flags/gb.png",
  "./icons/flags/de.png",
  "./icons/flags/br.png",
  "./icons/flags/it.png",
  "./icons/flags/fr.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then(async (keys) => {
      await Promise.all(
        keys
          .filter(
            (key) =>
              key.startsWith("la-roca-") &&
              key !== CACHE_NAME
          )
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== "GET" || url.origin !== self.location.origin) {
    return;
  }

  const isPageOrCode =
    request.mode === "navigate" ||
    /\.(html|css|js|json)$/i.test(url.pathname);

  if (isPageOrCode) {
    // Network-first: al abrir la app, usar la versión actual si hay conexión.
    // Mantener una copia local para cuando la red no esté disponible.
    event.respondWith((async () => {
      try {
        const response = await fetch(request, { cache: "no-store" });
        if (response.ok) {
          const copy = response.clone();
          event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.put(request, copy)));
        }
        return response;
      } catch (error) {
        const cached = await caches.match(request, { ignoreSearch: true });
        if (cached) return cached;
        throw error;
      }
    })());
    return;
  }

  /* Las imágenes pueden servirse desde la caché. */
  event.respondWith(
    caches.match(request).then(
      (cached) =>
        cached ||
        fetch(request).then((response) => {
          if (response.ok) {
            const copy = response.clone();
            event.waitUntil(
              caches.open(CACHE_NAME).then(
                (cache) => cache.put(request, copy)
              )
            );
          }
          return response;
        })
    )
  );
});
