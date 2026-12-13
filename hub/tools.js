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
  function bearing(){
    const rad=Math.PI/180;
    const lat=coords[0]*rad,delta=(39.8262-coords[1])*rad;
    const angle=(Math.atan2(Math.sin(delta),Math.cos(lat)*Math.tan(21.4225*rad)-Math.sin(lat)*Math.cos(delta))/rad+360)%360;
    id('needle').style.transform='rotate('+angle+'deg)';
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
  reciter.onchange=()=>{
    save('reciter',reciter.value);
    if(!current)return;
    if(!player.paused)play(track);
    else player.src=source(track);
  };
  player.onerror=()=>{
    if(!current)return;
    if(reciter.value===voices[0][0] && player.src===source(track) && current[track].audio){
      player.src=current[track].audio;
      return;
    }
    id('audio-status').textContent=t('Audio unavailable. Try another reciter or tap the verse to retry.','تعذر تشغيل الصوت. اختر قارئًا آخر أو اضغط على الآية للمحاولة مجددًا.');
  };
  player.onloadstart=()=>{id('audio-status').textContent='';};
  async function load(){
    current=null;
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
      verses.replaceChildren();
      original.ayahs.forEach((verse,i)=>{
        const row=node('section');
        const button=node('button','▶ '+(i+1));
        button.onclick=()=>play(i);
        const text=node('p',verse.text);text.dir='rtl';text.lang='ar';
        const english=node('p',translation.ayahs[i].text);english.dir='ltr';english.lang='en';
        row.append(button,text,english);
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
    track=i;
    player.src=source(i);
    verses.querySelector('[aria-current]')?.removeAttribute('aria-current');
    verses.children[i]?.setAttribute('aria-current','true');
    player.play().catch(()=>{player.controls=true;});
    verses.children[i]?.scrollIntoView({block:'nearest'});
  }
  player.onended=()=>{if(current && id('reader').open && track+1<current.length)play(track+1);};
  id('reader').onclose=()=>player.pause();
  document.querySelector('[data-popup="reader"]').addEventListener('click',()=>{if(!current)load();});
  select.onchange=load;
  new MutationObserver(()=>{reflect();holidays();titles();bearing();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
