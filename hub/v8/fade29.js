(()=>{
'use strict'
const media=matchMedia('(prefers-reduced-motion: reduce)')
const cards='.cards20>details,.academy20 details,.grid>.item,.services>div,.ann>button,.iclQuick>a,.iclQuick>button,.choices>.item,.list>.item,.resume19'
const select='h1,h2,h3,h4,p,blockquote,.script20,.center20 small,.banner small,.news small,.panel li,.about20 strong,.academy20 strong,.visit20 strong,'+cards
const skip='nav,header,dialog,form,table,button,a,summary,[aria-live],[role=status],[role=timer],[contenteditable],#prayers,.board,.r16,.desk17,.monthPanel,.tile,.clock,.countdown,.hz,.hifz,.hifz11,.tafPanel,[data-static24],.bottom,.mini19'
const css=document.createElement('style')
css.textContent=`@media screen{.root .seen20{animation:none!important}html body .root [data-edge29]{opacity:var(--edge29,1)!important;transition:opacity .09s linear,transform .2s ease,box-shadow .2s ease,border-color .2s ease!important}html body .root [data-edge29]:focus-within,html body .root [data-edge29][open]{opacity:1!important}}
.root .pref29{display:grid;gap:8px;margin:20px 0;padding:16px;border:1px solid currentColor;border-radius:16px}.pref29 select{font-size:16px;min-height:46px;padding:8px;border-radius:10px;background:#fffcf4;color:#123c32}.pref29 small{font-size:14px;line-height:1.5}`
document.head.append(css)
let choice='auto'
try{choice=localStorage.getItem('icl.edge29')||'auto'}catch{}
let frame=0,dirty=true,root,bar,dock,items=new Set()
function request(){if(!frame)frame=requestAnimationFrame(paint)}
function scan(){dirty=true;request()}
function setup(){
 dirty=false;root=document.querySelector('.root')
 bar=root?.querySelector('.nav20');dock=root?.querySelector('.dock19')
 const blocked=document.documentElement.classList.contains('calm28')||window.icl22?.settings?.site?.motion28==='Off'
 const enabled=!!root&&!blocked&&!media.matches&&(choice==='on'||(choice==='auto'&&!media.matches&&!root.classList.contains('still')))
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
 for(const x of items)if(!next.has(x)){x.removeAttribute('data-edge29');x.style.removeProperty('--edge29')}
 for(const x of next)if(!items.has(x)){
  x.setAttribute('data-edge29','')
  if(x.matches(cards)&&x.animate&&!media.matches&&!root.classList.contains('still')&&!x.matches(':focus-within,[open]'))x.animate([{filter:'opacity(.3)'},{filter:'opacity(1)'}],220)
 }
 items=next
}
function paint(){
 frame=0;if(dirty)setup()
 if(!items.size)return
 const sc=document.scrollingElement||document.documentElement,v=window.visualViewport
 const y=Math.max(0,sc.scrollTop),vh=v?.height||innerHeight,offset=v?.offsetTop||0
 const top=Math.max(offset,Math.min(offset+vh*.28,bar?.getBoundingClientRect().bottom||0))
 const bottom=Math.min(offset+vh,dock?.offsetHeight?dock.getBoundingClientRect().top:Infinity)
 const band=Math.max(1,Math.min(205,(bottom-top)*.29)),remaining=Math.max(0,sc.scrollHeight-sc.clientHeight-y)
 const changes=[]
 for(const x of items){
  const r=x.getBoundingClientRect()
  if(!r.height)continue
  const mid=r.top+r.height/2
  let a=Math.min(1,Math.max(1-y/band,(mid-top)/band),Math.max(1-remaining/band,(bottom-mid)/band))
  if(r.height>band*1.5||x.matches('[open],:focus-within')||x.querySelector('[aria-expanded=true]')||v?.scale>1.02)a=1
  a=Math.max(r.bottom>top&&r.top<bottom?.28:0,a)
  const value=(a*a*(3-2*a)).toFixed(2)
  if(x.style.getPropertyValue('--edge29')!==value)changes.push([x,value])
 }
 for(const [x,val] of changes)x.style.setProperty('--edge29',val)
}
new MutationObserver(records=>{
 for(const r of records){
  if(r.type==='attributes'){
   if(r.target===root||r.target===document.documentElement)return scan()
   if(r.attributeName!=='class')request()
  }else if([...r.addedNodes,...r.removedNodes].some(x=>x.nodeType===1))return scan()
 }
}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['class','open','aria-expanded','lang']})
if(window.ResizeObserver)new ResizeObserver(request).observe(document.body)
for(const type of ['scroll','resize','focusin','focusout','orientationchange','scrollend'])addEventListener(type,request,{passive:true,capture:true})
for(const type of ['resize','scroll'])window.visualViewport?.addEventListener(type,request,{passive:true})
for(const type of ['pageshow','icl-settings22','storage'])addEventListener(type,scan)
document.addEventListener('visibilitychange',()=>{if(!document.hidden){cancelAnimationFrame(frame);frame=0;scan()}})
if(media.addEventListener)media.addEventListener('change',scan);else media.addListener(scan)
document.fonts?.ready.then(scan);scan()
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js?v=33',{scope:'./',updateViaCache:'none'}).catch(()=>{})
})()
