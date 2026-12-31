self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async()=>{
   await clients.claim()
   const prefix='lumberton-reader-'
   for(const key of await caches.keys()){
    if(!key.startsWith(prefix)||!/^\d+$/.test(key.slice(prefix.length))||Number(key.slice(prefix.length))>=42)continue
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

// Exact public paths only. Never store private requests, RPC calls or owner data.
const cache16='lumberton-reader-42'
const resources16=["index.html", "hub/v8/layout37.css?v=42", "hub/v8/assets/inter.woff2", "hub/v8/assets/playfair.woff2", "hub/v8/assets/opening37.woff2", "hub/reader16/notices.json", "icon.svg", "manifest.json", "hub/v8/site.css?v=42", "hub/display/display.css?v=13", "prayer/choices.css?v=15", "hub/v8/main30.js?v=42", "hub/v8/days.js", "hub/v8/calendar.js?v=16", "hub/v8/live35.js", "hub/v8/public35.js", "hub/v8/ops22.js?v=35", "hub/display/display.js?v=35", "hub/reader16/board.js?v=42", "hub/v8/defer37.js?v=42", "hub/v8/app.js?v=42", "hub/v8/cursor.js", "prayer/client.js?v=42", "hub/v8/count.js", "hub/v8/fade29.js?v=42", "hub/v8/public28.js?v=42", "hub/tafsir/panel.css?v=42", "hub/tafsir/panel.js?v=42", "hub/reader16/reader36.css?v=42", "hub/hifz/rules.js", "hub/reader16/reader36.js?v=42", "hub/hifz/style.css", "hub/hifz/account.js", "hub/hifz/hifz.js?v=11", "hub/v11/style.css", "hub/v11/tasbih.js?v=42", "hub/surahs.json", "hub/reader16/quran.txt", "hub/reader16/layout.json", "hub/reader16/font.ttf", "hub/reader16/sch.ttf"].map(p=>new URL(p,self.registration.scope).href)
const book=resources16.slice(-5)
const shell=resources16.slice(0,-5)
const otherFont=new URL('hub/v8/assets/amiri.woff2',self.registration.scope).href
const photos=new Set(['minbar','front-hall','wide-hall'].flatMap(name=>['','-640','-1024'].map(size=>new URL('hub/v8/assets/'+name+size+'.webp',self.registration.scope).href)))
const index=shell[0]
let saving
function saveBook(c){
 if(!saving)saving=(async()=>{
  const missing=[]
  for(const url of book)if(!await c.match(url))missing.push(new Request(url,{cache:'no-cache'}))
  if(missing.length)await c.addAll(missing)
 })().finally(()=>saving=null)
 return saving
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(cache16)
 await c.addAll(shell.map(u=>new Request(u,{cache:'no-cache'})))
 // Keep previously saved books available across the update.
 for(const previous of ['lumberton-reader-41','lumberton-reader-40','lumberton-reader-39','lumberton-reader-38','lumberton-reader-37','lumberton-reader-36']){
  if(!await caches.has(previous))continue
  const old=await caches.open(previous)
  if(await old.match(book[1])){
   for(const url of book){const hit=await old.match(url);if(hit)await c.put(url,hit)}
   await saveBook(c);break
  }
 }
})()))
self.addEventListener('message',e=>{
 if(e.data!=='save-book-37'||!e.ports[0])return
 e.waitUntil(caches.open(cache16).then(saveBook).then(()=>e.ports[0].postMessage(true),()=>e.ports[0].postMessage(false)))
})
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url)
 if(req.method!=='GET'||req.headers.has('range')||url.origin!==location.origin)return
 const home=req.mode==='navigate'&&(url.pathname===new URL(index).pathname||url.pathname===new URL(self.registration.scope).pathname)
 if(!home&&req.url!==otherFont&&!resources16.includes(req.url)&&!photos.has(req.url))return
 e.respondWith((async()=>{
  const c=await caches.open(cache16),key=home?index:req.url
  const live=home||key.endsWith('/days.js')||key.endsWith('/notices.json')
  if(!live||key.endsWith('/days.js')){const hit=await c.match(key);if(hit&&(!live||Date.now()-Date.parse(hit.headers.get('date'))<300000))return hit}
  try{
   const r=await fetch(req,{cache:'no-cache'})
   if(!r.ok||r.redirected)return await c.match(key)||r
   if(!home||!url.search&& (await r.clone().text()).includes('hub/v8/app.js?v=42')){
    try{await c.put(key,r.clone())}catch{}
   }
   return r
  }catch{return await c.match(key)||Response.error()}
 })())
})
