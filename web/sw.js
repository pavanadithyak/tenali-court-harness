// Network first, so updates show; cached copy when offline.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || e.request.headers.has("range")) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.status === 200) { const copy = r.clone(); caches.open("court-v1").then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request)));
});
