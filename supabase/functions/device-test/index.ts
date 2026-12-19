// Owner-only self-test. The request can exclude a device but cannot add recipients.
const origin = 'https://mohamedo4.github.io'
const headers = {
  'Access-Control-Allow-Origin': origin,
  'Access-Control-Allow-Headers': 'authorization,apikey,content-type',
  'Access-Control-Allow-Methods': 'POST,OPTIONS',
  'Cache-Control':'no-store','Content-Type':'application/json'
}
const answer=(status:number,code:string,count=0)=>new Response(JSON.stringify({code,count}),{status,headers})
const uuid=/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i
Deno.serve(async (request:Request)=>{
  if(request.headers.get('Origin')!==origin)return answer(403,'denied')
  if(request.method==='OPTIONS')return new Response(null,{headers})
  if(request.method!=='POST')return answer(405,'denied')
  const bearer=request.headers.get('Authorization')||''
  if(!/^Bearer [^ ]+$/.test(bearer))return answer(401,'denied')
  try{
    const env=(k:string)=>Deno.env.get(k)||''
    // owner.sql rejects every non-owner via auth.uid(). Never use a service role token.
    const report=await fetch(env('SUPABASE_URL')+'/rest/v1/rpc/icl_report',{
      method:'POST',headers:{apikey:env('SUPABASE_ANON_KEY'),Authorization:bearer,'Content-Type':'application/json'},body:'{}'})
    if(!report.ok||!Array.isArray(await report.json()))return answer(403,'denied')
    const app=env('ONESIGNAL_APP_ID'),secret=env('ONESIGNAL_REST_API_KEY')
    const allowed=[...new Set(env('ICL_TEST_DEVICES').trim().toLowerCase().split(/[\s,]+/))]
    if(!uuid.test(app)||!secret||allowed.length>6||!allowed.every(v=>uuid.test(v)))return answer(503,'setup')
    const data=await request.json()
    if(data.check===true)return answer(200,'ready',allowed.length)
    if(!uuid.test(data.requestId)||typeof data.requestId!=='string'||typeof data.exclude!=='string')return answer(400,'invalid')
    const ids=allowed.filter(v=>v!==data.exclude.toLowerCase())
    if(!ids.length)return answer(200,'none')
    const reply=await fetch('https://api.onesignal.com/notifications',{
      method:'POST',headers:{Authorization:'Key '+secret,'Content-Type':'application/json'},
      body:JSON.stringify({app_id:app,target_channel:'push',include_subscription_ids:ids,
        idempotency_key:data.requestId,ttl:120,url:origin+'/Athan-App/',
        headings:{en:'Lumberton · Device test',ar:'لومبرتون · اختبار الجهاز'},
        contents:{en:'Test only. Your prayer notifications can reach this device.',ar:'هذا اختبار للإشعارات فقط، وليس وقت الصلاة.'}})
    })
    if(!reply.ok)return answer(502,'provider')
    const result=await reply.json()
    if(!result.id)return answer(200,'inactive')
    return answer(200,result.errors?'partial':'accepted',ids.length)
  }catch{return answer(502,'unknown')}
})
