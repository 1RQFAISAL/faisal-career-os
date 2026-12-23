const CACHE_NAME = "secplus-grc-v2026-8";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./enhancements.css",
  "./manifest.json",
  "./icon.svg",
  "./security_hardening_core.js?v=10",
  "./data.js?v=10",
  "./extra_content.js?v=10",
  "./app.js?v=10",
  "./enhancements.js?v=10",
  "./career_hub.js?v=10",
  "./volumes_data.js?v=10",
  "./advanced_volumes_questions.js?v=10",
  "./pro_exam_bank_500.js?v=10",
  "./real_books_catalog.js?v=10",
  "./local_books_manifest.js?v=10",
  "./study_library.js?v=10",
  "./executive_bootcamp.js?v=10",
  "./pro_suite_5in1.js?v=10",
  "./energy_mastery_50k.js?v=10",
  "./faisal_storyline.js?v=10",
  "./ai_ml_coach.js?v=10"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k.startsWith("secplus-grc-") && k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin || !CORE_ASSETS.includes("./" + url.href.slice(self.registration.scope.length))) return;
  event.respondWith(
    fetch(event.request)
      .then((resp) => {
        if (!resp.ok) return resp;
        const clone = resp.clone();
        caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
        return resp;
      })
      .catch(() => caches.match(event.request))
  );
});
