(()=>{
const $=s=>document.querySelector(s),ar=()=>document.documentElement.dir==='rtl'||document.documentElement.lang==='ar',t=(a,b)=>ar()?b:a
const el=(tag,text,cls)=>{const x=document.createElement(tag);if(text!=null)x.textContent=text;if(cls)x.className=cls;return x}
const btn=(text,fn)=>{const b=el('button',text);b.type='button';b.onclick=fn;return b}
const read=(k,f=[])=>{try{return JSON.parse(localStorage.getItem('icl28.'+k))??f}catch{return f}}
const save=(k,v)=>{try{localStorage.setItem('icl28.'+k,JSON.stringify(v))}catch{}}
const zone='America/New_York',day=ms=>new Date(ms).toLocaleDateString('sv-SE',{timeZone:zone}),clock=ms=>new Date(ms).toLocaleTimeString(ar()?'ar':'en-US',{timeZone:zone,hour:'numeric',minute:'2-digit'})
const routes=['Prayer times','Monthly timetable','Reminders','Masjid display','Quran','Memorization','Qibla','Morning & evening Adhkar','99 Names of Allah','Tasbeeh','Quiz','New Muslim guide','Zakat estimate','Community','Events','Weekend school','School registration','Parent portal','Ask the Sheikh','Suggestions','Contact','Services','Reading settings']
const arabic=['مواقيت الصلاة','الجدول الشهري','التنبيهات','شاشة المسجد','القرآن','الحفظ','القبلة','الأذكار','أسماء الله الحسنى','التسبيح','اختبار','دليل المسلم الجديد','الزكاة','المجتمع','الفعاليات','مدرسة نهاية الأسبوع','التسجيل','بوابة الوالدين','اسأل الشيخ','اقتراحات','تواصل معنا','الخدمات','إعدادات القراءة']
let cache,feed=[]
const clean=s=>String(s).normalize('NFD').replace(/[\u064b-\u065f\u0670\u06d6-\u06ed\u0300-\u036f]/g,'').replace(/ٱ/g,'ا').toLowerCase().trim()
function library(){
 return cache??=Promise.all(['hub/reader16/quran.txt','hub/surahs.json','hub/adhkar.json'].map(async f=>{const r=await fetch(f);if(!r.ok)throw Error();return f.endsWith('txt')?r.text():r.json()})).then(([raw,names,dhikr])=>[
 ...names.map(([en,a],i)=>[en+' · '+a,[i+1,1]]),
 ...dhikr.map(x=>[x.name+' · '+x.ar.slice(0,60),'Morning & evening Adhkar']),
 ...raw.split('\n').filter(x=>/^\d+\|/.test(x)).map(x=>{const [n,a,s]=x.split('|');return [n+':'+a+' · '+s,[+n,+a]]})
 ].map(x=>[...x,clean(x[0])])).catch(()=>{cache=null;return []})
}
function open28(){
 if($('.find28'))return
 const d=el('dialog',null,'find28'),top=el('div',null,'tabs28'),body=el('div')
 d.dir=ar()?'rtl':'ltr';d.setAttribute('aria-label',t('Quick access','وصول سريع'))
 d.append(top,body);document.body.append(d);d.onclose=()=>d.remove()
 const go=k=>{d.close();if(Array.isArray(k))(window.jump28?window.jump28(k):window.goto19('Quran'));else if(k==='Monthly timetable')(window.month28?window.month28():window.goto19('Prayer times'));else window.goto19(k)}
 let ticket=0
 function search(){
  const id=++ticket,input=el('input'),list=el('div')
  input.type='search';input.placeholder=t('When is Maghrib? Search tools, surahs or 2:255','متى المغرب؟ ابحث عن أداة أو سورة أو آية');input.setAttribute('aria-label',input.placeholder)
  body.replaceChildren(input,list);input.focus()
  let data=[],pins=read('pins'),timer
  function draw(){
   const term=clean(input.value);list.replaceChildren()
   const answer=window.answer35?.(term,ar())
   if(answer){const p=el('p',answer);p.setAttribute('role','status');list.append(p,btn(t('Prayer times','مواقيت الصلاة'),()=>go('Prayer times')),btn(t('Contact','التواصل'),()=>go('Contact')));return}
   if(/^(why |is it |how |can i |when |what |هل |كيف |لماذا |متى )/.test(term)){
    list.append(el('p',t('I can answer simple center questions only.','أجيب عن الأسئلة البسيطة عن المركز فقط.')),btn(t('Ask the Sheikh','اسأل الشيخ'),()=>go('Ask the Sheikh')),btn(t('Contact','التواصل'),()=>go('Contact')));return
   }
   if(!term)for(const example of t(['When is Maghrib?','Fajr iqamah tomorrow','Address'],['متى المغرب؟','اقامة الفجر غدا','عنوان المسجد']))list.append(btn(example,()=>{input.value=example;draw()}))
   const show=i=>{
    const name=routes[i],row=el('div',null,'result28'),p=pins.includes(name)
    const star=btn(p?'★':'☆',()=>{pins=p?pins.filter(x=>x!==name):[...pins,name];save('pins',pins);draw()})
    star.setAttribute('aria-label',t('Favorite ','مفضل ')+t(name,arabic[i]));star.setAttribute('aria-pressed',String(p))
    row.append(btn(t(name,arabic[i]),()=>go(name)),star);list.append(row)
   }
   const matching=routes.map((k,i)=>i).filter(i=>clean(routes[i]+arabic[i]).includes(term))
   if(!term&&pins.length){list.append(el('h3',t('Favorites','المفضلة')));matching.filter(i=>pins.includes(routes[i])).forEach(show);list.append(el('h3',t('All tools','الأدوات')))}
   matching.filter(i=>term||!pins.includes(routes[i])).forEach(show)
   if(term){
    const hits=data.filter(x=>x[2].includes(term)).sort((a,b)=>Number(b[2].startsWith(term+' ·'))-Number(a[2].startsWith(term+' ·'))).slice(0,25)
    for(const [text,k] of hits)list.append(btn(text,()=>go(k)))
    for(const [cite,text] of window.ref28||[])if(clean(cite+' '+text+' hadith حديث').includes(term))list.append(el('p',cite+' · '+text))
    if(!list.childElementCount)list.append(el('p',data.length?t('No matches','لا نتائج'):t('Quran index unavailable or loading','فهرس القرآن غير متاح أو قيد التحميل')))
   }
  }
  const refresh35=()=>{if(input.isConnected&&window.answer35?.(clean(input.value),ar()))draw()}
  addEventListener('schedule35',refresh35);d.addEventListener('close',()=>removeEventListener('schedule35',refresh35),{once:true})
  input.oninput=()=>{clearTimeout(timer);timer=setTimeout(draw,120)}
  draw();library().then(x=>{if(ticket===id){data=x;draw()}})
 }
 function calendar(){
  const id=++ticket,field=el('input'),info=el('div')
  field.type='date';field.value=day(Date.now());field.setAttribute('aria-label',t('Lumberton date','التاريخ'))
  body.replaceChildren(el('h3',t('Lumberton · Eastern time','لومبرتون · التوقيت الشرقي')),field,info)
  function render(){
   const k=field.value;if(!k)return
   info.replaceChildren(el('p',new Intl.DateTimeFormat(ar()?'ar':'en',{calendar:'islamic-umalqura',dateStyle:'full',timeZone:zone}).format(new Date(k+'T12:00Z'))))
   const a=window.ICL_DAYS[k]
   if(a){
    const table=el('table')
    for(const row of [[t('Prayer','الصلاة'),t('Athan','الأذان'),t('Iqamah','الإقامة')],...[0,2,3,5,7,9].map((i,j)=>[t(['Fajr','Sunrise','Dhuhr','Asr','Maghrib','Isha'][j],['الفجر','الشروق','الظهر','العصر','المغرب','العشاء'][j]),clock(a[i]*1000),i===2?'—':clock(a[i+1]*1000)])]){
     const tr=el('tr');row.forEach(x=>tr.append(el('td',x)));table.append(tr)
    }
    info.append(table)
   }else info.append(el('p',t('No published timetable','الجدول غير متوفر')))
   const dow=new Date(k+'T12:00Z').getUTCDay()
   if(dow===5)info.append(el('p',t('Friday khutbah · ','خطبة الجمعة · ')+icl22.friday(k)))
   if([0,6].includes(dow))info.append(btn(t('Weekend school','مدرسة نهاية الأسبوع'),()=>go('Weekend school')))
   info.append(el('h3',t('Published events this month','فعاليات الشهر')))
   const events=feed.filter(x=>x.event_at&&day(x.event_at).startsWith(k.slice(0,7))).sort((a,b)=>Date.parse(a.event_at)-Date.parse(b.event_at))
   events.forEach(x=>info.append(btn(day(x.event_at)+' · '+clock(x.event_at)+' · '+(ar()&&x.title_ar||x.title),()=>{field.value=day(x.event_at);render()})))
   if(!events.length)info.append(el('p',t('No event listings available','لا توجد فعاليات متاحة')))
   info.append(btn(t('View monthly timetable','عرض الجدول الشهري'),()=>go('Monthly timetable')))
  }
  field.onchange=render;render();(window.feed28||window.feed30)('Homepage').then(x=>{feed=x;if(id===ticket)render()})
 }
 function alerts(){
  ++ticket
  const s=window.alerts28?.()||{},now=Date.now()
  body.replaceChildren(el('h3',t('This device','هذا الجهاز')),el('p',s.on?t('Background alerts enabled','تنبيهات الخلفية مفعّلة'):t('Background alerts off or connecting','التنبيهات متوقفة أو قيد الاتصال')),btn(t('Manage reminders and device tests','إدارة التنبيهات واختبار الأجهزة'),()=>go('Reminders')),el('h3',t('Upcoming selections · ET','التنبيهات القادمة')))
  const upcoming=[]
  for(const e of window.ICL.events){
   if(s.muted?.includes(e.prayer)||e.kind==='sunrise')continue
   if(s.options?.[e.kind])upcoming.push([e.time*1000,e.prayer+' · '+e.kind])
   if(e.kind==='athan'&&s.options?.early)upcoming.push([e.time*1000-600000,e.prayer+' · −10 min'])
  }
  const next=upcoming.filter(x=>x[0]>now).sort((a,b)=>a[0]-b[0]).slice(0,7)
  next.forEach(([ms,title])=>body.append(el('p',day(ms)+' · '+clock(ms)+' · '+title)))
  if(!next.length)body.append(el('p',t('No reminders selected or times unavailable','لا تنبيهات متاحة')))
  body.append(el('h3',t('Alert attempts on this page','محاولات التنبيه على الصفحة')))
  const items=read('alerts');for(const x of items)body.append(el('p',day(x.ms)+' · '+clock(x.ms)+' · '+x.title))
  if(items.length)body.append(btn(t('Clear history','مسح السجل'),()=>{save('alerts',[]);alerts()}))
  body.append(el('small',t('Local history only. Background delivery is not confirmed here.','سجل محلي فقط ولا يؤكد تسليم تنبيهات الخلفية.')))
 }
 for(const [label,fn] of [[t('Search','بحث'),search],[t('Calendar','التقويم'),calendar],[t('Alerts','التنبيهات'),alerts]]){
  const b=btn(label,()=>{top.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));fn()});top.append(b)
 }
 const close=btn('×',()=>d.close());close.setAttribute('aria-label',t('Close','إغلاق'));top.append(close);d.showModal();top.firstChild.click()
}
window.open28=open28
window.log28=title=>save('alerts',[{title,ms:Date.now()},...read('alerts')].slice(0,30))
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!$('dialog[open]')){e.preventDefault();open28()}})
let start
addEventListener('touchstart',e=>{const x=e.touches[0];start=e.touches.length===1&&x.clientX<32&&x.clientX>8&&!e.target.closest('dialog,input,textarea,select,.r16,.hz,iframe,table')&&window.back28?x:null},{passive:true})
addEventListener('touchend',e=>{const p=start;start=null;if(!p||!window.back28||$('dialog[open]')||visualViewport?.scale>1.01)return
 const x=e.changedTouches[0];if(x.clientX-p.clientX>95&&Math.abs(x.clientY-p.clientY)<45)window.back28()},{passive:true})
function settings(){
 const cfg=window.icl22?.settings.site||{}
 document.documentElement.classList.toggle('calm28',cfg.motion28==='Off')
 for(const key of ['services20','education20','visit20'])document.documentElement.classList.toggle('hide'+key,cfg[key]==='Off')
}
settings();addEventListener('icl-settings22',settings)
})()
