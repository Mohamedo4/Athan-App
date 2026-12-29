(()=>{
'use strict'
// Single channel per tab. Accept no data from messages, refetch using existing RPC permissions.
window.connect35=(url,key,token,refresh,status)=>{
 if(!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)||!key?.startsWith('sb_publishable_'))return ()=>{}
 let socket,retry,pulse,pending,limit,stopped=false,count=0,ref=0,last=0,beat
 const topic='realtime:icl35-'+(token?'owner':'site')
 const schedule=()=>{
  if(pending||stopped)return
  pending=setTimeout(()=>{pending=null;last=Date.now();if(!stopped)refresh()},Math.max(500,3500-(Date.now()-last)))
 }
 function close(){
  clearTimeout(limit);clearTimeout(retry);clearInterval(pulse)
  if(socket){socket.onclose=socket.onmessage=socket.onopen=null;socket.close();socket=null}
 }
 function failed(){
  close();status(false)
  if(!stopped&&navigator.onLine)retry=setTimeout(open,Math.min(90000,2000*2**Math.min(count++,6))+Math.random()*800)
 }
 function open(){
  close()
  if(stopped||!navigator.onLine)return
  try{
   const s=socket=new WebSocket(url.replace('https:','wss:')+'/realtime/v1/websocket?vsn=1.0.0&apikey='+encodeURIComponent(key))
   const send=(event,payload,t=topic)=>{const id=String(++ref);s.send(JSON.stringify({topic:t,event,payload,ref:id}));return id}
   let join
   limit=setTimeout(failed,16000)
   s.onopen=()=>{join=send('phx_join',{config:{broadcast:{ack:false,self:false},presence:{key:'',enabled:false},postgres_changes:[],private:!!token},...(token?{access_token:token}:{})})}
   s.onmessage=ev=>{
    let m;try{m=JSON.parse(ev.data)}catch{return}
    if(m.topic==='phoenix'&&m.ref===beat){beat=null;return}
    if(m.topic!==topic)return
    if(m.event==='phx_reply'&&join&&m.ref===join){
     if(m.payload?.status!=='ok')return failed()
     join=null;clearTimeout(limit);count=0;beat=null;status(true);schedule()
     pulse=setInterval(()=>{if(beat||s.readyState!==1)return failed();beat=send('heartbeat',{},'phoenix')},25000)
    }else if(m.event==='broadcast'&&m.payload?.event==='refresh')schedule()
    else if(['phx_error','phx_close'].includes(m.event))failed()
   }
   s.onclose=failed
  }catch{failed()}
 }
 const resume=()=>{if(!document.hidden&&!stopped){if(!socket||socket.readyState>1)open();schedule()}}
 addEventListener('online',resume);addEventListener('offline',failed);document.addEventListener('visibilitychange',resume)
 open()
 return ()=>{stopped=true;close();clearTimeout(pending);removeEventListener('online',resume);removeEventListener('offline',failed);document.removeEventListener('visibilitychange',resume)}
}
})()
