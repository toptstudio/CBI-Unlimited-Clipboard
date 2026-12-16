const CACHE_NAME = 'cbi-unlimited-clipboard-v1';
const NAVIGATION_TIMEOUT_MS = 500;
const APP_BASE = new URL(self.registration.scope);
const APP_SHELL = [
  APP_BASE.href,
  new URL('index.html', APP_BASE).href,
  new URL('manifest.webmanifest', APP_BASE).href,
  new URL('icon.svg', APP_BASE).href
];
const CACHEABLE_URLS = new Set(APP_SHELL);
const CACHE_IGNORED_PATHS = new Set([
  'README.md',
  'LICENSE',
  'robots.txt',
  'sitemap.xml',
  'sw.js'
]);

function isIgnoredResource(url) {
  const basePath = APP_BASE.pathname;
  const relativePath = url.pathname.startsWith(basePath)
    ? url.pathname.slice(basePath.length)
    : url.pathname;

  return CACHE_IGNORED_PATHS.has(relativePath) || relativePath.startsWith('assets/');
}

function isAppNavigation(url) {
  return url.pathname === APP_BASE.pathname ||
    url.href === new URL('index.html', APP_BASE).href;
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_SHELL);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const cacheNames = await caches.keys();
    await Promise.all(
      cacheNames
        .filter(name => name.startsWith('cbi-unlimited-clipboard-') && name !== CACHE_NAME)
        .map(name => caches.delete(name))
    );
    await self.clients.claim();
  })());
});

async function fetchWithTimeout(request, timeoutMs) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(request, { signal: controller.signal });
  } finally {
    clearTimeout(timeoutId);
  }
}

async function fetchWithoutCaching(request) {
  try {
    return await fetch(request);
  } catch {
    return new Response('', { status: 504, statusText: 'Offline' });
  }
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const requestUrl = new URL(request.url);
  if (requestUrl.origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);

    if (request.mode === 'navigate') {
      try {
        const response = await fetchWithTimeout(request, NAVIGATION_TIMEOUT_MS);
        if (response && response.ok && isAppNavigation(requestUrl) && !isIgnoredResource(requestUrl)) {
          await cache.put(request, response.clone());
        }
        return response;
      } catch {
        return (await cache.match(request)) ||
          (await cache.match(APP_BASE.href)) ||
          (await cache.match(new URL('index.html', APP_BASE).href));
      }
    }

    if (isIgnoredResource(requestUrl) || !CACHEABLE_URLS.has(requestUrl.href)) {
      return fetchWithoutCaching(request);
    }

    const cached = await cache.match(request);
    if (cached) return cached;

    try {
      const response = await fetch(request);
      if (response && response.ok) {
        await cache.put(request, response.clone());
      }
      return response;
    } catch {
      return new Response('', { status: 504, statusText: 'Offline' });
    }
  })());
});
