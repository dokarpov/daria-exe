// Retire the previous card-build worker without touching other apps' caches.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('daria-')).map(key=>caches.delete(key)))).then(()=>self.registration.unregister())));
