self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async()=>{
   await clients.claim()
   const prefix='lumberton-reader-'
   for(const key of await caches.keys()){
    if(!key.startsWith(prefix)||!/^\d+$/.test(key.slice(prefix.length))||Number(key.slice(prefix.length))>=34)continue
    const old=await caches.open(key)
    if(await old.match(new URL('index.html',self.registration.scope).href))await caches.delete(key)
   }
  })());
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      if (clientList.length > 0) {
        return clientList[0].focus();
      }
      return clients.openWindow('./');
    })
  );
});

// Only public, versioned reader dependencies. No form data, private sessions or live times.
const cache16='lumberton-reader-36'
const resources16=["hub/v8/polish33.css?v=34", "hub/v8/polish32.css", "index.html", "hub/surahs.json", "hub/reader16/quran.txt", "hub/reader16/layout.json", "hub/reader16/font.ttf", "hub/reader16/sch.ttf", "hub/v8/assets/amiri.woff2", "hub/v8/assets/inter.woff2", "hub/v8/assets/playfair.woff2", "hub/v8/site.css", "hub/hifz/style.css", "hub/tafsir/panel.css?v=33", "hub/tafsir/panel.js?v=32", "hub/v11/style.css", "hub/v11/tasbih.js", "hub/display/display.css?v=13", "prayer/choices.css?v=15", "hub/v8/read29.css", "hub/v8/main30.css", "hub/v8/main30.js?v=36", "hub/v8/days.js", "hub/v8/calendar.js?v=16", "hub/v8/ops22.js?v=35", "hub/display/display.js?v=35", "hub/hifz/rules.js", "hub/hifz/account.js", "hub/hifz/hifz.js?v=11", "hub/reader16/board.js?v=36", "hub/v8/app.js?v=36", "hub/v8/cursor.js", "prayer/client.js?v=36", "hub/v8/count.js", "hub/v8/fade29.js?v=36", "hub/v8/live35.js", "hub/v8/public35.js", "hub/v8/public28.css", "hub/v8/public28.js?v=35", "hub/reader16/reader36.css?v=36", "hub/v8/finish36.css", "hub/reader16/reader36.js?v=36"].map(p=>new URL(p,self.registration.scope).href)
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(cache16)
 try{await c.addAll(resources16.map(u=>new Request(u,{cache:'reload'})))}catch(error){await caches.delete(cache16);throw error}
})()))
self.addEventListener('fetch',e=>{
 const req=e.request,u=new URL(req.url)
 if(req.method!=='GET'||u.origin!==self.location.origin)return
 const index=new URL('index.html',self.registration.scope)
 const home=req.mode==='navigate'&&(u.pathname===index.pathname||u.pathname===new URL(self.registration.scope).pathname)
 if(!home&&!resources16.includes(req.url))return
 e.respondWith((async()=>{
  const c=await caches.open(cache16),key=home?index.href:req.url
  if(!home&&/reader16\/(quran.txt|font.ttf|layout.json)$/.test(req.url)){
   const hit=await c.match(key);if(hit)return hit
  }
  try{
   const r=await fetch(req,{cache:"no-cache"})
   if(r.ok&&!r.redirected){if(!home||!u.search)await c.put(key,r.clone());return r}
   return await c.match(key)||r
  }catch{ return await c.match(key)||Response.error() }
 })())
})
