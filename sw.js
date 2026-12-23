self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
// siempre pide la versión más nueva a internet
self.addEventListener('fetch', () => {});
