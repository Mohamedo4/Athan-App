(() => {
  const el = id => document.getElementById(id);
  const ar = () => document.documentElement.lang === 'ar';
  const msg = (en, arabic) => ar() ? arabic : en;
  const names = {Fajr:'الفجر', Dhuhr:'الظهر', Asr:'العصر', Maghrib:'المغرب', Isha:'العشاء'};
  const audio = el('athan-player');
  let events = [], sound = false, lastTick = Date.now()/1000, lastFetch = 0, loading = false;
  let push, audioError = false, pushError = false;
  function tick() {
    const now = Date.now()/1000;
    const next = events.find(e => e.time > now);
    el('event-name').textContent = next
      ? (ar() ? (next.kind === 'athan' ? 'الأذان القادم: ' : 'الإقامة القادمة: ') + names[next.prayer]
              : next.prayer + (next.kind === 'athan' ? ' athan in' : ' iqamah in'))
      : msg('See the official timetable below','راجع الجدول الرسمي أدناه');
    let sec = next ? Math.ceil(next.time-now) : 0;
    el('remaining').textContent = next ? [Math.floor(sec/3600), Math.floor(sec/60)%60, sec%60]
      .map(n=>String(n).padStart(2,'0')).join(':') : '—';
    const due = events.find(e => e.kind === 'athan' && lastTick < e.time && e.time <= now && now-e.time < 5);
    lastTick = now;
    if (due && sound && !document.hidden) {
      audio.currentTime=0;
      audio.play().catch(()=>{sound=false;audioError=true;controls();});
    }
    if(!document.hidden && Date.now()-lastFetch > 15*60*1000) refresh();
  }
  function controls(){
    el('sound').textContent = sound ? msg('Turn off athan audio','إيقاف صوت الأذان') : msg('Enable & preview athan audio','تفعيل صوت الأذان ومعاينته');
    el('sound').setAttribute('aria-pressed',String(sound));
    el('audio-status').textContent=audioError?msg('Audio could not play. Tap to retry.','تعذر تشغيل الصوت. اضغط للمحاولة.'):'';
    const on=!!push?.User.PushSubscription.optedIn;
    el('push').textContent=on?msg('Turn off prayer notifications','إيقاف إشعارات الصلاة'):msg('Enable prayer notifications','تفعيل إشعارات الصلاة');
    el('push').setAttribute('aria-pressed',String(on));
    el('push-status').textContent=pushError?msg('Check notification permissions and try again.','تحقق من أذونات الإشعارات وحاول مجددًا.'):'';
  }
  async function refresh() {
    if(loading) return;
    loading=true;lastFetch=Date.now();
    try {
      const res=await fetch('./prayer/times.json',{cache:'no-store'});
      if(res.ok) {const data=await res.json();if(Array.isArray(data))events=data;}
    } catch {} finally {loading=false;}
    tick();
  }
  el('sound').onclick=async()=>{
    audioError=false;
    if(sound){sound=false;audio.pause();}
    else {try{audio.currentTime=0;await audio.play();sound=true;}catch{audioError=true;}}
    controls();
  };
  const appId=el('push').dataset.appId;
  if (/^[0-9a-f-]{36}$/i.test(appId)) {
    const sdk=document.createElement('script');
    sdk.src='https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js';
    window.OneSignalDeferred=window.OneSignalDeferred||[];
    window.OneSignalDeferred.push(async os=>{
      try{
        if(!os.Notifications.isPushSupported())return;
        const dir=new URL('./prayer/',document.baseURI).pathname;
        await os.init({appId,serviceWorkerPath:dir+'OneSignalSDKWorker.js',serviceWorkerParam:{scope:dir}});
        push=os;
        el('push').hidden=false;
        push.User.PushSubscription.addEventListener('change',controls);
        controls();
      }catch{pushError=true;controls();}
    });
    document.head.append(sdk);
  }
  el('push').onclick=async()=>{
    el('push').disabled=true;pushError=false;
    try{
      const sub=push.User.PushSubscription;
      if(sub.optedIn)await sub.optOut();
      else {await sub.optIn();if(Notification.permission!=='granted')pushError=true;}
    }catch{pushError=true;}
    el('push').disabled=false;controls();
  };
  new MutationObserver(()=>{controls();tick();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick();});
  controls();tick();setInterval(tick,1000);
})();
