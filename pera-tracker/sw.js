// Pera Tracker moved to the site root. This retires the old worker that
// was registered at /pera-tracker/. It leaves caches alone, because the
// new site at / shares them.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(
    self.registration.unregister()
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then(cs => cs.forEach(c => c.navigate('/')))
  );
});
