'use strict';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => {
  let d = {}; try { d = e.data.json(); } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.t || '새 공지가 올라왔어요', { body: d.b || '', icon: 'logo-192.png', badge: 'badge.png', tag: 'notice-' + (d.id || 0), data: { id: d.id || 0 } }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close(); const id = e.notification.data && e.notification.data.id;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((l) => {
    const c = l.find((x) => x.url.startsWith(self.registration.scope));
    if (c) { c.postMessage({ notice: id }); return c.focus().catch(() => {}); }
    return self.clients.openWindow('./#n=' + id);
  }));
});
