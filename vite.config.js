import { defineConfig } from 'vite';
import { readdirSync, readFileSync } from 'node:fs';
import { resolve, relative } from 'node:path';
import { createHash } from 'node:crypto';

export default defineConfig({
  base: './',
  define: {
    'import.meta.env.VITE_APP_VERSION': JSON.stringify(JSON.parse(readFileSync(resolve('package.json'), 'utf8')).version)
  },
  plugins: [{
    name: 'offline-files',
    apply: 'build',
    generateBundle(_, bundle) {
      const publicRoot = resolve('public');
      const publicFiles = readdirSync(publicRoot, { recursive: true, withFileTypes: true })
        .filter(entry => entry.isFile())
        .map(entry => resolve(entry.parentPath ?? entry.path, entry.name));
      const files = ['./', './index.html', ...publicFiles.map(file => './' + relative(publicRoot, file).replaceAll('\\', '/')),
        ...Object.keys(bundle).map((name) => './' + name)];
      const hash = createHash('sha256').update(Object.keys(bundle).join('|'));
      for (const file of publicFiles) hash.update(relative(publicRoot, file)).update(readFileSync(file));
      const version = hash.digest('hex').slice(0, 16);
      this.emitFile({
        type: 'asset',
        fileName: 'sw.js',
        source: `const CACHE = ${JSON.stringify('pingupugging-' + version)};
const FILES = ${JSON.stringify([...new Set(files)])};
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('pingupugging-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request, { cache: 'no-cache' }).then(async response => {
      if (response.ok) {
        const cache = await caches.open(CACHE);
        await cache.put(new URL('index.html', self.registration.scope).href, response.clone());
      }
      return response;
    }).catch(async () => (await caches.open(CACHE)).match(new URL('index.html', self.registration.scope).href)));
    return;
  }
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request)));
});`
      });
    }
  }]
});
