(()=>{
const nav=document.querySelector('nav[aria-label="Administration"]')
if(!nav)return
const toggle=document.createElement('button')
toggle.className='menu29';toggle.type='button';nav.id='options29'
toggle.setAttribute('aria-controls',nav.id)
nav.before(toggle)
let selected='Overview'
const search=nav.querySelector('input[type=search]')||document.createElement('input')
search.type='search';search.placeholder='Find a section';search.setAttribute('aria-label',search.placeholder)
if(!search.parentElement)nav.prepend(search)
const phone=matchMedia('(max-width:869px)')
const groups=[
 ['Publishing',['posts','push','events','tv','media']],
 ['Masjid',['prayer','school','tuition','inbox']],
 ['Reports & settings',['analytics','reports','history','site','security']]
]
function groupMenu(){
 for(const [title,keys] of groups){
  let d=Array.from(nav.querySelectorAll('details.section41')).find(x=>x.dataset.name===title)
  for(const key of keys){
   const b=nav.querySelector(':scope > button[data-to="'+key+'"]')
   if(!b)continue
   if(!d){
    d=document.createElement('details');d.className='section41';d.dataset.name=title
    const summary=document.createElement('summary');summary.textContent=title;d.append(summary);nav.append(d)
    d.addEventListener('toggle',()=>{if(d.open&&!search.value)for(const other of nav.querySelectorAll('.section41'))if(other!==d)other.open=false})
   }
   d.append(b)
  }
 }
}
groupMenu()
new MutationObserver(groupMenu).observe(nav,{childList:true})
function filter(){
 const q=search.value.trim().toLowerCase()
 for(const b of nav.querySelectorAll('button[data-to]'))b.hidden=!b.textContent.toLowerCase().includes(q)
 for(const d of nav.querySelectorAll('.section41')){
  d.hidden=!d.querySelector('button:not([hidden])')
  d.open=!d.hidden&&(!!q||!!d.querySelector('[aria-pressed=true]'))
 }
}
search.addEventListener('input',()=>{filter();nav.scrollTop=0})
function show(open){
 nav.classList.toggle('open29',open)
 toggle.setAttribute('aria-expanded',String(open))
 toggle.textContent=open?'Close sections   ×':'☰   Sections   ·   '+selected
 if(open){nav.scrollTop=0;search.value='';filter()}
 else {search.value='';filter()}
}
toggle.onclick=()=>show(!nav.classList.contains('open29'))
nav.addEventListener('click',e=>{
 const b=e.target.closest('button[data-to]')
 if(!b)return
 selected=b.textContent.trim();show(false)
 if(phone.matches)toggle.focus({preventScroll:true})
},true)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open29')){show(false);toggle.focus()}})
document.addEventListener('click',e=>{if(nav.classList.contains('open29')&&e.target!==toggle&&!nav.contains(e.target))show(false)})
show(false)
})()
