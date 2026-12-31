(()=>{
const groups={"reader": ["hub/tafsir/panel.css?v=42", "hub/tafsir/panel.js?v=42", "hub/reader16/reader36.css?v=42", "hub/hifz/rules.js", "hub/reader16/reader36.js?v=42"], "hifz": ["hub/hifz/style.css", "hub/hifz/rules.js", "hub/hifz/account.js", "hub/hifz/hifz.js?v=11"], "tasbih": ["hub/v11/style.css", "hub/v11/tasbih.js?v=42"]}
const ready=new Map()
function load(url){
 if(ready.has(url))return ready.get(url)
 const pending=new Promise((resolve,reject)=>{
  const style=url.split('?')[0].endsWith('.css')
  const el=document.createElement(style?'link':'script')
  if(style){el.rel='stylesheet';el.href=url}
  else{el.async=false;el.src=url}
  el.onload=resolve
  el.onerror=()=>{el.remove();ready.delete(url);reject(Error(url))}
  if(style)document.querySelector('link[href="hub/v8/layout37.css?v=42"]').before(el)
  else document.head.append(el)
 })
 ready.set(url,pending)
 return pending
}
window.open37=(host,key,ar,mount)=>{
 let dead=false,cleanup
 const run=async()=>{
  host.textContent=ar?'جارٍ التحميل…':'Loading…'
  host.setAttribute('aria-busy','true')
  try{
   await Promise.all(groups[key].map(load))
   if(dead||!host.isConnected)return
   host.removeAttribute('aria-busy');host.replaceChildren()
   cleanup=mount(host)
  }catch(error){
   if(dead)return
   host.removeAttribute('aria-busy')
   const retry=document.createElement('button')
   retry.textContent=ar?'إعادة المحاولة':'Try again'
   retry.onclick=run
   host.replaceChildren(ar?'تعذّر التحميل. ':'Unable to load this tool. ',retry)
   console.warn('Tool load failed',error)
  }
 }
 run()
 return()=>{dead=true;if(typeof cleanup==='function')cleanup()}
}
})()
