const CACHE_NAME="cbi-unlimited-clipboard-v7";
const NAVIGATION_TIMEOUT_MS=500;
const APP_BASE=new URL(self.registration.scope);
const APP_URL=new URL("app.html",APP_BASE);
const APP_SHELL=[
 APP_URL.href,
 new URL("assets/css/app.css?v=20261227-guide-icon-v1",APP_BASE).href,
 new URL("assets/js/theme-init.js?v=20261228-assets-v1",APP_BASE).href,
 new URL("assets/js/external-link-confirm.js?v=20261228-assets-v1",APP_BASE).href,
 new URL("assets/js/app.js?v=20261228-assets-v1",APP_BASE).href,
 new URL("assets/manifest/manifest.webmanifest?v=20261228-assets-v1",APP_BASE).href,
 new URL("assets/icons/favicon-96.png?v=20261228-assets-v1",APP_BASE).href,
 new URL("assets/icons/favicon.ico?v=20261228-assets-v1",APP_BASE).href,
 new URL("assets/icons/apple-touch-icon.png?v=20261228-assets-v1",APP_BASE).href,
 new URL("assets/icons/icon.svg?v=20261228-assets-v1",APP_BASE).href,
 new URL("assets/icons/icon-192.png?v=20261228-assets-v1",APP_BASE).href,
 new URL("assets/icons/icon-512.png?v=20261228-assets-v1",APP_BASE).href,
 new URL("assets/icons/icon-512-maskable.png?v=20261228-assets-v1",APP_BASE).href
];
const CACHEABLE_URLS=new Set(APP_SHELL);
const CACHE_IGNORED_PATHS=new Set([
 "index.html",
 "privacy.html",
 "README.md",
 "LICENSE",
 "robots.txt",
 "sitemap.txt",
 "sitemap.xml",
 "sw.js"
]);

function isIgnoredResource(url){
 const relativePath=url.pathname.startsWith(APP_BASE.pathname)
  ? url.pathname.slice(APP_BASE.pathname.length)
  : url.pathname;
 return CACHE_IGNORED_PATHS.has(relativePath);
}

function isAppNavigation(url){
 return url.pathname===APP_URL.pathname;
}

async function fetchWithTimeout(request,timeoutMs){
 const controller=new AbortController();
 const timeoutId=setTimeout(()=>controller.abort(),timeoutMs);
 try{
  return await fetch(request,{signal:controller.signal});
 }finally{
  clearTimeout(timeoutId);
 }
}

async function fetchWithoutCaching(request){
 try{
  return await fetch(request);
 }catch{
  return new Response("",{status:504,statusText:"Offline"});
 }
}

self.addEventListener("install",event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE_NAME);
  await cache.addAll(APP_SHELL);
  await self.skipWaiting();
 })());
});

self.addEventListener("activate",event=>{
 event.waitUntil((async()=>{
  const cacheNames=await caches.keys();
  await Promise.all(
   cacheNames
    .filter(name=>name.startsWith("cbi-unlimited-clipboard-")&&name!==CACHE_NAME)
    .map(name=>caches.delete(name))
  );
  await self.clients.claim();
 })());
});

self.addEventListener("fetch",event=>{
 const request=event.request;
 if(request.method!=="GET")return;

 const url=new URL(request.url);
 if(url.origin!==self.location.origin)return;

 if(request.mode==="navigate"){
  if(!isAppNavigation(url))return;

  event.respondWith((async()=>{
   const cache=await caches.open(CACHE_NAME);
   try{
    const response=await fetchWithTimeout(request,NAVIGATION_TIMEOUT_MS);
    if(response&&response.ok)await cache.put(APP_URL.href,response.clone());
    return response;
   }catch{
    return await cache.match(APP_URL.href)||new Response(
     "CBI is unavailable offline. Open the app while online to save it for offline use.",
     {status:503,statusText:"Offline",headers:{"Content-Type":"text/plain; charset=utf-8"}}
    );
   }
  })());
  return;
 }

 if(isIgnoredResource(url)||!CACHEABLE_URLS.has(url.href)){
  event.respondWith(fetchWithoutCaching(request));
  return;
 }

 event.respondWith((async()=>{
  const cache=await caches.open(CACHE_NAME);
  const cached=await cache.match(url.href);
  if(cached)return cached;

  try{
   const response=await fetch(request);
   if(response&&response.ok)await cache.put(url.href,response.clone());
   return response;
  }catch{
   return new Response("",{status:504,statusText:"Offline"});
  }
 })());
});
