(()=>{
 const el=s=>document.querySelector(s)
 const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/New_York'}).format(new Date())
 function health(){
  const day=today(),keys=window.ICL_DAYS||{}
  let n=0,ms=Date.parse(day+'T12:00Z')
  while(n<366&&keys[new Date(ms+n*86400000).toISOString().slice(0,10)]?.length===11)n++
  const label=el('#coverage36')
  label.textContent=n<=14?'Prayer calendar · '+n+' days left. Check next month and the site build.':'Calendar coverage · '+n+' days from today'+(n===366?' or more':'')
  label.classList.toggle('warn36',n<=14)
  if(n>14)el('#overview').prepend(label);else el('#connection').after(label)
 }
 const note=document.createElement('p');note.id='coverage36';note.setAttribute('role','status')
 el('#connection').after(note);health();addEventListener('pageshow',health)
 for(const form of [el('#editor'),el('#composer')]){
  const push=form.id==='composer'
  const card=document.createElement('div')
  card.className='preview36'
  card.innerHTML='<small>PHONE PREVIEW</small><strong dir="auto"></strong><div dir="auto"></div><small></small>'
  const title=push?el('#title'):form.elements.title,body=push?el('#message'):form.elements.message
  function paint(){
   card.hidden=push&&!title.value.trim()&&!body.value.trim()
   card.children[1].textContent=title.value||'Your title'
   card.children[2].textContent=body.value||'Your message'
   card.lastChild.textContent=push?el('#topic').selectedOptions[0].text+' · '+(el('#when22').value.replace('T',' ')||'Send now'):form.elements.target.value+' · '+form.elements.starts.value.replace('T',' ')
  }
  if(push){form.querySelector('article').hidden=true;form.querySelector('article').after(card)}
  else {
   const more=document.createElement('details')
   const summary=document.createElement('summary')
   summary.textContent='Phone preview'
   more.append(summary,card)
   form.querySelector('article').after(more)
  }
  form.addEventListener('input',paint);form.addEventListener('reset',()=>requestAnimationFrame(paint))
  document.addEventListener('click',()=>requestAnimationFrame(paint))
  paint()
 }
})()
