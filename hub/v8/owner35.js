window.owner35=({url,key,token,rpc,refresh,editor,restore,view})=>{
 const q=s=>document.querySelector(s),box=document.createElement('details')
 box.className='box'
 box.innerHTML='<summary>Connection, check timetable & restore</summary><p role="status"></p><button type="button">Check now</button><button type="button">Save public settings backup</button><div></div>'
 q('#overview').prepend(box)
 const status=box.querySelector('p'),list=box.querySelector('div'),[check,backup]=box.querySelectorAll('button')
 const work=(action35,slot35='',payload35={})=>rpc('icl_work35',{action35,slot35,payload35})
 const read=()=>rpc('icl_admin22',{op:'read',doc:{}})
 let connected=false,stopped=false,pending=false,last='Waiting for first sync'
 function show(){
  const label=!navigator.onLine?'Offline':connected?'Connected':'Periodic checks'
  box.firstChild.textContent=label+' · Health & restore'
  status.textContent=last
 }
 async function sync(){
  if(stopped||pending||document.hidden)return
  pending=true
  try{
   if(!await refresh())last='Changes may be available. Reopen the current section after saving.'
   else last='Updated '+new Date().toLocaleTimeString()
  }catch{last='Sync failed. Check your connection or sign in again.'}
  finally{pending=false;show()}
 }
 const off=window.connect35(url,key,token,sync,state=>{connected=state;show()})
 const timer=setInterval(sync,60000)
 function line(s){const p=document.createElement('p');p.textContent=s;list.append(p);return p}
 check.onclick=async()=>{
  check.disabled=true;list.replaceChildren()
  try{
   const [data,h]=await Promise.all([read(),work('history')])
   const date=new Date().toLocaleDateString('sv-SE',{timeZone:'America/New_York'})
   const base=window.ICL_DAYS?.[date],schedule=data.data.find(x=>x.bucket==='public'&&x.id==='prayer-'+date)?.value||{}
   const values=['FajrAthan','Fajr','Sunrise','DhuhrAthan','Dhuhr','AsrAthan','Asr','MaghribAthan','Maghrib','IshaAthan','Isha'].map((k,i)=>schedule[k]||(base?.[i]?new Date(base[i]*1000).toLocaleTimeString('en-GB',{timeZone:'America/New_York',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}):''))
   line(date+' ET · '+(base&&values.every((x,i)=>x&&(!i||x>values[i-1]))?'Times in sequence · Maghrib '+values[7]+' / iqamah '+values[8]:'Check missing or overlapping prayer times'))
   line('Owner database available. See Delivery reports to check individual pushes. Recent public revisions shown below.')
   for(const r of h){
    const prayer=r.item==='prayer-'+r.previous.date
    if(!prayer&&!['site','tv'].includes(r.item))continue
    const b=document.createElement('button');b.type='button';b.textContent='Review previous version'
    b.onclick=async()=>{
     if(!confirm('Replace current '+r.item+' with this version?\n'+JSON.stringify(r.previous,null,2)))return
     b.disabled=true
     try{await restore(prayer?'prayer':r.item,r.previous);check.click()}catch{line('Restore unconfirmed. Refresh before retrying.')}finally{b.disabled=false}
    }
    line(r.item+' · '+new Date(r.changed).toLocaleString()).append(b)
   }
  }catch{line('Check owner session and Setup35.sql.')}finally{check.disabled=false}
 }
 backup.onclick=async()=>{
  try{
   const data=(await read()).data.filter(x=>x.bucket==='public')
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}))
   a.download='center-settings-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
  }catch{line('Backup unavailable. Check sign-in.')}
 }
 const attached=new WeakSet(),queues={}
 function attach(f,slot){
  if(!f||attached.has(f))return
  attached.add(f)
  const controls=()=>Array.from(f.querySelectorAll('input,textarea,select')).filter(x=>!['password','file','hidden'].includes(x.type))
  const note=document.createElement('small'),recover=document.createElement('button')
  note.setAttribute('role','status');recover.type='button';recover.hidden=true;recover.textContent='Recover private draft'
  f.append(note,recover)
  let delay,version=0
  const send=(op,payload)=>{
   const id=++version
   queues[slot]=(queues[slot]||Promise.resolve()).then(()=>work(op,slot,payload)).then(()=>{
    if(version===id)note.textContent=op==='save'?'Private draft saved':''
   }).catch(()=>{if(version===id)note.textContent='Draft sync failed. Check Setup35.sql and sign-in.'})
  }
  function save(post){
   if(stopped||!f.isConnected)return
   const fields=controls().map(x=>[x.name||x.id||x.type,x.type==='checkbox'?x.checked:x.value])
   send('save',{fields,...post})
  }
  work('read',slot).then(d=>{
   if(version||!d?.fields||d.fields.length!==controls().length)return
   recover.hidden=false
   recover.onclick=()=>{
    const nodes=controls()
    if(nodes.some((x,i)=>(x.name||x.id||x.type)!==d.fields[i]?.[0])||!confirm('Replace this form with your saved draft? Review all dates before publishing.'))return
    if(slot==='editor')editor(d)
    nodes.forEach((x,i)=>{
     if(x.type==='checkbox')x.checked=d.fields[i][1];else x.value=d.fields[i][1]
     if(slot==='prayer'&&x.type==='date')x.dispatchEvent(new Event('change'))
    })
    nodes[0]?.dispatchEvent(new Event('input',{bubbles:true}));recover.hidden=true
   }
  }).catch(()=>{note.textContent='Draft storage unavailable. Check Setup35.sql.'})
  f.addEventListener('reset',()=>{clearTimeout(delay);note.textContent=''})
  f.addEventListener('input',()=>{version++;recover.hidden=true;clearTimeout(delay);note.textContent='Saving private draft…';delay=setTimeout(save,700,slot==='editor'?editor():{})})
  f.addEventListener('saved33',()=>{clearTimeout(delay);recover.hidden=true;send('drop')})
 }
 for(const id of ['editor','composer','board16'])attach(q('#'+id),id)
 const watch=new MutationObserver(()=>{
  const slot=view()
  if(['prayer','site','tv'].includes(slot))attach(q('#workspace22 '+(slot==='prayer'?'.pair24 form':'form')),slot)
 })
 watch.observe(q('#workspace22'),{childList:true,subtree:true})
 show()
 return ()=>{stopped=true;clearInterval(timer);watch.disconnect();off()}
}
