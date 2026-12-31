(()=>{
 const nav=document.querySelector('#options29'),toggle=document.querySelector('.menu29'),workspace=document.querySelector('#workspace22')
 if(!nav||!toggle||!workspace)return
 const viewport=window.visualViewport,phone=matchMedia('(max-width:869px)')
 function resize(){
  document.documentElement.style.setProperty('--window33',(viewport?.height||innerHeight)+'px')
  const el=document.activeElement
  if(phone.matches&&el?.matches('input,textarea,select')&&!nav.contains(el)&&viewport?.scale===1){
   const r=el.getBoundingClientRect()
   if(r.bottom>viewport.offsetTop+viewport.height-10||r.top<viewport.offsetTop+60)el.scrollIntoView({block:'center',behavior:'instant'})
  }
 }
 let pending=0
 function schedule(){if(!pending)pending=requestAnimationFrame(()=>{pending=0;resize()})}
 viewport?.addEventListener('resize',schedule);resize()
 toggle.addEventListener('click',()=>{
  if(nav.classList.contains('open29'))requestAnimationFrame(()=>{
   const b=nav.querySelector('[aria-pressed=true]')
   if(b)nav.scrollTop=Math.max(0,b.getBoundingClientRect().top-nav.getBoundingClientRect().top+nav.scrollTop-nav.clientHeight/2)
  })
 })
 nav.querySelector('input')?.addEventListener('keydown',e=>{
  if(e.key!=='Enter')return
  e.preventDefault()
  const matches=nav.querySelectorAll('[data-to]:not([hidden])')
  if(matches.length===1)matches[0].click()
 })
 const dirty=()=>workspace.querySelector('.change33')
 function edited(e){
  if(!e.target.matches('input:not([type=search],[type=file]),textarea,select')||dirty())return
  const box=e.target.closest('.times24,form')
  if(!box)return
  const note=document.createElement('div')
  note.className='change33';note.role='status'
  note.textContent=box.matches('.times24')?'Changes pending · Review before publishing':'Unsaved changes'
  box.prepend(note)
 }
 workspace.addEventListener('input',e=>{
  if(e.target.matches('.times24 input[type=date],.times24 input[type=month]'))return
  edited(e)
 })
 new MutationObserver(()=>{
  const review=workspace.querySelector('.times24 pre')
  if(!review?.textContent||review.children.length||!/^\d{4}-\d\d-\d\d\n/.test(review.textContent))return
  const frag=document.createDocumentFragment()
  for(const line of review.textContent.split('\n').filter(Boolean)){
   const row=document.createElement(/^\d{4}-\d\d-\d\d$/.test(line)?'strong':'span')
   const [name,...rest]=line.split('  ')
   row.textContent=name
   if(rest.length){const value=document.createElement('bdi');value.textContent=rest.join('  ');row.append(value)}
   frag.append(row)
  }
  review.replaceChildren(frag);review.scrollTop=0
  edited({target:workspace.querySelector('.times24 input[type=date]')})
 }).observe(workspace,{subtree:true,childList:true})
 document.addEventListener('click',e=>{
  if(dirty()&&e.target.closest('#options29 [data-to],#logout')&&!confirm('Leave this section and discard unsubmitted changes?')){
   e.preventDefault();e.stopImmediatePropagation()
  }
 },true)
 window.addEventListener('beforeunload',e=>{if(dirty()){e.preventDefault();e.returnValue=''}})
})()
for(const form of document.querySelectorAll('#editor,#composer')){
 const flag=document.createElement('p')
 flag.className='change33';flag.hidden=true;flag.setAttribute('role','status')
 form.before(flag)
 form.addEventListener('input',()=>{flag.hidden=false;flag.textContent=form.id==='composer'?'Unsent announcement':'Unsaved changes'})
 form.addEventListener('reset',()=>flag.hidden=true)
 form.addEventListener('saved33',()=>flag.hidden=true)
 window.addEventListener('beforeunload',e=>{if(!flag.hidden){e.preventDefault();e.returnValue=''}})
}
