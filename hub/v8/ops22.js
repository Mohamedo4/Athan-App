(()=>{
const tz='America/New_York',local=new Intl.DateTimeFormat('sv-SE',{timeZone:tz}),hm=new Intl.DateTimeFormat('en-GB',{timeZone:tz,hourCycle:'h23',hour:'2-digit',minute:'2-digit'})
let config,settings={},limits=[],images={},prior={},loaded=false
const day=x=>local.format(x),minute=x=>+x.slice(0,2)*60 + +x.slice(3,5)
async function call(name,body={}){
 if(!config?.url)config=await (await fetch('hub/config.json',{cache:'no-store'})).json()
 const {url,key}=config
 if(!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)||!key?.startsWith('sb_publishable_'))throw Error('Unavailable')
 const r=await fetch(url+'/rest/v1/rpc/icl_'+name+'22',{method:'POST',headers:{apikey:key,'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(12000),cache:'no-store'})
 if(!r.ok)throw Error('Not accepted')
 const t=await r.text();return t?JSON.parse(t):null
}
function slot(e){
 const ms=e.time*1000,s=settings['prayer-'+day(ms)],t=s?.[e.kind==='athan'?e.prayer+'Athan':e.prayer]
 if(typeof t!=='string'||!/^([01]\d|2[0-3]):[0-5]\d$/.test(t))return e.time
 const delta=minute(t)-minute(hm.format(ms))
 return e.time+delta*60
}
const original=window.ICL.events.map(e=>({...e}))
function times(){
 original.forEach((e,i)=>{
  const stamp=slot(e),key=window.ICL.keys[Math.floor(i/11)]
  window.ICL.events[i].time=stamp;window.ICL_DAYS[key][i%11]=stamp
 })
}
const service=window.icl22={
 call,slot,images,
 get settings(){return settings},
 get limits(){return limits},
 get loaded(){return loaded},
 friday(key){return settings['prayer-'+key]?.Friday||'13:00'},
 nextFriday(){
  const d=new Date(day(Date.now())+'T12:00:00Z')
  d.setUTCDate(d.getUTCDate()+(5-d.getUTCDay()+7)%7)
  if(day(+d)===day(Date.now())&&hm.format(Date.now())>=this.friday(day(+d)))d.setUTCDate(d.getUTCDate()+7)
  const m=minute(this.friday(day(+d)))
  return (Math.floor(m/60)%12||12)+':'+String(m%60).padStart(2,'0')+(m>=720?' PM':' AM')
 },
 hit(section){
  if(navigator.globalPrivacyControl||navigator.doNotTrack==='1'||location.hostname!=='mohamedo4.github.io')return
  if(section==='Push enabled'){try{const k='icl.pushDay';if(localStorage.getItem(k)===day(Date.now()))return;localStorage.setItem(k,day(Date.now()))}catch{return}}
  call('hit',{section,screen:innerWidth<=600?'Mobile':innerWidth<1024?'Tablet':'Desktop'}).catch(()=>{})
 }
}
let channel35,working35=false,again35=false
try{
 const copy=JSON.parse(localStorage.getItem('icl35.site'))
 if(copy?.stamp&&copy.settings&&typeof copy.settings==='object'){
  settings=copy.settings;window.sync35.stamp=copy.stamp;times()
 }
}catch{}
async function load(){
 if(working35){again35=true;return}
 working35=true
 try{
  const data=await call('site')
  prior=settings;settings=data.settings;limits=data.limits;loaded=true
  Object.assign(window.sync35,{stamp:Date.now(),ok:true})
  try{localStorage.setItem('icl35.site',JSON.stringify({settings,stamp:window.sync35.stamp}))}catch{}
  if(!channel35)channel35=window.connect35(config.url,config.key,null,()=>{load();dispatchEvent(new Event('feed35'))},connected=>{window.sync35.connected=connected;window.show35()})
  if(JSON.stringify(prior)!==JSON.stringify(settings))times()
  if(JSON.stringify(prior)!==JSON.stringify(settings))window.dispatchEvent(new Event('icl-settings22'))
  for(const k of Object.keys(images))if(!data.photos.includes(k))delete images[k]
  const newPhoto=data.photos.some(k=>!images[k]);await Promise.all(data.photos.filter(k=>!images[k]||document.querySelector('#masjidTV[open]')).map(async k=>{
   const value=await call('photo',{slot:k});if(value?.startsWith('data:image/jpeg;base64,'))images[k]=value
  }))
  if(newPhoto||data.photos.length&&document.querySelector("#masjidTV[open]"))window.dispatchEvent(new Event("icl-settings22"))
 }catch{window.sync35.ok=false}
 finally{
  working35=false;window.show35();dispatchEvent(new Event('schedule35'))
  if(again35){again35=false;load()}
 }
}
addEventListener('online',()=>{load();dispatchEvent(new Event('feed35'))})
service.ready=load();setInterval(load,60000)
service.form=(category,ar,event=null)=>{
 const el=(tag,text)=>{const x=document.createElement(tag);x.textContent=text||'';return x}
 const form=el('form');form.className='public22'
 const tr=(en,a)=>ar?a:en
 if(!event){
  const type=el('select');type.name='category'
  for(const [value,en,a] of [['question','Ask the Sheikh','سؤال للشيخ'],['suggestion','Suggestion','اقتراح'],['contact','General inquiry','استفسار']])type.add(new Option(tr(en,a),value))
  type.value=category;type.setAttribute('aria-label',tr('Topic','الموضوع'));form.append(type)
 }
 for(const [key,en,a] of [['name','Your name','الاسم'],['email','Email','البريد الإلكتروني'],['text','Message','الرسالة']]){
  if(event&&key==='text')continue
  const label=el('label',tr(en,a)),input=el(key==='text'?'textarea':'input');if(key==='email')input.type='email'
  input.required=true;input.maxLength=key==='text'?1000:120;input.name=key;label.append(input);form.append(label)
 }
 const send=el('button',event?tr('Reserve one seat','حجز مقعد'):tr('Send to center','إرسال للمركز')),out=el('output')
 send.className='action';out.setAttribute('role','status')
 form.append(el('small',tr('The center owner can read your submission. Do not include sensitive information.','يمكن لمسؤول المركز قراءة طلبك. تجنّب المعلومات الحساسة.')),send,out)
 form.onsubmit=async e=>{
  e.preventDefault();if(send.disabled)return
  const doc=Object.fromEntries(new FormData(form));if(event)doc.event=event
  send.disabled=true
  try{await call('submit',{category:event?'rsvp':doc.category,doc});form.reset();out.textContent=tr('Received by the center.','تم استلام الطلب.')}
  catch{out.textContent=tr('Could not confirm. Check your details or contact the center.','تعذر التأكيد. تواصل مع المركز.');send.disabled=false}
 }
 return form
}
service.rich=(el,s)=>{
 el.replaceChildren()
 for(const part of String(s||'').split(/(\*\*[^*\n]+\*\*|_[^_\n]+_)/g)){
  if(part.startsWith('**')&&part.endsWith('**')&&part.length>4||part.startsWith('_')&&part.endsWith('_')&&part.length>2){
   const b=part[0]==='*',tag=document.createElement(b?'strong':'em')
   tag.textContent=part.slice(b?2:1,b?-2:-1);el.append(tag)
  }else el.append(document.createTextNode(part))
 }
}
})()
