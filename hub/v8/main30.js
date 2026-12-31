(()=>{
const prefs=()=>{try{return localStorage.getItem('icl.easy30')||'normal'}catch{return 'normal'}}
const apply=v=>{document.documentElement.dataset.easy30=v;try{localStorage.setItem('icl.easy30',v)}catch{}}
apply(prefs())
const day=d=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/New_York'}).format(d)
window.mount30=(el,ar,place,go)=>{
 const t=(e,a)=>ar?a:e
 const make=(p,k,text)=>{let e=document.createElement(k);if(text)e.textContent=text;p.append(e);return e}
 const btn=(p,s,f)=>{let b=make(p,'button',s);b.type='button';b.onclick=f;return b}
 const detail=(p,title)=>{let d=make(p,'details');make(d,'summary',title);return d}
 el.replaceChildren();el.dir=ar?'rtl':'ltr'
 let timer,feed35
 if(place==='home'){
 btn(el,t('Ask the center','اسأل المركز'),()=>window.open28())
 const status=make(el,'small','');status.dataset.sync35='';queueMicrotask(window.show35)
 const today=detail(el,t('Today at the masjid','اليوم في المسجد')),list=make(today,'ul')
 let events=[],last=''
 function render(){
 const now=new Date(),key=day(now),k=key+now.getHours()+'-'+now.getMinutes()
 const times=window.icl22?.settings?.['prayer-'+key]||{}
 const fingerprint=k+JSON.stringify(times)+events.length
 if(fingerprint===last)return
 last=fingerprint;list.replaceChildren()
 const dow=new Date(key+'T12:00Z').getUTCDay()
 const clock=d=>d.toLocaleTimeString(ar?'ar':'en-US',{timeZone:'America/New_York',hour:'numeric',minute:'2-digit'})
 const rows=[]
 if(dow===5)rows.push(t('Friday khutbah','خطبة الجمعة')+' · '+(times.Friday||'13:00'))
 if([0,6].includes(dow))rows.push(t('Weekend school · 10 AM to Dhuhr','مدرسة نهاية الأسبوع · العاشرة صباحاً حتى الظهر'))
 rows.push(t('Recreation Center · Between Maghrib and Isha','المركز الترفيهي · بين المغرب والعشاء'))
 for(const p of events)if(p.event_at&&Number.isFinite(Date.parse(p.event_at))&&day(new Date(p.event_at))===key&&Date.parse(p.starts)<=Date.now()&&Date.parse(p.ends)>Date.now())rows.push(clock(new Date(p.event_at))+' · '+(ar&&p.title_ar||p.title))
 for(const row of new Set(rows))make(list,'li',row)
 }
 render();timer=setInterval(render,30000)
 const refresh=()=>window.feed30?.('Homepage').then(x=>{events=x;last='';render()})
 feed35=()=>{if(today.open)refresh()};addEventListener('feed35',feed35);today.ontoggle=()=>{if(today.open)refresh()}
 btn(today,t('All events','كل الفعاليات'),()=>go('Events'))
 const visit=detail(el,t('First visit','زيارتك الأولى'))
 make(visit,'strong',t('104 S Chestnut St, Lumberton, NC','١٠٤ شارع تشستنَت الجنوبي، لومبرتون'))
 make(visit,'p',t('Plan to arrive a few minutes early. Follow posted parking signs and keep entrances clear. Call ahead for accessible parking or entry information.','احضر قبل الصلاة بدقائق واتبع لوحات الوقوف واترك المداخل مفتوحة. اتصل للاستفسار عن سهولة الدخول والمواقف.'))
 make(visit,'p',t('Please silence your phone and leave shoes outside the prayer area. Visitors are welcome to ask for guidance. The sheikh is often here around Maghrib and Isha.','يرجى وضع الهاتف على الصامت وخلع الحذاء قبل دخول المصلى. نرحب باستفسارات الزوار وغالباً ما يحضر الشيخ وقت المغرب والعشاء.'))
 make(visit,'a',t('Directions','الاتجاهات')).href='https://maps.google.com/?q=104+S+Chestnut+St+Lumberton+NC'
 make(visit,'a','(910) 802-3212').href='tel:+19108023212'
 make(visit,'a',t('Email the center','البريد الإلكتروني')).href='mailto:islamiclumberton@gmail.com'
 }
 if(place!=='alerts'){
 const settings=place==='home'?detail(el,t('Easy reading','سهولة القراءة')):el
 const label=make(settings,'label',t('Text and controls','النص والأزرار')),select=make(label,'select')
 for(const [key,e,a] of [['normal','Standard','عادي'],['large','Large','كبير'],['easy','Senior mode · large and simple','وضع مبسط بخط كبير']])select.add(new Option(t(e,a),key))
 select.value=prefs();select.onchange=()=>{apply(select.value);document.querySelectorAll('.panel30 select').forEach(s=>s.value=select.value)}
 const quick=make(settings,'div')
 for(const [page,a] of [['Prayer times','الصلاة'],['Quran','القرآن'],['Contact','التواصل']])btn(quick,t(page,a),()=>page==='Prayer times'&&place==='home'?document.getElementById('prayers').scrollIntoView({block:'center'}):go(page))
 if(place==='home'&&matchMedia('(max-width:700px)').matches){
  const more=detail(el,t('Visitor & reading options','للزائر وإعدادات القراءة'))
  const rows=Array.from(el.children).filter(x=>x.tagName==='DETAILS'&&x!==more)
  for(const row of rows.slice(1))more.append(row)
 }
 if(place==='home')return()=>{removeEventListener('feed35',feed35);clearInterval(timer)}
 const version=make(el,'p',t('App version 38','الإصدار ٣٨'))
 version.setAttribute('role','status')
 btn(el,t('Check for updates','تحقق من التحديثات'),async e=>{
 const b=e.currentTarget;b.disabled=true
 try{
 const r=await fetch('./index.html?check='+Date.now(),{cache:'no-store'})
 if(!r.ok)throw Error()
 const html=await r.text(),m=html.match(/hub\/v8\/app\.js\?v=(\d+)/)
 if(!m)throw Error()
 const reg=await navigator.serviceWorker?.getRegistration('./')
 if(reg)await reg.update()
 if(+m[1]>38){
 version.textContent=t('Update available. Save your work before reloading.','تحديث متاح. احفظ عملك قبل إعادة التحميل.')
 btn(version,t('Reload','إعادة تحميل'),()=>location.reload())
 }else version.textContent=t('Version 38 · Checked just now','الإصدار ٣٨ · تم التحقق الآن')
 }catch{version.textContent=t('Could not check. Try again online.','تعذر التحقق. حاول عند الاتصال.')}finally{b.disabled=false}
 })
 }
 if(place==='alerts'){
  const preferences=detail(el,t('Athan sound by prayer','صوت الأذان لكل صلاة'))
  make(preferences,'p',t('Plays here while this page is open and Athan audio is enabled. Background alerts use your system sound.','يعمل الصوت عند فتح الصفحة وتفعيل الأذان. التنبيهات في الخلفية تستخدم صوت الجهاز.'))
  for(const [id,label] of Object.entries({Fajr:'الفجر',Dhuhr:'الظهر',Asr:'العصر',Maghrib:'المغرب',Isha:'العشاء'})){
   const row=make(preferences,'label',t(id,label)),sel=make(row,'select')
   for(const [key,en,arabic] of [['short','Four takbirs','أربع تكبيرات'],['full','Full Athan','الأذان الكامل'],['silent','No in-page audio','بدون صوت في الصفحة']])sel.add(new Option(t(en,arabic),key))
   try{sel.value=localStorage.getItem('icl.sound36.'+id)||'short'}catch{}
   sel.onchange=()=>{try{localStorage.setItem('icl.sound36.'+id,sel.value)}catch{sel.value='short'}}
  }
 }
 const d=detail(el,t('Notification check','فحص التنبيهات')),out=make(d,'div')
 out.setAttribute('role','status')
 function check(){
 const info=window.push30?.()||{},perm=window.Notification?.permission
 out.replaceChildren()
 const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1
 if(ios&&!navigator.standalone&&!matchMedia('(display-mode: standalone)').matches)make(out,'p',t('Open the app from your Home Screen to check iPhone alerts.','افتح التطبيق من الشاشة الرئيسية لفحص التنبيهات.'))
 for(const [name,val] of [[t('Internet connection','الاتصال'),navigator.onLine],[t('Notifications allowed','إذن التنبيهات'),perm==='granted'],['OneSignal',info.ready],[t('Active device subscription','اشتراك الجهاز'),info.active],[t('Athan selected','الأذان'),info.athan],[t('Iqamah selected','الإقامة'),info.iqamah]])make(out,'p',name+' · '+(val?t('Yes','نعم'):t('No or unavailable','لا أو غير متاح')))
 make(out,'p',t('This checks device settings. Use Test alert in Reminders to check delivery.','هذا فحص للإعدادات. استخدم اختبار التنبيه للتحقق من الوصول.'))
 }
 d.ontoggle=check;btn(d,t('Check again','إعادة الفحص'),check)
 if(place!=='alerts')btn(d,t('Open reminders','فتح التنبيهات'),()=>go('Reminders'))
}
})()
