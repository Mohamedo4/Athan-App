(()=>{
let config21
async function feed21(surface){
 try{
  if(!config21?.url)config21=await (await fetch('hub/config.json',{cache:'no-store'})).json()
  const {url,key}=config21
  if(!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)||!key?.startsWith('sb_publishable_'))return []
  const r=await fetch(url+'/rest/v1/rpc/icl_feed21',{method:'POST',headers:{apikey:key,'Content-Type':'application/json'},body:JSON.stringify({surface}),cache:'no-store',signal:AbortSignal.timeout(6000)})
  if(r.ok){const data=await r.json();if(Array.isArray(data))return data}
 }catch{}
 return []
}
function event21(p,ar){
 return p.event_at?new Date(p.event_at).toLocaleString(ar?'ar':'en-US',{timeZone:'America/New_York',weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})+' · ':''
}
let screen21=[],last21=0,loading21=false
window.screen21=ar=>{
 const now=Date.now()
 if(!loading21&&now-last21>=45000){
  loading21=true;last21=now
  feed21('TV').then(data=>{screen21=data}).finally(()=>loading21=false)
 }
 const visible=screen21.filter(p=>Date.parse(p.ends)>now)
 if(!visible.length)return ''
 const item=visible[Math.floor(now/12000)%visible.length]
 return event21(item,ar)+(ar&&item.title_ar||item.title)
}

const day=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/New_York'}).format(new Date())
async function rows(){
 const get=async u=>(await fetch(u,{cache:'no-store'})).json()
 let items=[]
 try{items=await get('hub/reader16/notices.json')}catch{}
 if(!Array.isArray(items))items=[]
 try{
  const {url,key}=await get('hub/config.json')
  if(/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)&&key?.startsWith('sb_publishable_')){
   const r=await fetch(url+'/rest/v1/rpc/icl_notices16',{method:'POST',headers:{apikey:key,'Content-Type':'application/json'},body:'{}',signal:AbortSignal.timeout(4500)})
   if(r.ok)items=[...await r.json(),...items]
  }
 }catch{}
 return items.filter(i=>i.expires>=day()&&(i.ar||i.en))
}
window.notice16=(parent,ar,season=false)=>{
 let dead=false
 const update=async()=>{
  const [data,live]=await Promise.all([rows(),season?[]:feed21('Homepage')])
  if(dead)return
  parent.replaceChildren()
  for(const p of live){
   const row=document.createElement('article'),title=document.createElement('strong'),text=document.createElement('div')
   row.className='iclNotice';title.dir=text.dir='auto'
   title.textContent=event21(p,ar)+(ar&&p.title_ar||p.title)
   text.textContent=ar&&p.message_ar||p.message;text.style.whiteSpace='pre-line'
   row.append(title,text);parent.append(row)
  }
  for(const [topic,en,arabic] of [['general','Announcement','إعلان'],['taraweeh','Taraweeh','التراويح'],['eid','Eid','العيد']]){
   if(season&&topic==='general')continue
   const item=data.find(d=>d.topic===topic)
   if(!item&&!season)continue
   const row=document.createElement('div'),label=document.createElement('strong'),text=document.createElement('div')
   row.className='iclNotice';label.textContent=ar?arabic:en;text.dir='auto'
   text.textContent=item?(ar?item.ar||item.en:item.en||item.ar):ar?'تواصل مع المركز لتأكيد الموعد.':'Contact the center for a confirmed time.'
   row.append(label,text);parent.append(row)
  }
 }
 update()
 const timer=setInterval(update,45000)
 return ()=>{dead=true;clearInterval(timer)}
}
})()
