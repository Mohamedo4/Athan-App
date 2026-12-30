var originals22=[];
(() => {
  const el = id => document.getElementById(id);
  const ar = () => document.documentElement.lang === 'ar';
  const msg = (en, arabic) => ar() ? arabic : en;
  const names = {Fajr:'الفجر', Dhuhr:'الظهر', Asr:'العصر', Maghrib:'المغرب', Isha:'العشاء'};
  const audio = el('athan-player');
  const preference = 'icl.athan.enabled';
  const appId = el('push').dataset.appId;
  const configured = /^[0-9a-f-]{36}$/i.test(appId);
  let events = [], sound = false, lastTick = Date.now()/1000, lastFetch = 0, loading = false;
  let push, state = configured ? 'loading' : 'setup';
  let blocked = false, storageError = false;
  try { sound = localStorage.getItem(preference) === 'yes'; } catch { storageError = true; }

  const banner=el('alert-box'),info=el('alert-info');
  let popup=false,hideTimer;
  const options={};
  for(const box of document.querySelectorAll('#kinds input')){
    const id=box.id.slice(7);
    options[id]=box.checked;
    try{const v=localStorage.getItem('icl.'+id+'Notice');if(v!==null)options[id]=v==='yes'}catch{}
  }
  try{popup=localStorage.getItem('icl.popup')==='yes'}catch{}
  const listen=el('listen-now');
  if(listen && new URL(location.href).searchParams.get('listen')==='1'){
    const u=new URL(location.href);u.searchParams.delete('listen');history.replaceState(history.state,'',u);
    listen.showModal();
    el('start-clip').onclick=()=>audio.paused?playClip():stopAudio();
    audio.addEventListener('playing',()=>el('start-clip').textContent='■ Stop · إيقاف');
    audio.addEventListener('pause',()=>el('start-clip').textContent='▶ Play Athan · تشغيل الأذان');
    audio.addEventListener('error',()=>el('start-clip').textContent='Retry · حاول مرة أخرى');
    el('leave-clip').onclick=()=>listen.close();
    listen.onclose=stopAudio;
  }
  const subscribed=()=>!!push?.User.PushSubscription.optedIn&&window.Notification?.permission==='granted';
  const status=text=>{info.textContent=text};
  function popupControls(){
    el('local-alert').textContent=popup?msg('Page alerts on · Turn off','إيقاف تنبيهات الصفحة'):msg('Enable page alerts','تفعيل تنبيهات الصفحة');
    el('local-alert').setAttribute('aria-pressed',String(popup));
    el('local-alert').hidden=subscribed();if(subscribed())window.icl22?.hit('Push enabled');
  }
  function showBanner(title){
    banner.querySelector('strong').textContent=title;
    banner.hidden=false;
    clearTimeout(hideTimer);hideTimer=setTimeout(()=>banner.hidden=true,15000);
  }
  banner.querySelector('button').onclick=()=>banner.hidden=true;
  async function displayNotice(title,tag,test=false){
    if(!document.hidden||test)showBanner(title);
    const text=msg('Islamic Center of Lumberton','المركز الإسلامي في لومبرتون');
    if(window.Notification?.permission==='granted'){
      const opts={body:text,tag,icon:new URL('./prayer/touch-icon.png',document.baseURI).href};
      try{
        if(navigator.serviceWorker){
          const reg=await navigator.serviceWorker.register('./prayer/alerts/worker.js',{scope:'./prayer/alerts/'});
          if(!reg.active)await new Promise((resolve,reject)=>{
            const worker=reg.installing||reg.waiting||reg.active;
            if(worker?.state==='activated')return resolve();
            if(!worker)return reject();
            const timer=setTimeout(reject,5000);
            worker.addEventListener('statechange',()=>{if(worker.state==='activated'){clearTimeout(timer);resolve()}});
          });
          await reg.showNotification(title,opts);
        }else new Notification(title,opts);
        if(test)status(title+msg(' · Requested on this device.',' · طُلب التنبيه على هذا الجهاز.'));
        return;
      }catch{}
    }
    if(test&&window.Notification?.permission==='granted'){
      status(msg('Browser alert unavailable. Check notification settings or try again.','تعذّر عرض إشعار المتصفح. تحقق من الإعدادات.'));return;
    }
    status(msg('In-page alerts only. Allow notifications in your browser or Home Screen app.','تنبيه داخل الصفحة فقط. اسمح بالإشعارات في المتصفح أو تطبيق الشاشة الرئيسية.'));
  }
  async function permit(){
    try{if(window.Notification?.permission==='default')await Notification.requestPermission()}catch{}
  }
  let serial=0, session=null, expiry
  const panel=el('linked-tests')
  const remoteStatus=(en,arabic)=>{if(panel)el('remote-status').textContent=msg(en,arabic)}
  window.push30=()=>({ready:!!push,active:!!device()&&window.Notification?.permission==='granted',athan:options.athan,iqamah:options.iqamah})
  const device=()=>subscribed()?push?.User.PushSubscription.id||'':''
  const explain=(code)=>{
    switch(code){
      case 'ready':return remoteStatus('Test alert now includes your registered devices for 15 minutes.','يشمل الاختبار أجهزتك المسجلة لمدة ١٥ دقيقة.')
      case 'accepted':return remoteStatus('OneSignal accepted the remote test. Check your other devices.','قبلت الخدمة طلب الاختبار. تحقق من أجهزتك الأخرى.')
      case 'partial':return remoteStatus('Some registrations may be inactive. Check OneSignal.','تحقق من الاشتراكات غير النشطة.')
      case 'inactive':return remoteStatus('No active recipients. Recheck the saved subscription IDs.','لا توجد اشتراكات نشطة. تحقق من المعرّفات.')
      case 'none':return remoteStatus('Only this device is registered. Add the other device’s ID.','أضف معرّف الجهاز الآخر.')
      case 'denied':return remoteStatus('Owner sign-in required. Check your credentials and access.','تحقق من تسجيل الدخول وصلاحيات المالك.')
      case 'setup':return remoteStatus('Owner tests need setup. See SETUP-15.md in the repository.','أكمل إعداد اختبار أجهزة المالك أولاً.')
      default:return remoteStatus('Remote test unconfirmed. Check OneSignal and the device-test function.','تعذّر تأكيد الاختبار. تحقق من إعداد الخدمة.')
    }
  }
  async function sendTest(s,data){
    const r=await fetch(s.url+'/functions/v1/device-test',{method:'POST',redirect:'error',cache:'no-store',
      headers:{apikey:s.key,Authorization:'Bearer '+s.token,'Content-Type':'application/json'},
      body:JSON.stringify(data),signal:AbortSignal.timeout(12000)})
    const result=await r.json()
    return result.code||(r.status===401?'denied':'setup')
  }
  function forget(){
    clearTimeout(expiry)
    const old=session
    session=null
    el('device-login').hidden=false;el('device-logout').hidden=true
    remoteStatus('Tests now run on this device only.','الاختبار على هذا الجهاز فقط.')
    if(old)fetch(old.url+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey:old.key,Authorization:'Bearer '+old.token},keepalive:true,redirect:'error'}).catch(()=>{})
  }
  if(panel){
    el('copy-device').onclick=async()=>{
      const id=device(), out=el('device-feedback')
      if(!id){out.textContent=msg('Enable background notifications first. Wait a few seconds, then retry.','فعّل إشعارات الخلفية أولاً ثم حاول مجددًا.');return}
      try{await navigator.clipboard.writeText(id);out.textContent=msg('Device ID copied.','تم نسخ المعرّف.')}
      catch{out.textContent=id}
      setTimeout(()=>out.textContent='',30000)
    }
    el('device-logout').onclick=forget
    addEventListener('pagehide',()=>{if(session)forget()})
    el('device-login').onsubmit=async e=>{
      e.preventDefault()
      const f=e.target,btn=f.querySelector('button')
      if(btn.disabled||session)return
      btn.disabled=true
      remoteStatus('Checking owner access…','جارٍ التحقق…')
      try{
        const {url,key}=await (await fetch('./hub/config.json',{cache:'no-store'})).json()
        if(!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)||!key?.startsWith('sb_publishable_'))return explain('setup')
        const auth=await fetch(url+'/auth/v1/token?grant_type=password',{method:'POST',redirect:'error',cache:'no-store',
          headers:{apikey:key,'Content-Type':'application/json'},body:JSON.stringify({email:f.elements[0].value,password:f.elements[1].value})})
        if(!auth.ok)return explain('denied')
        const {access_token:token}=await auth.json()
        const candidate={url,key,token,until:Date.now()+900000}
        const code=await sendTest(candidate,{check:true})
        if(code==='ready'){
          session=candidate;expiry=setTimeout(forget,900000)
          f.hidden=true;el('device-logout').hidden=false
        }
        explain(code)
      }catch{explain('setup')}finally{f.reset();btn.disabled=false}
    }
  }
  el('test-alert').onclick=async()=>{
    const btn=el('test-alert')
    if(btn.disabled)return
    btn.disabled=true
    try{
      const n=++serial
      const id=crypto.randomUUID()
      if(session&&Date.now()>=session.until)forget()
      const active=session
      if(active){
        remoteStatus('Requesting a private test…','جارٍ إرسال اختبار خاص…')
        sendTest(active,{exclude:device(),requestId:id}).catch(()=>'unknown').then(code=>{
          if(session===active&&serial===n){if(code==='denied')forget();explain(code)}
        })
      }
      await permit()
      await displayNotice(msg('Lumberton · Test #','لومبرتون · اختبار ')+n,'icl-test-'+id,true)
    }finally{btn.disabled=false}
  };
  el('local-alert').onclick=async()=>{
    popup=!popup;
    try{localStorage.setItem('icl.popup',popup?'yes':'no')}catch{}
    popupControls();
    if(popup)await permit();
    status(popup?msg('Keep this page open for page alerts.','اترك الصفحة مفتوحة لتلقي تنبيهاتها.'):msg('Page alerts off.','تنبيهات الصفحة متوقفة.'));
  };
  for(const name of Object.keys(options)){
    const box=el('notify-'+name);
    box.checked=options[name];
    box.onchange=()=>{
      options[name]=box.checked;
      try{localStorage.setItem('icl.'+name+'Notice',box.checked?'yes':'no')}catch{}
      syncChoices();
    };
  }
  function stopAudio() {
    audio.pause();
    audio.currentTime = 0;
  }

  async function playClip(prayer) {
    let type='short'
    if(prayer)try{type=localStorage.getItem('icl.sound36.'+prayer)||'short'}catch{}
    if(type==='silent')return
    const src=type==='full'?'./prayer/athan.mp3':'./prayer/madinah.mp3'
    if(audio.getAttribute('src')!==src)audio.src=src
    blocked = false;
    audio.currentTime = 0;
    try {
      await audio.play();
    } catch (error) {
      if (error.name !== 'AbortError') blocked = true;
    }
    controls();
  }

  function tick() {
    const now = Date.now()/1000;
    if(originals22.length&&window.icl22)events=originals22.map(e=>({...e,time:window.icl22.slot(e)}))
    const next = events.find(e => e.time > now && e.kind !== 'sunrise');
    window.dispatchEvent(new CustomEvent('icl-clock',{detail:{events,now,next}}));
    el('event-name').textContent = next
      ? (ar() ? (next.kind === 'athan' ? 'الأذان القادم: ' : 'الإقامة القادمة: ') + names[next.prayer]
              : next.prayer + (next.kind === 'athan' ? ' athan in' : ' iqamah in'))
      : msg('See the official timetable below','راجع الجدول الرسمي أدناه');
    let sec = next ? Math.ceil(next.time-now) : 0;
    el('remaining').textContent = next ? [Math.floor(sec/3600), Math.floor(sec/60)%60, sec%60]
      .map(n=>String(n).padStart(2,'0')).join(':') : '—';
    const due = events.find(e => e.kind === 'athan' && lastTick < e.time && e.time <= now && now-e.time < 5);
    if(options.early&&popup&&!subscribed()){
      const soon=events.find(e=>e.kind==='athan'&&!muted.has(e.prayer)&&lastTick<e.time-600&&e.time-600<=now&&now-e.time+600<30);
      if(soon)displayNotice(msg(soon.prayer+' in 10 minutes',names[soon.prayer]+' بعد عشر دقائق'),'early-'+soon.time);
    }
    const alert=events.find(e=>options[e.kind]&&lastTick<e.time&&e.time<=now&&now-e.time<30&&!muted.has(e.prayer));
    if(alert&&popup&&!subscribed()){
      const title=msg(alert.prayer+(alert.kind==='athan'?' · Athan time':' · Iqamah now'),(alert.kind==='athan'?'حان وقت أذان ':'حان وقت إقامة ')+names[alert.prayer]);
      displayNotice(title,'icl-'+alert.time);
    }
    lastTick = now;
    if (due && options.athan && sound && !document.hidden && !muted.has(due.prayer)) playClip(due.prayer);
    if(!document.hidden && Date.now()-lastFetch > 15*60*1000) refresh();
  }
  function controls() {
    popupControls();
    el('sound').textContent = sound ? msg('Athan audio on · Turn off','صوت الأذان مفعّل · إيقاف') : msg('Enable athan audio','تفعيل صوت الأذان');
    el('sound').setAttribute('aria-pressed', String(sound));
    el('listen').textContent = audio.paused ? msg('Play four takbirs','تشغيل التكبيرات الأربع') : msg('Stop audio','إيقاف الصوت');
    el('audio-status').textContent = blocked ? msg('Tap Play four takbirs to allow playback.','اضغط على تشغيل التكبيرات للسماح بالصوت.') :
      storageError ? msg('This browser cannot save your audio preference.','تعذر حفظ إعداد الصوت في هذا المتصفح.') : '';
    const subscribed = !!push?.User.PushSubscription.optedIn && window.Notification?.permission === 'granted';
    el('push').hidden = !push;
    el('push').setAttribute('aria-pressed', String(subscribed));
    el('push').textContent = subscribed ? msg('Background alerts on · Turn off','الإشعارات مفعّلة · إيقاف') : msg('Enable background notifications','تفعيل إشعارات الصلاة');
    const notices = {
      setup: msg('Background notifications are awaiting setup by the center.','بانتظار تفعيل المركز للإشعارات.'),
      unsupported: msg('Use a compatible browser. On iPhone, open the Home Screen app.','استخدم متصفحًا متوافقًا. على آيفون افتح التطبيق من الشاشة الرئيسية.'),
      failed: msg('Could not connect to notifications. Reload to retry.','تعذر الاتصال بخدمة الإشعارات. أعد تحميل الصفحة.'),
      denied: msg('Allow notifications in your device settings, then try again.','اسمح بالإشعارات في إعدادات الجهاز ثم أعد المحاولة.'),
      waiting: msg('Waiting for subscription confirmation…','بانتظار تأكيد الاشتراك…')
    };
    el('push-status').textContent = notices[state] || '';
  }

  async function refresh() {
    if(loading) return;
    loading=true;lastFetch=Date.now();
    try {
      const res=await fetch('./prayer/times.json',{cache:'no-store'});
      if(res.ok) {const data=await res.json();if(Array.isArray(data))events=originals22=data;}
    } catch {} finally {loading=false;}
    tick();
  }
  for (const event of ['play', 'pause', 'ended']) audio.addEventListener(event, controls);
  el('listen').onclick = () => audio.paused ? playClip() : stopAudio();
  el('sound').onclick = () => {
    sound = !sound;
    try {
      localStorage.setItem(preference, sound ? 'yes' : 'no');
      storageError = false;
    } catch { storageError = true; }
    blocked = false;
    if (sound) playClip();
    else stopAudio();
    controls();
  };
  window.addEventListener('storage', event => {
    if (event.key !== preference) return;
    sound = event.newValue === 'yes';
    if (!sound) stopAudio();
    controls();
  });

  let muted = new Set();
  try { muted = new Set(JSON.parse(localStorage.getItem('icl.muted') || '[]')); } catch {}
  // Two numeric preference tags. Index order also appears in the scheduler and owner function.
  let pending;
  function syncChoices(){
    const note=el('choice-status');
    if(!note||!push?.User.PushSubscription.optedIn)return;
    clearTimeout(pending);
    const user=push.User;
    const old=['mute_athan','want_iqamah',...Object.keys(names).map(n=>'mute_'+n)].filter(k=>user.getTags()[k]!=null);
    if(old.length)user.removeTags(old);
    pending=setTimeout(()=>{
      if(!subscribed())return;
      const bits=list=>String(list.reduce((n,on,i)=>on?n+(1<<i):n,0));
      const tags={iclPrayer:bits([...Object.keys(names).map(n=>!muted.has(n)),options.athan,options.iqamah,options.early]),
        iclNews:bits(['friday','community','school','daily','season','urgent'].map(k=>options[k]))};
      try{
        const current=user.getTags();
        if(Object.keys(tags).some(k=>current[k]!==tags[k]))user.addTags(tags);
        note.textContent=msg('Saved on this device. Background changes may take a few minutes.','تم الحفظ على الجهاز. قد يستغرق التحديث بضع دقائق.');
      }catch{note.textContent=msg('Could not sync. Reopen this page online.','تعذّر التحديث. أعد فتح الصفحة عند الاتصال.')}
    },old.length?2500:250);
  }
  for (const [name,arabic] of Object.entries(names)) {
    const label = document.createElement('label');
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.checked = !muted.has(name);
    const text = document.createElement('span');
    const translate = () => { text.textContent = msg(name,arabic); };
    translate();
    new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    box.onchange = () => {
      if (box.checked) muted.delete(name); else muted.add(name);
      try { localStorage.setItem('icl.muted',JSON.stringify([...muted])); } catch { storageError=true; }
      syncChoices();
    };
    label.append(box,text);
    el('prayer-options').append(label);
  }

  function updateSubscription() {
    if(subscribed()){
      popup=false;
      try{localStorage.setItem('icl.popup','no')}catch{}
    }
    syncChoices();
    state = window.Notification?.permission === 'denied' ? 'denied' : 'ready';
    controls();
  }
  if (configured) {
    const sdk = document.createElement('script');
    sdk.src = 'https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js';
    sdk.onerror = () => { state = 'failed'; controls(); };
    window.OneSignalDeferred = window.OneSignalDeferred || [];
    window.OneSignalDeferred.push(async os => {
      try {
        if (!os.Notifications.isPushSupported()) {
          state = 'unsupported';
          controls();
          return;
        }
        const dir = new URL('./prayer/', document.baseURI).pathname;
        await os.init({appId, serviceWorkerPath:dir.slice(1)+'OneSignalSDKWorker.js', serviceWorkerParam:{scope:dir}});
        push = os;
        push.User.PushSubscription.addEventListener('change', updateSubscription);
        push.Notifications.addEventListener('permissionChange', updateSubscription);
        updateSubscription();
      } catch { state = 'failed'; controls(); }
    });
    document.head.append(sdk);
  }
  el('push').onclick = async () => {
    const sub = push.User.PushSubscription;
    const turnOn = !sub.optedIn || window.Notification?.permission !== 'granted';
    el('push').disabled = true;
    try {
      if (turnOn) await sub.optIn();
      else await sub.optOut();
      updateSubscription();
      if (turnOn && window.Notification?.permission === 'granted' && !sub.optedIn) state = 'waiting';
    } catch { state = window.Notification?.permission === 'denied' ? 'denied' : 'failed'; }
    finally { el('push').disabled = false; controls(); }
  };
  new MutationObserver(() => { controls(); tick(); }).observe(document.documentElement, {attributes:true,attributeFilter:['lang']});
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) { controls(); tick(); }
  });
  controls();
  tick();
  setInterval(tick, 1000);
})();
