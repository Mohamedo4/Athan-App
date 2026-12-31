(()=>{
'use strict'
const $=s=>document.querySelector(s),main=$('main'),header=$('header'),nav=$('nav'),status=$('#status')
let ar=location.search.includes('ar=1'),token='',config,data,tab='home',room='',pupil='',busy=false,timer,epoch=0
const t=(a,b)=>ar?b:a
function el(tag,...items){
 const n=document.createElement(tag)
 n.append(...items.flat().filter(x=>x!==undefined&&x!==null&&x!==false))
 return n
}
const label=k=>({
 home:t('Home','الرئيسية'),work:t('Homework','الواجبات'),chat:t('Messages','الرسائل'),fees:t('Tuition','الرسوم'),manage:t('School','المدرسة'),profile:t('Account','الحساب'),roll:t('Class','الصف'),
 teacher:t('Teacher','المعلم'),student:t('Student','الطالب'),guardian:t('Guardian','ولي الأمر'),principal:t('Principal','المدير'),
 school:t('School news','أخبار المدرسة'),class:t('Class news','أخبار الصف'),lesson:t('What we learned','درس اليوم'),homework:t('Homework','واجب'),grade:t('Progress','التقييم'),submission:t('Submitted','تم التسليم'),attendance:t('Attendance','الحضور'),
 office:t('Parent & principal','ولي الأمر والمدير'),family:t('Parent & teacher','ولي الأمر والمعلم'),discussion:t('Student, parent & teacher','الطالب وولي الأمر والمعلم'),
 Present:t('Present','حاضر'),Late:t('Late','متأخر'),Absent:t('Absent','غائب'),Excused:t('Excused','بعذر'),cash:t('Cash','نقدًا'),online:t('Online','إلكتروني')
})[k]||k
function cls(n,c){n.className=c;return n}
const stack=(...x)=>cls(el('div',...x),'stack'),row=(...x)=>cls(el('div',...x),'row'),fold=(s,...x)=>el('details',el('summary',s),stack(...x)),h=s=>el('h2',s),small=s=>el('small',s)
function link(s,url,external=false){
 const a=el('a',s);a.href=url
 if(external){a.target='_blank';a.rel='noreferrer noopener'}
 return a
}
function say(s){status.textContent=s;if(s)status.scrollIntoView({block:'nearest'})}
function button(s,fn,c=''){
 const b=cls(el('button',s),c);b.type='button';b.onclick=()=>fn(b);return b
}
function field(name,s,type='text',v='',optional=false){
 const options=Array.isArray(type)
 const f=el(options?'select':type==='area'?'textarea':'input')
 if(options)for(const x of type){let [id,text]=Array.isArray(x)?x:[x,label(x)];f.add(new Option(text,id))}
 else if(type==='area'){f.rows=3;f.maxLength=2000}
 else f.type=type
 f.name=name;f.required=!optional
 if(v!==''||!options)f.value=v
 if(type==='file')f.accept='image/jpeg,image/png,application/pdf,audio/mpeg,audio/mp4,audio/webm,audio/wav,audio/ogg'
 if(type==='number'){f.step='0.01';f.min='0.01'}
 if(name==='verse')f.pattern='[0-9]{1,3}:[0-9]{1,3}'
 if(name==='email')f.autocomplete='email'
 if(name==='password'){f.autocomplete='current-password';f.minLength=6}
 return el('label',s,f)
}
function form(s,fn,...fields){
 const b=cls(el('button',s),'primary'),f=el('form',...fields,b)
 f.onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f));run(()=>fn(d),b)}
 return f
}
async function run(fn,b){
 if(busy)return
 busy=true;if(b)b.disabled=true;say('')
 try{await fn()}catch(e){say(e.public||t('Could not complete this. Check the details and your connection.','تعذّر إتمام الطلب. تحقق من البيانات والاتصال.'))}
 finally{busy=false;if(b)b.disabled=false}
}
function fail(en,arabic){throw {public:t(en,arabic)}}
async function api(path,body){
 const start=epoch
 config??=await (await fetch('../config.json',{cache:'no-store'})).json()
 if(!config.url||!config.key)fail('School setup is incomplete.','إعداد المدرسة غير مكتمل.')
 const res=await fetch(config.url.replace(/\/$/,'')+path,{method:'POST',cache:'no-store',headers:{apikey:config.key,...(token?{Authorization:'Bearer '+token}:{}),'Content-Type':'application/json'},body:JSON.stringify(body)})
 const out=await res.json().catch(()=>null)
 if(start!==epoch)throw {}
 if(!res.ok){
  if(res.status===401&&token){reset();fail('Please sign in again.','سجل الدخول مجددًا.')}
  if(path.includes('auth/'))fail('Check your email, password and confirmation email.','تحقق من البريد وكلمة المرور وتأكيد البريد.')
  if(out?.code==='23505')fail('Already recorded. Check the existing entry.','مسجل مسبقًا. تحقق من السجل.')
  if(out?.message==='Above balance')fail('Payment exceeds the balance.','المبلغ أكبر من الرصيد.')
  if(out?.message==='Storage limit')fail('Upload limit reached. Contact the school.','تم بلوغ حد الرفع. تواصل مع المدرسة.')
  if(res.status===404)fail('Ask the owner to run Setup42.sql.','اطلب من المسؤول تشغيل Setup42.sql.')
  fail('Check access, invitation or form details.','تحقق من الصلاحية أو الدعوة أو البيانات.')
 }
 return out
}
const rpc=(op,d={})=>api('/rest/v1/rpc/school42_api',{op,d})
async function refresh(){data=await rpc('read');draw()}
async function save(op,d){
 const result=await rpc(op,d)
 let msg=result.code?t('Share privately with the invited email holder. Valid 7 days. ','شارك الرمز مع صاحب البريد فقط. صالح لأسبوع. ')+result.code:t('Saved','تم الحفظ')
 try{await refresh()}catch{msg+=' '+t('Refresh before continuing.','حدّث الصفحة قبل المتابعة.')}
 say(msg)
}
function reset(){epoch++;token='';data=null;room=pupil='';tab='home';say('');draw()}
function touch(){clearTimeout(timer);if(token)timer=setTimeout(reset,15*60*1000)}
for(const event of ['pointerdown','keydown','scroll'])addEventListener(event,touch,{passive:true})
addEventListener('pagehide',reset)
setInterval(async()=>{
 if(!data||busy||document.hidden)return
 const before=data
 try{
  const fresh=await rpc('read')
  if(before!==data||busy)return
  const roles=x=>JSON.stringify(x.access.filter(a=>a.mine).map(a=>a.id).sort())
  if(roles(fresh)!==roles(data)||fresh.admin!==data.admin){data=fresh;say('');draw();return}
  if(!status.textContent.includes('-')&&(fresh.posts[0]?.id!==data.posts[0]?.id||fresh.payments.length!==data.payments.length||fresh.requests.length!==data.requests.length||fresh.today!==data.today||fresh.pupils.some(x=>x.checkout!==data.pupils.find(y=>y.id===x.id)?.checkout))){
   status.textContent=t('New updates available. Tap Refresh.','تحديثات جديدة. اضغط تحديث.')
  }
 }catch{}
},90000)
function login(){
 const credentials=()=>[field('email',t('Email','البريد الإلكتروني'),'email'),field('password',t('Password','كلمة المرور'),'password')]
 main.append(el('section',el('strong',t('Islamic Center of Lumberton','المركز الإسلامي في لمبرتون')),form(t('Sign in','دخول'),async d=>{
  token=(await api('/auth/v1/token?grant_type=password',d)).access_token;touch();try{await refresh()}catch(e){reset();throw e}
 },...credentials())),fold(t('First visit with an invitation','لديك دعوة؟'),small(t('Use the invited email. Confirm it, then sign in to enter your code.','استخدم البريد المدعو وأكّده ثم سجّل الدخول لإدخال الرمز.')),form(t('Create account','إنشاء حساب'),async d=>{
  await api('/auth/v1/signup',d);say(t('Check your email, then sign in.','راجع بريدك ثم سجّل الدخول.'))
 },...credentials())),link(t('Register a child','تسجيل طالب'),'../../#school-register'))
}
const claim=()=>form(t('Accept invitation','قبول الدعوة'),d=>save('claim',{id:d.id.trim()}),field('id',t('Invitation code','رمز الدعوة')))
const money=c=>new Intl.NumberFormat(ar?'ar-US':'en-US',{style:'currency',currency:'USD'}).format(c/100)
const stamp=x=>new Date(x.stamp).toLocaleString(ar?'ar':'en-US',{dateStyle:'medium',timeStyle:'short'})
const email=()=>field('email',t('Invited email','البريد المدعو'),'email')
function draw(){
 document.documentElement.dir=ar?'rtl':'ltr';document.documentElement.lang=ar?'ar':'en'
 header.replaceChildren(link(t('‹ Masjid','المسجد ›'),'../../'),button(ar?'English':'العربية',()=>{ar=!ar;say('');draw()}))
 nav.replaceChildren();main.replaceChildren(el('h1',t('School portal','بوابة المدرسة')))
 if(!token)return login()
 header.append(button(t('Refresh','تحديث'),b=>run(refresh,b)),button(t('Sign out','خروج'),()=>{api('/auth/v1/logout?scope=local',{}).catch(()=>{});reset()}))
 if(!data)return
 const {rooms,pupils,admin,owner,access,posts,today,requests,payments}=data
 if(!admin&&!access.some(a=>a.mine)){main.append(el('section',claim()));return}
 const mine=k=>access.some(a=>a.kind===k&&a.mine&&(a.room===room||a.pupil===pupil))
 const choose=(items,id,fn,name)=>{
  const f=field('choose',name,items.map(x=>[x.id,x.title]),id)
  f.lastChild.onchange=e=>{fn(e.target.value);say('');draw()}
  return f
 }
 if(!rooms.some(x=>x.id===room))room=rooms[0]?.id||''
 const roster=pupils.filter(x=>x.room===room)
 const kid=roster.find(x=>x.id===pupil)||roster[0];pupil=kid?.id||''
 const staff=admin||mine('teacher'),parent=mine('guardian'),scope={room,pupil:pupil||null}
 const list=posts.filter(x=>(!x.room||x.room===room)&&(!x.pupil||x.pupil===pupil))
 const school=admin?'manage':'profile'
 const tabs=['home','work','chat',...(staff?['roll']:[]),...(parent||admin?['fees']:[]),school]
 if(!tabs.includes(tab))tab='home'
 for(const key of tabs){
  const b=button(label(key),()=>{tab=key;say('');draw();scrollTo(0,0)})
  if(key===tab)b.setAttribute('aria-current','page')
  nav.append(b)
 }
 main.firstChild.textContent=tab==='home'?t('Weekend school','مدرسة نهاية الأسبوع'):label(tab)
 if(rooms.length)main.append(row(rooms.length>1?choose(rooms,room,v=>room=v,t('Class','الصف')):small(rooms[0].title),
 roster.length>1?choose(roster,pupil,v=>pupil=v,label('student')):kid&&h(kid.title)))
 const invitation=(k)=>form(t('Invite','دعوة')+' · '+label(k),d=>save('invite',{...d,kind:k,...scope}),email())
 const regs=access.filter(a=>admin||a.kind==='student'&&a.pupil===pupil)
 const rights=()=>fold(t('Access','الصلاحيات'),...regs.map(a=>row(el('p',label(a.kind)+' · '+a.email+' · '+(pupils.find(x=>x.id===a.pupil)?.title||rooms.find(x=>x.id===a.room)?.title||'')+(a.active?'':t(' · Pending',' · معلقة'))),(!a.mine&&(owner||a.kind!=='principal'))&&button(t('Revoke','إلغاء'),b=>confirm(t('Remove access?','إلغاء الصلاحية؟'))&&run(()=>save('revoke',{...scope,id:a.id}),b)))))
 if(tab===school){
  main.append(fold(t('Add invitation','قبول دعوة أخرى'),claim()))
  if(admin){
   const approve=req=>fold(req?req.info.name:t('Enroll manually','إضافة طالب'),req&&el('p',req.info.text||''),form(t('Approve & invite','قبول ودعوة'),d=>{
    if(confirm(t('Start $100 monthly tuition for this student?','بدء رسوم ١٠٠ دولار شهريًا لهذا الطالب؟')))return save('approve',{...d,room,id:req?.id})
   },small(t('Verify the guardian and selected class first.','تحقق من ولي الأمر والصف أولًا.')),field('title',t('Student name','اسم الطالب')),field('email',t('Guardian email','بريد ولي الأمر'),'email',req?.info.email),
   field('first',t('First billing month','أول شهر للرسوم'),'month',today.slice(0,7)),field('last',t('Last billing month','آخر شهر للرسوم'),'month'),req&&field('finish',t('More children on this request?','هل يوجد أطفال آخرون بالطلب؟'),[['true',t('No','لا')],['false',t('Yes','نعم')]])))
   main.append(el('section',form(t('Create class','إنشاء صف'),d=>save('room',d),field('title',t('Class name','اسم الصف')))))
   if(room)main.append(h(t('Registration','التسجيل')+' · '+requests.length),...requests.map(approve),approve(),fold(t('Invite staff or family','دعوة الموظفين أو الأسرة'),invitation('teacher'),kid&&invitation('guardian'),owner&&invitation('principal')))
   main.append(rights())
  }
  if(parent)main.append(fold(t('Student account','حساب الطالب'),invitation('student')),button(kid.uploads?t('Disable uploads','إيقاف الرفع'):t('Allow homework uploads','السماح برفع الواجبات'),b=>run(()=>save('uploads',{pupil,allow:!kid.uploads}),b)),!admin&&rights())
  return
 }
 if(!room){main.append(button(t('Create your first class','أنشئ الصف الأول'),()=>{tab='manage';draw()},'primary'));return}
 const subject=()=>{
  const f=field('subject',t('Subject or skill','المادة أو المهارة'))
  f.lastChild.setAttribute('list','subjects')
  return f
 }
 const choices=el('datalist');choices.id='subjects'
 for(const v of (ar?'حفظ القرآن،تجويد،تلاوة،اللغة العربية،الدراسات الإسلامية،حديث،فقه،سيرة':'Quran memorization,Tajweed,Reading,Arabic,Islamic studies,Hadith,Fiqh,Seerah').split(/[,،]/))choices.append(new Option(v,v))
 main.append(choices)
 const note=()=>field('body',t('Message','الرسالة'),'area')
 const post=(kind,...fields)=>form(t('Post','نشر'),d=>save('post',{...scope,...d,kind}),...fields,note())
 function card(x){
  const node=cls(el('article',el('strong',[label(x.kind),x.subject].filter(Boolean).join(' · ')),small(label(x.who)+' · '+stamp(x)),x.day&&small((x.kind==='homework'?t('Due ','التسليم '):'')+x.day),el('p',x.kind==='attendance'?label(x.body):x.body)),x.mine?'mine':'')
  if(x.verse)node.append(link(t('Read Quran ','اقرأ القرآن ')+x.verse,'../../#school-verse-'+x.verse.replace(':','-'),true))
  if(x.mime)node.append(button(t('Download work','تنزيل الملف'),b=>run(async()=>{
   const raw=atob(await rpc('file',{pupil,id:x.id})),url=URL.createObjectURL(new Blob([Uint8Array.from(raw,c=>c.charCodeAt(0))],{type:x.mime}))
   const a=link('',url);a.download='homework.'+x.mime.split('/')[1];a.click();setTimeout(()=>URL.revokeObjectURL(url),30000)
  },b)))
  return node
 }
 const feed=xs=>xs.length?xs.map(card):small(t('No updates yet.','لا توجد تحديثات.'))
 const tasks=list.filter(x=>x.kind==='homework')
 const submitted=x=>list.filter(y=>y.task===x.id&&y.kind==='submission')
 const receipts=payments.filter(x=>x.pupil===pupil)
 const balance=x=>x.charged-payments.filter(y=>y.pupil===x.id).reduce((s,y)=>s+y.cents,0)
 if(tab==='home'){
  if(kid){
   const next=tasks.filter(x=>!submitted(x).length).sort((a,b)=>a.day.localeCompare(b.day))[0]
   main.append(cls(el('section',small(t('Next assignment','الواجب القادم')),h(next?next.subject+' · '+next.day:t('All caught up','لا واجبات معلقة')),next&&el('p',next.body),(parent||admin)&&small(t('Balance ','المتبقي ')+money(balance(kid)))),'hero'))
  }
  if(staff)main.append(fold(t('Share an update','نشر تحديث'),post('lesson',subject()),post('class'),admin&&post('school')))
  const updates=list.filter(x=>['lesson','class','school','grade','attendance'].includes(x.kind))
  main.append(h(t('Latest updates','آخر التحديثات')),feed(updates.slice(0,4)),updates.length>4&&fold(t('Earlier updates','التحديثات السابقة'),feed(updates.slice(4))))
 }else if(tab==='work'){
  if(staff)main.append(fold(t('New assignment','واجب جديد'),post('homework',subject(),field('day',t('Due date','موعد التسليم'),'date'),field('verse',t('Quran reference, e.g. 2:17 (optional)','مرجع قرآني مثل 2:17 (اختياري)'),'text','',true))))
  if(!tasks.length)main.append(small(t('No assignments yet.','لا توجد واجبات.')))
  for(const x of tasks){
   const node=card(x),done=submitted(x)
   if(done.length)node.append(fold(label('submission'),done.map(card)))
   if(kid&&(parent||mine('student')))node.append(fold(t('Turn in','تسليم'),form(t('Mark complete','تأكيد الإنجاز'),async d=>{
    const started=epoch,f=d.file
    delete d.file
    if(f?.size){
     if(f.size>2097152)fail('Maximum 2 MB.','الحد ٢ ميغابايت.')
     d.mime=f.type
     d.file=await new Promise((ok,no)=>{const reader=new FileReader();reader.onload=()=>ok(reader.result.split(',')[1]);reader.onerror=no;reader.readAsDataURL(f)})
    }
    if(epoch!==started)return;return save('post',{...scope,...d,body:d.body||t('Completed','تم الإنجاز'),kind:'submission',task:x.id})
   },field('body',t('Note (optional)','ملاحظة اختيارية'),'area','',true),kid.uploads&&field('file',t('Photo, PDF or recitation · 2 MB','صورة أو PDF أو تلاوة · ٢ ميغابايت'),'file','',true))))
   if(staff&&kid)node.append(fold(t('Review','تقييم'),review(x)))
   node.append(...list.filter(y=>y.kind==='grade'&&y.task===x.id).map(card))
   main.append(node)
  }
 }else if(tab==='chat'&&kid){
  const channels=['discussion',...(staff||parent?['family']:[]),...(admin||parent?['office']:[])]
  main.append(small(t('The principal can review all threads.','يمكن للمدير مراجعة المحادثات.')))
  for(const k of channels){
   const msgs=list.filter(x=>x.kind===k)
   main.append(fold(label(k)+' · '+msgs.length,post(k),feed(msgs)))
  }
 }else if(tab==='roll'){
  if(kid)main.append(fold(t('Record progress','تسجيل التقدم'),review()))
  const marks=roster.map(x=>field(x.id,x.title,[['',t('Unmarked','غير محدد')],...'Present Late Absent Excused'.split(' ')],'',true))
  const date=field('day',t('Weekend date','تاريخ الدوام'),'date',today)
  function fill(){
   marks.forEach(x=>{const f=x.lastChild;f.value=posts.find(y=>y.kind==='attendance'&&y.day===date.lastChild.value&&y.pupil===f.name)?.body||''})
  }
  date.lastChild.onchange=fill;fill()
  main.append(el('section',h(label('attendance')),form(t('Save attendance','حفظ الحضور'),({day,...marks})=>{
   if(![6,0].includes(new Date(day+'T12:00').getDay()))fail('Choose Saturday or Sunday.','اختر السبت أو الأحد.')
   return save('roll',{day,marks,room})
  },date,button(t('Mark all present','الجميع حاضر'),()=>marks.forEach(x=>x.lastChild.value='Present')),marks)))
  if(kid)main.append(fold(t('Student history','سجل الطالب'),feed(list.filter(x=>['grade','attendance'].includes(x.kind)))))
 }else if(tab==='fees'&&kid){
  main.append(cls(el('section',small(t('Balance due','المستحق')),el('b',money(balance(kid))),small('$100 / '+t('month','شهر')+' · '+kid.first.slice(0,7)+' – '+kid.last.slice(0,7))),'hero'))
  const total=pupils.filter(x=>x.charged!==undefined).reduce((s,x)=>s+balance(x),0)
  if(pupils.length>1)main.append(h((admin?t('School total ','إجمالي المدرسة '):t('Family total ','إجمالي الأسرة '))+money(total)))
  if(parent&&balance(kid)>0)main.append(small(t('Pay cash at school. Online receipts appear after staff verification.','ادفع نقدًا بالمدرسة. يظهر إيصال الدفع الإلكتروني بعد التحقق.')),kid.checkout&&cls(link(t('Pay online','دفع إلكتروني'),kid.checkout,true),'link primary'))
  if(admin)main.append(fold(t('Record payment','تسجيل دفعة'),form(t('Confirm receipt','تأكيد الاستلام'),d=>{
   if(confirm(kid.title+' · $'+d.amount+' · '+label(d.kind)+'?'))return save('pay',{pupil,...d,cents:Math.round(Number(d.amount)*100)})
  },field('kind',t('Verified method','طريقة الدفع المؤكدة'),['cash','online']),field('amount',t('Amount in USD','المبلغ بالدولار'),'number'),field('body',t('Unique receipt or transaction ID','رقم الإيصال أو العملية'))),form(t('Save link','حفظ الرابط'),d=>save('checkout',{pupil,...d}),field('body',t('Stripe tuition link · clear to remove','رابط رسوم Stripe · امسح للإزالة'),'url',kid.checkout||'',true))))
  main.append(h(t('Receipts','الإيصالات')),...receipts.map(x=>el('article',h(money(x.cents)+' · '+label(x.method)),small(stamp(x)),small(x.id))))
 }else main.append(small(t('Select an enrolled student.','اختر طالبًا مسجلاً.')))
 function review(x){
  return form(t('Save review','حفظ التقييم'),d=>save('post',{...scope,kind:'grade',task:x?.id,subject:x?.subject||d.subject,body:[d.score,d.body].filter(Boolean).join(' · ')}),!x&&subject(),field('score',t('Letter, percent or description','حرف أو نسبة أو وصف')),field('body',t('Feedback (optional)','ملاحظات اختيارية'),'area','',true))
 }
}
draw()
})()
