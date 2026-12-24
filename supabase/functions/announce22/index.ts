// @ts-nocheck
// Deploy to the same Supabase project as owner.sql. Authenticate with the caller's own JWT.
const site='https://mohamedo4.github.io'
const headers={'Access-Control-Allow-Origin':site,'Access-Control-Allow-Headers':'authorization,apikey,content-type','Access-Control-Allow-Methods':'POST,OPTIONS','Cache-Control':'no-store','Content-Type':'application/json'}
const reply=(status,info)=>new Response(JSON.stringify({info}),{headers,status})
const categories=new Map([['community',2],['school',4],['season',16],['urgent',32]])
Deno.serve(async request=>{
  if(request.headers.get('Origin')!==site)return reply(403,'Forbidden')
  if(request.method==='OPTIONS')return new Response(null,{headers})
  if(request.method!=='POST')return reply(405,'POST only')
  const authorization=request.headers.get('Authorization')||''
  if(!/^Bearer [^ ]+$/.test(authorization))return reply(401,'Sign in again.')
  try{
    const env=k=>Deno.env.get(k)
    const check=await fetch(env('SUPABASE_URL')+'/rest/v1/rpc/icl_report',{
      method:'POST',headers:{apikey:env('SUPABASE_ANON_KEY'),Authorization:authorization,'Content-Type':'application/json'},body:'{}'})
    if(!check.ok||!Array.isArray(await check.json()))return reply(403,'Owner access required. Sign in again.')
    const {category,title,body,id,send_after,report}=await request.json()
    if(report){
      if(!/^[a-f0-9-]{36}$/.test(report))return reply(400,'Invalid message ID.')
      const a=await fetch('https://api.onesignal.com/notifications/'+report+'?app_id='+env('ONESIGNAL_APP_ID'),{headers:{Authorization:'Key '+env('ONESIGNAL_REST_API_KEY')}})
      if(!a.ok)return reply(502,'Report unavailable. Check OneSignal.')
      const d=await a.json()
      return reply(200,'Sent '+(d.successful??'—')+' · Failed '+(d.failed??'—')+' · Remaining '+(d.remaining??'—')+'. Sent does not confirm receipt.')
    }
    if(send_after&&(!Number.isFinite(Date.parse(send_after))||Date.parse(send_after)<Date.now()+30000||Date.parse(send_after)>Date.now()+28*86400000))return reply(400,'Choose a time from 1 minute to 28 days ahead.')
    const bit=categories.get(category)
    if(!bit||typeof title!=='string'||typeof body!=='string'||!title.trim()||!body.trim()||title.length>60||body.length>220||
      !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(id))return reply(400,'Check your message.')
    const app=env('ONESIGNAL_APP_ID'),secret=env('ONESIGNAL_REST_API_KEY')
    if(!app||!secret)return reply(503,'Configure OneSignal in Edge Function secrets.')
    const filters=[]
    for(let n=0;n<64;n++)if(n&bit){
      if(filters.length)filters.push({operator:'OR'})
      filters.push({field:'tag',key:'iclNews',relation:'=',value:String(n)})
    }
    const response=await fetch('https://api.onesignal.com/notifications',{
      method:'POST',headers:{Authorization:'Key '+secret,'Content-Type':'application/json'},
      body:JSON.stringify({app_id:app,send_after:send_after||undefined,target_channel:'push',idempotency_key:id,filters,headings:{en:title.trim()},
        contents:{en:body.trim()},url:site+'/Athan-App/',ttl:category==='urgent'?900:86400})})
    const result=await response.json()
    if(!response.ok)return reply(502,'OneSignal rejected the request. Check the app configuration.')
    if(result.id)return new Response(JSON.stringify({id:result.id,info:send_after?'Schedule accepted by OneSignal.':'Accepted by OneSignal.'}),{headers})
    return reply(200,'No eligible subscribers. Check subscriptions and preferences.')
  }catch{return reply(502,'Could not confirm delivery. Check OneSignal before retrying.')}
})
