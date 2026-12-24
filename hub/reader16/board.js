(()=>{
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
  const data=await rows()
  if(dead)return
  parent.replaceChildren()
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
 const timer=setInterval(update,300000)
 return ()=>{dead=true;clearInterval(timer)}
}
})()
