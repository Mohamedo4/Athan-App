import {Capacitor,CapacitorHttp} from '@capacitor/core'
import {LocalNotifications as N} from '@capacitor/local-notifications'
import {plan,slots} from './schedule.js'
const root='https://mohamedo4.github.io/Athan-App/',android=Capacitor.getPlatform()==='android'
const out=document.querySelector('[role=status]'),prefs={}
out.textContent=localStorage.lastSync||'No schedule confirmed.'
for(const name of Object.keys(slots)){
 const label=document.createElement('label'),s=document.createElement('select')
 label.textContent=name
 for(const [key,text] of [['off','Off'],['silent','Silent'],['standard','System sound'],['short','Four takbirs'],...(android?[['full','Full Athan']]:[])]){
  s.add(new Option(text,key))
 }
 s.value=localStorage[name]||'off';prefs[name]=s
 label.append(s);document.querySelector('#list').append(label)
}
async function request(path,post){
 const res=await CapacitorHttp.request({url:post?path:root+path+'?t='+Date.now(),method:post?'POST':'GET',responseType:'json',...(post?{headers:{apikey:post,'Content-Type':'application/json'},data:{}}:{})})
 if(res.status!==200)throw Error('Check connection and website deployment.')
 return res.data
}
async function cancel(){
 const pending=await N.getPending()
 if(pending.notifications.length)await N.cancel(pending)
}
async function run(fn){
 const buttons=[...document.querySelectorAll('button,select')]
 buttons.forEach(b=>b.disabled=true)
 try{out.textContent='Working…';await fn()}catch(e){out.textContent='Could not confirm alerts. '+e.message}
 finally{buttons.forEach(b=>b.disabled=false)}
}
document.querySelector('#clear').onclick=()=>run(async()=>{await cancel();out.textContent=localStorage.lastSync='Local alerts cancelled.'})
document.querySelector('#schedule').onclick=()=>run(async()=>{
 if(!Object.values(prefs).some(s=>s.value!=='off'))throw Error('Choose a prayer or use Cancel.')
 if((await N.requestPermissions()).display!=='granted')throw Error('Allow notifications in Settings.')
 const cfg=await request('hub/config.json')
 if(!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(cfg.url)||!cfg.key.startsWith('sb_publishable_'))throw Error('Check public configuration.')
 const {settings}=await request(cfg.url+'/rest/v1/rpc/icl_site22',cfg.key)
 const rows=plan(await request('prayer36.json'),settings,Date.now())
 const notifications=[]
 for(const [name,s] of Object.entries(prefs)){
  const mode=s.value
  if(mode==='off')continue
  const channelId='icl36_'+name.toLowerCase()+'_'+mode
  if(android&&mode!=='standard')await N.createChannel({id:channelId,name:name+' · '+s.selectedOptions[0].text,importance:mode==='silent'?2:4,vibration:false,...(mode==='silent'?{}:{sound:mode==='short'?'takbir.wav':'athan.mp3'})})
  for(const r of rows.filter(x=>x.name===name)){
   const sound=mode==='silent'?{}:mode==='standard'?{sound:'default'}:{sound:'takbir.wav'}
   notifications.push({id:r.id,title:name+' · Athan',body:'Islamic Center of Lumberton',schedule:{at:new Date(r.at),allowWhileIdle:true},...(android?(mode==='standard'?{}:{channelId}):sound)})
  }
 }
 if(!notifications.length)throw Error('No upcoming prayers.')
 await cancel()
 localStorage.lastSync='Schedule not confirmed. Refresh.'
 await N.schedule({notifications})
 if((await N.getPending()).notifications.length!==notifications.length)throw Error('Some alerts were not scheduled.')
 for(const [name,s] of Object.entries(prefs))localStorage[name]=s.value
 out.textContent=localStorage.lastSync=notifications.length+' alerts scheduled through '+new Date(Math.max(...notifications.map(n=>+n.schedule.at))).toLocaleString()
})
