const CACHE_NAME="cbi-unlimited-clipboard-v5",NAVIGATION_TIMEOUT_MS=500,APP_BASE=new URL(self.registration.scope),APP_SHELL=[
 APP_BASE.href,
 new URL("index.html",APP_BASE).href,
 new URL("app.html",APP_BASE).href,
 new URL("privacy.html",APP_BASE).href,
 new URL("assets/css/site.css?v=20261228-assets-v1",APP_BASE).href,
 new URL("assets/css/app.css?v=20261228-assets-v1",APP_BASE).href,
 new URL("assets/css/privacy.css?v=20261228-assets-v1",APP_BASE).href,
 new URL("assets/js/theme-init.js?v=20261228-assets-v1",APP_BASE).href,
 new URL("assets/js/index.js?v=20261228-assets-v1",APP_BASE).href,
 new URL("assets/js/privacy.js?v=20261228-assets-v1",APP_BASE).href,
 new URL("assets/js/app.js?v=20261228-assets-v1",APP_BASE).href,
 new URL("assets/js/external-link-confirm.js?v=20261228-assets-v1",APP_BASE).href,
 new URL("assets/manifest/manifest.webmanifest?v=20261228-assets-v1",APP_BASE).href,
 new URL("assets/icons/favicon-96.png?v=20261228-assets-v1",APP_BASE).href,
 new URL("assets/icons/favicon.ico?v=20261228-assets-v1",APP_BASE).href,
 new URL("assets/icons/apple-touch-icon.png?v=20261228-assets-v1",APP_BASE).href,
 new URL("assets/icons/icon.svg?v=20261228-assets-v1",APP_BASE).href,
 new URL("assets/icons/icon-192.png?v=20261228-assets-v1",APP_BASE).href,
 new URL("assets/icons/icon-512.png?v=20261228-assets-v1",APP_BASE).href,
 new URL("assets/icons/icon-512-maskable.png?v=20261228-assets-v1",APP_BASE).href
],CACHEABLE_URLS=new Set(APP_SHELL),CACHE_IGNORED_PATHS=new Set(["README.md","LICENSE","robots.txt","sitemap.txt","sitemap.xml","sw.js"]);
function isIgnoredResource(t){const e=APP_BASE.pathname,a=t.pathname.startsWith(e)?t.pathname.slice(e.length):t.pathname;return CACHE_IGNORED_PATHS.has(a)}
function isAppNavigation(t){return t.pathname===APP_BASE.pathname||t.href===new URL("index.html",APP_BASE).href||t.href===new URL("app.html",APP_BASE).href||t.href===new URL("privacy.html",APP_BASE).href}
async function fetchWithTimeout(t,e){const a=new AbortController,n=setTimeout(()=>a.abort(),e);try{return await fetch(t,{signal:a.signal})}finally{clearTimeout(n)}}async function fetchWithoutCaching(t){try{return await fetch(t)}catch{return new Response("",{status:504,statusText:"Offline"})}}self.addEventListener("install",t=>{t.waitUntil((async()=>{const t=await caches.open(CACHE_NAME);await t.addAll(APP_SHELL),await self.skipWaiting()})())}),self.addEventListener("activate",t=>{t.waitUntil((async()=>{const t=await caches.keys();await Promise.all(t.filter(t=>t.startsWith("cbi-unlimited-clipboard-")&&t!==CACHE_NAME).map(t=>caches.delete(t))),await self.clients.claim()})())}),self.addEventListener("fetch",t=>{const e=t.request;if("GET"!==e.method)return;const a=new URL(e.url);a.origin===self.location.origin&&t.respondWith((async()=>{const t=await caches.open(CACHE_NAME);if("navigate"===e.mode)try{const n=await fetchWithTimeout(e,500);return n&&n.ok&&isAppNavigation(a)&&!isIgnoredResource(a)&&await t.put(e,n.clone()),n}catch{return await t.match(e)||await t.match(APP_BASE.href)||await t.match(new URL("index.html",APP_BASE).href)}if(isIgnoredResource(a)||!CACHEABLE_URLS.has(a.href))return fetchWithoutCaching(e);const n=await t.match(e);if(n)return n;try{const a=await fetch(e);return a&&a.ok&&await t.put(e,a.clone()),a}catch{return new Response("",{status:504,statusText:"Offline"})}})())});