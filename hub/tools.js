(() => {
  const {id,t,node,read,save,day,ar,dateText}=hub;
  const reminders=[
    ['Bukhari 5027','Learn the Quran and share what you learn.','تعلّم القرآن وعلّمه لغيرك.'],
    ['Bukhari 6018','Speak kindly, honor your guests and care for your neighbors.','قل خيرًا وأكرم ضيفك وأحسن إلى جارك.'],
    ['Muslim 1005','Every good deed is a form of charity.','كل معروف صدقة.'],
    ['Bukhari 13','Wish for others the good you wish for yourself.','أحب لأخيك ما تحب لنفسك.'],
    ['Bukhari 69','Make things easier for people and give them good news.','يسّر على الناس وبشّرهم.'],
    ['Muslim 2588','Giving in charity does not diminish wealth.','الصدقة لا تنقص المال.'],
    ['Bukhari 1','Consider your intention before you act.','استحضر النية قبل العمل.']
  ];
  function reflect(){
    const [reference,en,arabic]=reminders[Math.floor(Date.parse(day(new Date()))/86400000)%reminders.length];
    id('hadith').textContent=t(en,arabic);
    id('source').textContent=reference+' ↗';
    id('source').href='https://sunnah.com/'+reference.toLowerCase().replace(' ',':');
  }
  function holidays(){
    const special={'1-1':['Islamic New Year','رأس السنة الهجرية'],'1-10':['Ashura','عاشوراء'],'9-1':['Ramadan begins','أول رمضان'],'10-1':['Eid al-Fitr','عيد الفطر'],'12-9':['Day of Arafah','يوم عرفة'],'12-10':['Eid al-Adha','عيد الأضحى']};
    const fmt=new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura',{month:'numeric',day:'numeric',timeZone:'UTC'});
    const start=new Date(day(new Date())+'T12:00:00Z');
    id('holidays').replaceChildren();
    for(let i=0;i<370 && id('holidays').childElementCount<6;i++){
      const date=new Date(+start+i*86400000);
      const parts=Object.fromEntries(fmt.formatToParts(date).map(x=>[x.type,x.value]));
      const event=special[parts.month+'-'+parts.day];
      if(event)id('holidays').append(node('p',t(...event)+' · '+dateText(date,{dateStyle:'medium'})));
    }
  }
  reflect(); holidays();
  let today=day(new Date());
  setInterval(()=>{const current=day(new Date());if(current!==today){today=current;reflect();holidays();}},60000);
  let count=Number(read('beads'))||0, before=0;
  function change(value){before=count;count=value;id('count').textContent=count;save('beads',count);}
  id('count').textContent=count;
  id('count').onclick=()=>change(count+1);
  id('reset').onclick=()=>change(0);
  id('undo').onclick=()=>change(before);
  let coords=[34.616731,-79.008271],located=false;
  const dial=id('north'), live=id('live-compass'), guide=id('turn-guide');
  let heading=null, active=false, target=0, timeout, epoch=0, state='manual';
  function renderCompass(){
    const offset=screen.orientation?.angle ?? window.orientation ?? 0;
    const face=heading===null?0:heading+offset;
    const delta=((target-face+900)%360)-180;
    const aligned=heading!==null && Math.abs(delta)<=5;
    dial.classList.toggle('aligned',aligned);
    id('needle').style.transform='rotate('+delta+'deg)';
    id('cardinal').style.transform='rotate('+(-face)+'deg)';
    live.textContent=active?t('Stop compass','إيقاف البوصلة'):t('Start compass','تشغيل البوصلة');
    guide.textContent=heading===null?t('Manual view · North is up','عرض يدوي · الشمال للأعلى'):
      aligned?t('✓ Facing Qibla','✓ باتجاه القبلة'):
      (delta>0?t('Turn right','اتجه يمينًا'):t('Turn left','اتجه يسارًا'))+' '+Math.round(Math.abs(delta))+'°';
    const msg=state==='waiting'?t('Waiting for a compass heading…','بانتظار قراءة البوصلة…'):
      state==='denied'?t('Motion access denied. Use a compass with the bearing above.','لم يُسمح بالحركة. استخدم الاتجاه أعلاه مع بوصلة.'):
      state==='missing'?t('No reliable heading. Use a separate compass or try again.','لا توجد قراءة موثوقة. استخدم بوصلة أخرى أو حاول مجددًا.'):
      aligned?t('Aligned within 5° of the estimated direction.','ضمن ٥ درجات من الاتجاه التقريبي.'):'';
    if(id('compass-message').textContent!==msg)id('compass-message').textContent=msg;
  }
  function orient(e){
    if(!active)return;
    let value;
    if(Number.isFinite(e.webkitCompassHeading)){
      if(e.webkitCompassAccuracy<0 || e.webkitCompassAccuracy>25){
        heading=null;state='missing';renderCompass();return;
      }
      value=e.webkitCompassHeading;
    }else if((e.absolute===true || e.type==='deviceorientationabsolute') && Number.isFinite(e.alpha)){
      value=360-e.alpha;
    }else return;
    clearTimeout(timeout);
    heading=(value+360)%360;state='live';renderCompass();
  }
  function stopCompass(reason='manual'){
    epoch++;active=false;heading=null;state=reason;
    clearTimeout(timeout);
    window.removeEventListener('deviceorientationabsolute',orient);
    window.removeEventListener('deviceorientation',orient);
    renderCompass();
  }
  live.onclick=async()=>{
    if(active)return stopCompass();
    const sensor=window.DeviceOrientationEvent;
    if(!sensor)return stopCompass('missing');
    const run=++epoch;
    active=true;state='waiting';renderCompass();
    try{
      if(typeof sensor.requestPermission==='function'){
        const permission=await sensor.requestPermission(true);
        if(run!==epoch)return;
        if(permission!=='granted')return stopCompass('denied');
      }
      window.addEventListener('deviceorientationabsolute',orient);
      window.addEventListener('deviceorientation',orient);
      timeout=setTimeout(()=>stopCompass('missing'),8000);
    }catch{if(run===epoch)stopCompass('denied');}
  };
  id('compass').addEventListener('close',()=>stopCompass());
  window.addEventListener('orientationchange',renderCompass);
  function bearing(){
    const rad=Math.PI/180;
    const lat=coords[0]*rad,delta=(39.8262-coords[1])*rad;
    const angle=(Math.atan2(Math.sin(delta),Math.cos(lat)*Math.tan(21.4225*rad)-Math.sin(lat)*Math.cos(delta))/rad+360)%360;
    target=angle;renderCompass();
    id('bearing').textContent=(located?t('Your location','موقعك'):t('Lumberton','لومبرتون'))+' · '+angle.toFixed(1)+t('° clockwise from true north','° مع عقارب الساعة من الشمال الحقيقي');
  }
  bearing();
  id('locate').onclick=()=>{
    const fail=()=>{bearing();id('bearing').append(t(' · Location unavailable.',' · تعذر تحديد الموقع.'));};
    if(!navigator.geolocation)return fail();
    navigator.geolocation.getCurrentPosition(({coords:c})=>{coords=[c.latitude,c.longitude];located=true;bearing();},fail,{timeout:10000});
  };
  id('wealth').oninput=()=>{
    const field=id('wealth');
    id('estimate').textContent=field.value && field.validity.valid?'2.5% · '+new Intl.NumberFormat(t('en-US','ar-EG'),{style:'currency',currency:'USD'}).format(field.valueAsNumber*.025):'';
  };
  let gift='';
  function checkout(){
    const link=new URL('https://givebutter.com/NfHi5l/donate');
    if(gift)link.searchParams.set('amount',gift);
    if(id('monthly-gift').checked)link.searchParams.set('frequency','monthly');
    id('checkout').href=link.href;
  }
  for(const button of id('gifts').children)button.onclick=()=>{
    for(const item of id('gifts').children)item.setAttribute('aria-pressed',String(item===button));
    gift=button.textContent.replace(/\D/g,'');checkout();
  };
  id('monthly-gift').onchange=checkout;
  const player=id('recital'),select=id('surah'),verses=id('verses');
  let current, chapters, generation=0, track=0;
  const reciter=id('reciter');
  const voices=[
    ['Alafasy_128kbps','Mishary Alafasy','مشاري العفاسي'],
    ['MaherAlMuaiqly128kbps','Maher Al Muaiqly','ماهر المعيقلي'],
    ['Abdurrahmaan_As-Sudais_192kbps','Abdul Rahman Al-Sudais','عبد الرحمن السديس'],
    ['Saood_ash-Shuraym_128kbps','Saud Al-Shuraim','سعود الشريم'],
    ['Abdul_Basit_Murattal_192kbps','Abdul Basit Abdus Samad','عبد الباسط عبد الصمد'],
    ['Husary_128kbps','Mahmoud Khalil Al-Husary','محمود خليل الحصري'],
    ['Minshawy_Murattal_128kbps','Muhammad Siddiq Al-Minshawi','محمد صديق المنشاوي']
  ];
  function source(i){
    const pad=n=>String(n).padStart(3,'0');
    return 'https://everyayah.com/data/'+reciter.value+'/'+pad(select.value)+pad(i+1)+'.mp3';
  }
  function titles(){
    const voice=reciter.value||read('reciter');
    reciter.replaceChildren(...voices.map(([code,en,arabic])=>new Option(t(en,arabic),code)));
    if(voices.some(([code])=>code===voice))reciter.value=voice;
    if(!chapters)return;
    const number=select.value||read('chapter')||'1';
    select.replaceChildren(...chapters.map(([name,arabic],i)=>new Option((i+1)+' · '+t(name,arabic),String(i+1))));
    select.value=number;
  }
  titles();
  // Hold at most two upcoming verses in memory and keep the same audio element on iOS.
  const ahead=new Map();
  let activeBlob='';
  function clearAhead(){
    for(const item of ahead.values()){
      item.controller.abort();
      if(item.url)URL.revokeObjectURL(item.url);
    }
    ahead.clear();
  }
  function releaseAudio(){
    clearAhead();
    if(activeBlob)URL.revokeObjectURL(activeBlob);
    activeBlob='';
  }
  function bufferNext(){
    if(!current || !id('reader').open)return;
    for(let i=track+1;i<=track+2 && i<current.length;i++){
      const key=source(i);
      if(ahead.has(key))continue;
      const item={controller:new AbortController()};
      ahead.set(key,item);
      fetch(key,{signal:item.controller.signal}).then(res=>{
        if(!res.ok)throw Error();
        return res.blob();
      }).then(blob=>{
        if(ahead.get(key)===item && blob.size && !blob.type.includes('html'))item.url=URL.createObjectURL(blob);
      }).catch(()=>{if(ahead.get(key)===item)ahead.delete(key);});
    }
  }
  function markVerse(){
    verses.querySelector('[aria-current]')?.removeAttribute('aria-current');
    const row=verses.children[track];
    row?.setAttribute('aria-current','true');
    if(row && (row.getBoundingClientRect().top<verses.getBoundingClientRect().top || row.getBoundingClientRect().bottom>verses.getBoundingClientRect().bottom))
      verses.scrollTop=row.offsetTop-verses.firstElementChild.offsetTop;
  }
  player.onplay=()=>{if(current){markVerse();bufferNext();}};
  reciter.onchange=()=>{
    releaseAudio();
    save('reciter',reciter.value);
    if(!current)return;
    if(!player.paused)play(track);
    else player.src=source(track);
  };
  player.onerror=()=>{
    if(!current)return;
    if(activeBlob){
      URL.revokeObjectURL(activeBlob);activeBlob='';
      player.src=source(track);
      if(id('reader').open)player.play().catch(()=>{});
      return;
    }
    if(reciter.value===voices[0][0] && player.src===source(track) && current[track].audio){
      player.src=current[track].audio;
      return;
    }
    id('reader-status').textContent=t('Audio unavailable. Try another reciter or tap the verse to retry.','تعذر تشغيل الصوت. اختر قارئًا آخر أو اضغط على الآية للمحاولة مجددًا.');
  };
  player.onloadstart=()=>{id('reader-status').textContent='';};
  async function load(){
    id('full-tafsir').disabled=true;
    releaseAudio();current=null;
    const request=++generation;
    player.pause();player.removeAttribute('src');player.load();
    verses.textContent=t('Loading…','جارٍ التحميل…');
    try{
      if(!chapters){
        chapters=await (await fetch('./hub/surahs.json')).json();
        titles();
      }
      const n=Number(select.value);
      save('chapter',n);
      const res=await fetch('https://api.alquran.cloud/v1/surah/'+n+'/editions/quran-uthmani,en.asad,ar.alafasy');
      const payload=await res.json();
      if(request!==generation)return;
      const [original,translation,recitation]=payload.data;
      if(original.number!==n||original.ayahs.length!==translation.ayahs.length||original.ayahs.length!==recitation.ayahs.length)throw Error();
      current=recitation.ayahs;
      id('full-tafsir').disabled=false;
      id('full-tafsir').onclick=()=>window.tafseer(n,0,original.ayahs);
      verses.replaceChildren();
      original.ayahs.forEach((verse,i)=>{
        const row=node('section');
        const button=node('button','▶ '+(i+1));
        button.onclick=()=>play(i);
        const flag=node('button','☆ '+t('Save','حفظ'));
        flag.onclick=()=>{save('mark',n+':'+(i+1));showMark();};
        const text=node('p',verse.text);text.dir='rtl';text.lang='ar';
        const english=node('p',translation.ayahs[i].text);english.dir='ltr';english.lang='en';
        const info=node('button',t('Tafseer','تفسير'));
        info.onclick=()=>window.tafseer(n,i+1,original.ayahs);
        row.append(button,flag,info);
        if(typeof window.practiceAyah==='function'){
          const practice=node('button',t('Memorize','احفظ'));
          practice.onclick=()=>{player.pause();window.practiceAyah(n,i+1)};
          row.append(practice);
        }
        row.append(text,english);
        verses.append(row);
      });
      track=0;player.src=source(0);verses.scrollTop=0;
    }catch{
      if(request!==generation)return;
      const retry=node('button',t('Retry','إعادة المحاولة'));retry.onclick=load;
      const fallback=node('a','Quran.com ↗');fallback.href='https://quran.com/'+(Number(select.value)||1);fallback.target='_blank';fallback.rel='noopener';
      verses.replaceChildren(t('Reader unavailable. ','تعذر تحميل السورة. '),retry,' ',fallback);
    }
  }
  function play(i){
    const key=source(i), ready=ahead.get(key);
    if(ready?.url)ahead.delete(key);
    if(i!==track+1)clearAhead();
    if(ahead.has(key)){ahead.get(key).controller.abort();ahead.delete(key);}
    if(activeBlob)URL.revokeObjectURL(activeBlob);
    activeBlob=ready?.url||'';
    track=i;
    player.src=activeBlob||key;
    player.play().catch(()=>{player.controls=true;});
    markVerse();
  }
  player.onended=()=>{if(current && id('reader').open && track+1<current.length)play(track+1);};
  id('reader').onclose=()=>{player.pause();clearAhead();};
  document.querySelector('[data-popup="reader"]').addEventListener('click',()=>{if(!current)load();});
  select.onchange=load;
  const saved=id('resume');
  function showMark(){
    const value=read('mark');
    saved.hidden=!value;
    if(value)saved.textContent=t('Resume ','متابعة ')+value;
  }
  showMark();
  id('bookmark').onclick=()=>{
    if(current){save('mark',select.value+':'+(track+1));showMark();}
  };
  window.openChapter=async(n,verse=1)=>{
    if(!id('reader').open)id('reader').showModal();
    if(!chapters){save('chapter',n);await load();}
    if(!chapters)return;
    if(+select.value!==n||!current){select.value=n;await load();}
    if(!current||+select.value!==n||!current[verse-1])return;
    releaseAudio();player.pause();track=verse-1;player.src=source(track);markVerse();
  };
  saved.onclick=()=>window.openChapter(...read('mark').split(':').map(Number));
  new MutationObserver(showMark).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  new MutationObserver(()=>{reflect();holidays();titles();bearing();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
