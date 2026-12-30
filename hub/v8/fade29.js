(()=>{
'use strict'
const media=matchMedia('(prefers-reduced-motion: reduce)')
const cards='.cards20>details,.academy20 details,.panel .item,.grid>.item,.services>div,.ann>button,.ann>a,.iclQuick>a,.iclQuick>button,.choices>.item,.list>.item,.resume19'
const select='h1,h2,h3,h4,p,blockquote,.script20,.center20 small,.banner small,.news small,.panel li,.about20 strong,.academy20 strong,.visit20 strong,'+cards
const skip='nav,header,dialog,form,table,button,a,summary,[aria-live],[role=status],[role=timer],[contenteditable],#prayers,.board,.r16,.desk17,.monthPanel,.tile,.clock,.countdown,.hz,.hifz,.hifz11,.tafPanel,[data-static24],.bottom,.mini19'
const css=document.createElement('style')
css.textContent=`@media screen{.root .seen20{animation:none!important}html body .root [data-edge29]{opacity:var(--edge29,1)!important;transition:opacity .17s ease-out,transform .2s ease,box-shadow .2s ease,border-color .2s ease!important}html body .root [data-edge29]:focus-within,html body .root [data-edge29][open]{opacity:1!important}}
.root .pref29{display:grid;gap:8px;margin:20px 0;padding:16px;border:1px solid currentColor;border-radius:16px}.pref29 select{font-size:16px;min-height:46px;padding:8px;border-radius:10px;background:#fffcf4;color:#123c32}.pref29 small{font-size:14px;line-height:1.5}`
document.head.append(css)
let choice='auto'
try{choice=localStorage.getItem('icl.edge29')||'auto'}catch{}
let frame=0,dirty=true,root,bar,dock,table,head,items=new Set()
// Intersection ratios come from the browser. No per-card measurements on scroll.
const io=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
 for(const e of entries){
  const x=e.target
  if(!items.has(x))continue
  const ratio=e.intersectionRatio
  if(!e.isIntersecting||ratio>=.92||e.boundingClientRect.height>innerHeight*.46||window.visualViewport?.scale>1.02){
   x.style.removeProperty('--edge29')
  }else x.style.setProperty('--edge29',(.18+.82*ratio/.92).toFixed(2))
 }
},{rootMargin:'-58px 0px -58px 0px',threshold:Array.from({length:21},(_,i)=>i/20)}):null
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
 if(enabled&&io)for(const x of root.querySelectorAll(select)){
  if(x.parentElement.closest(skip)||x.parentElement.closest(select)||x.closest('#prayers,.r16,.board,.desk17,.monthPanel,.hifz,.hz,.tafPanel'))continue
  if(!x.matches(cards)&&(x.matches(skip)||x.querySelector('input,button,a,[role=timer],.r16')))continue
  next.add(x)
 }
 for(const x of items)if(!next.has(x)){
  io?.unobserve(x);x.removeAttribute('data-edge29');x.style.removeProperty('--edge29')
 }
 for(const x of next)if(!items.has(x)){
  x.setAttribute('data-edge29','')
  io?.observe(x)
 }
 items=next
}
function paint(){
 frame=0
 if(dirty)setup()
 if(!head)return
 const top=Math.max(0,bar?.getBoundingClientRect().bottom||0)
 const box=table.getBoundingClientRect()
 const shift=Math.round(Math.max(0,Math.min(box.height-head.offsetHeight,top-box.top)))
 if(head){
  const transform=shift?'translateY('+shift+'px)':''
  if(head.style.transform!==transform)head.style.transform=transform
 }

}
new MutationObserver(records=>{
 for(const r of records){
  if(r.type==='attributes'){
   if(r.target===document.documentElement||r.target===root&&r.target.classList.contains('still')!==String(r.oldValue).split(' ').includes('still'))return scan()
   if(r.attributeName!=='class')request()
  }else if(!r.target.closest?.('dialog,#prayers,.r16,.desk17,.hz,.hifz,.tafPanel')&&[...r.addedNodes,...r.removedNodes].some(x=>x.nodeType===1))return scan()
 }
}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeOldValue:true,attributeFilter:['class','open','aria-expanded','lang']})
if(window.ResizeObserver)new ResizeObserver(request).observe(document.body)
addEventListener('scroll',()=>{if(head)request()},{passive:true})
for(const type of ['resize','focusin','focusout','orientationchange','scrollend','load'])addEventListener(type,request,{passive:true})
for(const type of ['resize'])window.visualViewport?.addEventListener(type,scan,{passive:true})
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
if('serviceWorker' in navigator&&isSecureContext){
 const register=()=>navigator.serviceWorker.register('./sw.js?v=37',{scope:'./',updateViaCache:'none'}).catch(()=>{})
 if(document.readyState==='complete')register()
 else addEventListener('load',register,{once:true})
}
})()
