const hub = (() => {
  const id = key => document.getElementById(key);
  const ar = () => document.documentElement.lang === 'ar';
  const t = (en,arabic) => ar() ? arabic : en;
  const node = (type, text) => {
    const el = document.createElement(type);
    if (text !== undefined) el.textContent = text;
    return el;
  };
  const zone = 'America/New_York';
  const keyDate = new Intl.DateTimeFormat('sv-SE',{timeZone:zone});
  const day = date => keyDate.format(date);
  const dateText = (date, opts) => new Intl.DateTimeFormat(t('en-US','ar-EG'),{timeZone:zone,...opts}).format(date);
  const time = date => dateText(date,{hour:'numeric',minute:'2-digit'});
  const longDate = date => dateText(date,{weekday:'long',month:'long',day:'numeric'});
  const save = (key,value) => { try {localStorage.setItem('icl.'+key,value);} catch {} };
  const read = key => { try {return localStorage.getItem('icl.'+key);} catch {return null;} };
  const storedTheme = read('theme');
  const preference = matchMedia('(prefers-color-scheme: dark)');
  function theme(dark) {
    document.documentElement.classList.toggle('dark',dark);
    id('theme').setAttribute('aria-pressed',String(dark));
  }
  theme(storedTheme ? storedTheme==='dark' : preference.matches);
  preference.onchange = () => {if (!read('theme')) theme(preference.matches);};
  id('theme').addEventListener('click',()=>save('theme',document.documentElement.classList.contains('dark')?'dark':'light'));
  const mobile = id('hamburger');
  function menu(open) {
    mobile.setAttribute('aria-expanded',String(open));
    id('main-nav').classList.toggle('expanded',open);
  }
  mobile.onclick = () => menu(mobile.getAttribute('aria-expanded')!=='true');
  id('main-nav').addEventListener('click',e=>{
    if(e.target.closest('a,[data-popup]')) menu(false);
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false);});
  let position=0,rotation;
  const heroImage=document.querySelector('.hall img');
  // Additional views from anonymous contributors to Prayers Connect, mosque 84088173.
  const photos=[
    {url:heroImage.src,alt:heroImage.alt},
    {url:'./hub/v8/assets/wide-hall.webp',remote:'https://images.prayersconnect.com/cdn-cgi/image/quality=90/xrsm7xol1pzid6jitin1jjnttk2w',alt:'Carpeted prayer rows inside the Islamic Center of Lumberton'},
    {url:'./images/prayer-hall.jpg',alt:heroImage.alt},
    {url:'./hub/v8/assets/front-hall.webp',remote:'https://images.prayersconnect.com/cdn-cgi/image/quality=90/27ug8a5pnz1pdouf9weyxkaoe3dc',alt:'The minbar and the front of the prayer hall'}
  ];
  const builtIn=photos.length;
  let change=0;
  window.addEventListener('icl-gallery',e=>{
    photos.splice(builtIn,photos.length,...e.detail);
    if(position>=photos.length){position=-1;flip();}
  });
  function flip(){
    const request=++change;
    let remaining=photos.length;
    function advance(){
      if(request!==change || !remaining--)return;
      position=(position+1)%photos.length;
      const item=photos[position], next=new Image();
      next.onload=()=>{
        if(request===change)Object.assign(heroImage,{src:next.src,alt:item.alt});
      };
      next.onerror=()=>{
        if(request!==change)return;
        if(item.remote && next.src!==item.remote)next.src=item.remote;
        else advance();
      };
      next.src=item.url;
    }
    advance();
  }
  id('photo').onclick = flip;
  id('cycle').onclick = () => {
    if (rotation) { clearInterval(rotation); rotation=null; }
    else {flip();rotation=setInterval(flip,7500);}
    id('cycle').setAttribute('aria-pressed',String(Boolean(rotation)));
    id('cycle').textContent = rotation?t('Pause','إيقاف'):t('Slideshow','عرض الشرائح');
  };
  let schedule=[], chosen='', last='', posts=[];
  const names = {Fajr:'الفجر',Sunrise:'الشروق',Dhuhr:'الظهر',Asr:'العصر',Maghrib:'المغرب',Isha:'العشاء'};
  const at = item => new Date(item.time*1000);
  const days = () => [...new Set(schedule.map(item=>day(at(item))))];
  function renderBoard(next) {
    const today = day(new Date());
    const available = days();
    if(!available.includes(today)){
      id('board').hidden = true;
      document.querySelector('.widget').hidden = false;
      return;
    }
    if(!available.includes(chosen)) chosen=today;
    const index=available.indexOf(chosen);
    id('prev-day').disabled=index===0;
    id('next-day').disabled=index===available.length-1;
    id('selected-day').textContent=longDate(new Date(chosen+'T12:00:00Z'));
    id('board').hidden=false;
    document.querySelector('.widget').hidden=true;
    id('rows').replaceChildren();
    const entries=schedule.filter(e=>day(at(e))===chosen);
    for(const start of entries.filter(e=>e.kind!=='iqamah')){
      const end=entries.find(e=>e.prayer===start.prayer && e.kind==='iqamah');
      const row=node('tr');
      if(next && (start===next||end===next)) row.className='upcoming';
      row.append(node('th',ar()?names[start.prayer]:start.prayer),node('td',time(at(start))),node('td',end?time(at(end)):'—'));
      row.dataset.prayer=start.prayer;
      row.dataset.until=(end||start).time;
      row.dataset.start=start.time;
      id('rows').append(row);
    }
  }
  const nextEvent=()=>schedule.find(e=>e.kind!=='sunrise' && e.time>Date.now()/1000);
  function choose(offset) {
    const list=days();
    chosen=offset ? list[list.indexOf(chosen)+offset] : day(new Date());
    renderBoard(nextEvent());
  }
  id('prev-day').onclick=()=>choose(-1);
  id('next-day').onclick=()=>choose(1);
  id('selected-day').onclick=()=>choose(0);
  const tv=id('tv');
  function display(on){
    document.body.classList.toggle('display-mode',on);
    tv.textContent=on?t('Exit display','خروج'):t('Masjid display','عرض شاشة المسجد');
    tv.setAttribute('aria-pressed',String(on));
    choose(0);
    window.dispatchEvent(new CustomEvent("display-mode",{detail:on}));
    if(on) {
      window.scrollTo(0,0);
      document.documentElement.requestFullscreen?.().catch(()=>{});
    } else if(document.fullscreenElement) document.exitFullscreen().catch(()=>{});
  }
  tv.onclick=()=>display(!document.body.classList.contains('display-mode'));
  document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)display(false);});
  document.addEventListener('keydown',e=>{if(e.key==='Escape' && document.body.classList.contains('display-mode'))display(false);});
  function dateRefresh(){
    const now=new Date();
    id('dates').textContent=longDate(now)+' · '+dateText(now,{calendar:'islamic-umalqura',year:'numeric',month:'long',day:'numeric'});
  }
  window.addEventListener('icl-clock',({detail:{events,now,next}})=>{
    const current=day(new Date());
    const signature=current+'-'+next?.time+'-'+ar();
    if(last!==signature||events!==schedule) {
      if(!last.startsWith(current)) chosen=current;
      schedule=events;
      last=signature;
      dateRefresh();
      renderBoard(next);
      community();
    }
    const previous=events.slice(0,events.indexOf(next)).reverse().find(e=>e.kind!=='sunrise');
    let start=previous?.time;
    if(!previous && next){
      // At 05:00 UTC Lumberton is at midnight or 1 a.m., before any DST change.
      const probe=new Date(day(at(next))+'T05:00:00Z');
      start=+probe/1000-3600*Number(dateText(probe,{hour:'numeric',hourCycle:'h23',numberingSystem:'latn'}));
    }
    const percent=next?Math.min(100,Math.max(0,100*(now-start)/(next.time-start))):0;
    id('dial').style.setProperty('--progress',percent+'%');
  });
  function friday() {
    const now = new Date();
    const base = new Date(day(now)+'T12:00:00Z');
    base.setUTCDate(base.getUTCDate()+(5-base.getUTCDay()+7)%7);
    const noonHour = Number(dateText(base,{hour:'numeric',hourCycle:'h23',numberingSystem:'latn'}));
    const setTime=()=>{
     const [hh,mm]=(window.icl22?.friday(day(base))||'13:00').split(':').map(Number)
     base.setUTCHours(12+hh-Number(dateText(base,{hour:'numeric',hourCycle:'h23',numberingSystem:'latn'})),mm)
    }
    setTime()
    if(base<=now){base.setUTCDate(base.getUTCDate()+7);base.setUTCHours(12,0);setTime()}
    return base;
  }
  const stamp = d=>d.toISOString().replace(/[-:]/g,'').replace(/\.\d+Z/,'Z');
  function calendarFile(event) {
    const clean = text=>text.replace(/([,;\\])/g,'\\$1').replace(/[\r\n]+/g,'\\n');
    const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//ICL//Community//EN','BEGIN:VEVENT',
      'UID:'+event.id+'@icl-lumberton','DTSTAMP:'+stamp(new Date()),'DTSTART:'+stamp(event.date),
      'SUMMARY:'+clean(event.title),'LOCATION:104 South Chestnut Street\\, Lumberton NC 28358'];
    if(event.end)lines.push('DTEND:'+stamp(event.end));
    lines.push('END:VEVENT','END:VCALENDAR','');
    const link=node('a');
    link.href=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/calendar;charset=utf-8'}));
    link.download='Lumberton-'+day(event.date)+'.ics';
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),3000);
  }
  function community(){
    const upcoming=friday();
    const list=[{id:'khutbah-'+day(upcoming),title:t('Friday khutbah','خطبة الجمعة'),date:upcoming,body:t('Join us for the khutbah, followed by Jumu’ah prayer.','انضموا إلينا لخطبة الجمعة ثم الصلاة.')}];
    const notices=id('notices');
    notices.replaceChildren();
    for(const p of posts){
      if(p.kind==='notice'){
        const box=node('article');box.append(node('h3',p.title),node('p',p.body));notices.append(box);
      }
      if(p.kind==='event' && Date.parse(p.starts)>Date.now())list.push({...p,date:new Date(p.starts),rsvp:true});
    }
    notices.hidden=!notices.childElementCount;
    id('events').replaceChildren();
    for(const event of list.sort((a,b)=>a.date-b.date)){
      const card=node('article');card.className='card';
      const add=node('button',t('Add to calendar','أضف إلى التقويم'));
      add.onclick=()=>calendarFile(event);
      card.append(node('small',longDate(event.date)),node('h3',event.title),node('strong',time(event.date)+(event.end?' – '+time(event.end):'')),node('p',event.body),add);
      if(event.rsvp){
        const join=node('button',t('RSVP','تأكيد الحضور'));
        join.onclick=()=>window.dispatchEvent(new CustomEvent('join-event',{detail:event}));
        card.append(join);
      }
      id('events').append(card);
    }
    const play=node('article');
    play.className='card';
    const details=node('a',t('Recreation details →','تفاصيل الترفيه ←'));
    details.href='#recreation';
    play.append(node('h3',t('Recreation Center','مركز الترفيه')),
      node('strong',t('Between Maghrib and Isha','بين صلاتي المغرب والعشاء')),
      node('p',t('Children can drop in to play. No registration needed.','يمكن للأطفال الحضور للعب دون تسجيل مسبق.')),details);
    id('events').append(play);
    const school=node('a',t('Weekend school · Saturdays & Sundays →','مدرسة نهاية الأسبوع · السبت والأحد ←'));
    school.href='#school';school.className='service-card';
    id('events').append(school);
  }
  new MutationObserver(community).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  setInterval(community,60000);
  dateRefresh();community();
  return {id,t,node,day,ar,save,read,dateText,setPosts(data){posts=data;community();}};
})();
