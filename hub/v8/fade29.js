(()=>{
'use strict'
const media=matchMedia('(prefers-reduced-motion: reduce)')
const cards='.cards20>details,.academy20 details,.panel .item,.grid>.item,.services>div,.ann>button,.ann>a,.iclQuick>a,.iclQuick>button,.choices>.item,.list>.item,.resume19'
const select='h1,h2,h3,h4,p,blockquote,.script20,.center20 small,.banner small,.news small,.panel li,.about20 strong,.academy20 strong,.visit20 strong,'+cards
const skip='nav,header,dialog,form,table,button,a,summary,[aria-live],[role=status],[role=timer],[contenteditable],#prayers,.board,.r16,.desk17,.monthPanel,.tile,.clock,.countdown,.hz,.hifz,.hifz11,.tafPanel,[data-static24],.bottom,.mini19'
const css=document.createElement('style')
css.textContent=`@media screen{.root .seen20{animation:none!important}html body .root [data-edge29]{opacity:var(--edge29,1)!important;transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease!important}html body .root [data-edge29]:focus-within,html body .root [data-edge29][open]{opacity:1!important}}
.root .pref29{display:grid;gap:8px;margin:20px 0;padding:16px;border:1px solid currentColor;border-radius:16px}.pref29 select{font-size:16px;min-height:46px;padding:8px;border-radius:10px;background:#fffcf4;color:#123c32}.pref29 small{font-size:14px;line-height:1.5}`
document.head.append(css)
let choice='auto'
try{choice=localStorage.getItem('icl.edge29')||'auto'}catch{}
let frame=0,dirty=true,root,bar,dock,table,head,items=new Set()
const near=new Set()
const io=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
 for(const e of entries){
  if(!items.has(e.target))continue
  if(e.isIntersecting)near.add(e.target)
  else{near.delete(e.target);e.target.style.removeProperty('--edge29')}
 }
 request()
},{rootMargin:'180px 0px'}):null
function request(){if(!frame&&!document.hidden)frame=requestAnimationFrame(paint)}
function scan(){dirty=true;request()}
function setup(){
 dirty=false;root=document.querySelector('.root')
 bar=root?.querySelector('.nav20');dock=root?.querySelector('.dock19')
 table=root?.querySelector('.table33');head=table?.querySelector('thead')
 const blocked=document.documentElement.classList.contains('calm28')||window.icl22?.settings?.site?.motion28==='Off'
 const enabled=!!root&&!blocked&&(choice==='on'||(choice==='auto'&&!media.matches&&!root.classList.contains('still')))
 const box=root?.querySelector('.pref29')
 if(box){
  const ar=document.documentElement.lang==='ar'
  const status=blocked?(ar?'أوقف المركز الحركة':'Disabled by center settings'):enabled?(ar?'التلاشي مفعّل':'Fades active'):choice==='off'?(ar?'متوقف':'Fades off'):(ar?'تقليل الحركة مفعّل':'Paused by Reduce motion')
  const note=box.querySelector('small')
  if(note.textContent!==status)note.textContent=status
  const sel=box.querySelector('select')
  sel.value=choice;sel.disabled=blocked
  sel.onchange=()=>{choice=sel.value;try{localStorage.setItem('icl.edge29',choice)}catch{}scan()}
 }
 const next=new Set()
 if(enabled)for(const x of root.querySelectorAll(select)){
  if(x.parentElement.closest(skip)||x.parentElement.closest(select)||x.closest('#prayers,.r16,.board,.desk17,.monthPanel,.hifz,.hz,.tafPanel'))continue
  if(!x.matches(cards)&&(x.matches(skip)||x.querySelector('input,button,a,[role=timer],.r16')))continue
  next.add(x)
 }
 for(const x of items)if(!next.has(x)){
  io?.unobserve(x);near.delete(x);x.removeAttribute('data-edge29');x.style.removeProperty('--edge29')
 }
 for(const x of next)if(!items.has(x)){
  x.setAttribute('data-edge29','')
  if(io)io.observe(x);else near.add(x)
 }
 items=next
}
function paint(){
 frame=0
 if(dirty)setup()
 if(!near.size&&!head)return
 const v=window.visualViewport,sc=document.scrollingElement||document.documentElement
 const y=Math.max(0,sc.scrollTop),vh=v?.height||innerHeight,offset=v?.offsetTop||0
 const top=Math.max(offset,Math.min(offset+vh*.25,bar?.getBoundingClientRect().bottom||0))
 const bottom=Math.min(offset+vh,dock?.offsetHeight?dock.getBoundingClientRect().top:Infinity)
 const band=Math.max(64,Math.min(180,(bottom-top)*.24))
 const remaining=Math.max(0,sc.scrollHeight-sc.clientHeight-y)
 const changes=[]
 // One vertical scroll surface. The first row travels with the viewport.
 let shift=0
 if(head){
  const box=table.getBoundingClientRect()
  shift=Math.round(Math.max(0,Math.min(box.height-head.offsetHeight,top-box.top)))
 }
 for(const x of near){
  const r=x.getBoundingClientRect()
  let a=1
  if(r.height&&r.height<band*1.65&&r.bottom>top-160&&r.top<bottom+160&&!(v?.scale>1.02)){
   const mid=(r.top+r.bottom)*.5
   const start=Math.max(1-y/band,(mid-top)/band)
   const end=Math.max(1-remaining/band,(bottom-mid)/band)
   a=Math.max(0,Math.min(1,start,end))
   if(a<1&&(x.matches('[open],:focus-within')||x.querySelector('[aria-expanded=true]')))a=1
  }
  // Keep text visible even if the browser suspends frames mid-scroll.
  if(!Number.isFinite(a))a=1
  const value=a===1?'':(.12+.88*a*a*(3-2*a)).toFixed(2)
  if(x.style.getPropertyValue('--edge29')!==value)changes.push([x,value])
 }
 if(head){
  const transform=shift?'translateY('+shift+'px)':''
  if(head.style.transform!==transform)head.style.transform=transform
 }
 for(const [x,val] of changes)x.style.setProperty('--edge29',val)
}
new MutationObserver(records=>{
 for(const r of records){
  if(r.type==='attributes'){
   if(r.target===root||r.target===document.documentElement)return scan()
   if(r.attributeName!=='class')request()
  }else if(!r.target.closest?.('dialog,#prayers,.r16,.desk17,.hz,.hifz,.tafPanel')&&[...r.addedNodes,...r.removedNodes].some(x=>x.nodeType===1))return scan()
 }
}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['class','open','aria-expanded','lang']})
if(window.ResizeObserver)new ResizeObserver(request).observe(document.body)
for(const type of ['scroll','resize','focusin','focusout','orientationchange','scrollend','load'])addEventListener(type,request,{passive:true})
for(const type of ['resize','scroll'])window.visualViewport?.addEventListener(type,request,{passive:true})
function wake(){
 cancelAnimationFrame(frame);frame=0
 try{choice=localStorage.getItem('icl.edge29')||'auto'}catch{}
 scan()
}
for(const type of ['pageshow','icl-settings22'])addEventListener(type,wake)
addEventListener('storage',e=>{if(!e.key||e.key==='icl.edge29')wake()})
document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake()})
if(media.addEventListener)media.addEventListener('change',scan);else media.addListener(scan)
document.fonts?.ready.then(scan);scan()
for(const event36 of ['pageshow','orientationchange','popstate'])addEventListener(event36,()=>{requestAnimationFrame(scan);setTimeout(scan,280)})
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js?v=36',{scope:'./',updateViaCache:'none'}).catch(()=>{})
})()
