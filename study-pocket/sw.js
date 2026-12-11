// Study Pocket service worker: works offline, and shows fact reminders.
const CACHE = 'sp-shell-v10';
const SHELL = ['./', 'index.html', 'notes.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('sp-shell') && k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
// Network first (skipping the browser's own cache) so every update and new note arrives straight away; cached copy when offline.
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.origin !== location.origin && !u.host.includes('fonts.g')) return;
  e.respondWith(fetch(e.request, u.origin === location.origin ? { cache: 'no-store' } : {}).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});

// Background check (Chrome on Android/PC when installed): show any reminder that's due.
async function catchUp() {
  const c = await caches.open('sp-settings'); const r = await c.match('settings.json'); if (!r) return;
  const s = await r.json(); if (!s.on) return;
  const now = new Date(); const k = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0'); const mins = now.getHours() * 60 + now.getMinutes();
  const sent = (s.sent && s.sent[k]) || [];
  for (let i = 0; i < s.times.length; i++) {
    const [h, m] = s.times[i].split(':').map(Number); const at = h * 60 + m;
    if (mins >= at && mins - at < 180 && !sent.includes(s.times[i]) && s.facts[i]) {
      sent.push(s.times[i]);
      await self.registration.showNotification(s.facts[i].title, { body: s.facts[i].body, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: 'fact' });
      break;
    }
  }
  s.sent = { [k]: sent }; await c.put('settings.json', new Response(JSON.stringify(s)));
}
self.addEventListener('periodicsync', e => { if (e.tag === 'fact') e.waitUntil(catchUp()); });

// Server-sent reminders (used for iPhone/iPad, which only allow pushed notifications).
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (err) { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Study Pocket', { body: d.body || '', icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: 'fact', data: d }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const topic = e.notification.data && e.notification.data.topic;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    if (cs.length) { cs[0].focus(); if (topic) cs[0].postMessage({ topic }); return; }
    return self.clients.openWindow(topic ? './#topic/' + topic : './#today');
  }));
});
