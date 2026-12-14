(()=>{
const {id,t,node,read,save,day,dateText,ar}=hub;
const show=(key,text)=>{if(id(key).textContent!==text)id(key).textContent=text};
const tv=()=>document.body.classList.contains('display-mode');
const prayers=['Fajr','Sunrise','Dhuhr','Asr','Maghrib','Isha'];
const arabic=['الفجر','الشروق','الظهر','العصر','المغرب','العشاء'];
const when=e=>new Date(e.time*1000);
const timer=s=>[Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(v=>String(v).padStart(2,'0')).join(':');
const local=(date,parts)=>dateText(date,{...parts,numberingSystem:'latn',hourCycle:'h23'});
const label=e=>t(e.prayer,arabic[prayers.indexOf(e.prayer)]);
const size=id('size'),quiet=id('quiet');
size.value=read('scale')||'100';quiet.value=read('quiet')||'10';
function resize(){document.documentElement.style.fontSize=tv()?'100%':size.value+'%'}
size.onchange=()=>{save('scale',size.value);resize()};resize();
quiet.onchange=()=>save('quiet',quiet.value);
let wake;
async function keep(){
 if(wake||!tv()||document.hidden)return;
 try{const lock=await navigator.wakeLock.request('screen');
 if(!tv()||wake){lock.release();return}
 wake=lock;lock.addEventListener('release',()=>{if(wake===lock)wake=null});
 }catch{}
}
window.addEventListener('display-mode',e=>{
 resize();
 if(e.detail){keep();if(snapshot)tick(snapshot)}
 else{wake?.release();wake=null;document.body.removeAttribute('data-phase')}
});
document.addEventListener('visibilitychange',keep);
window.addEventListener('beforeinstallprompt',e=>{
 e.preventDefault();id('install').hidden=false;
 id('install').onclick=()=>{e.prompt();id('install').hidden=true};
});
const rows=id('rows');
const paths=['M3 17h18M5 21h14M6 14a6 6 0 0112 0M12 2v3M4 6l2 2M20 6l-2 2','M2 17h20M7 21h10M6 17a6 6 0 0112 0M12 2v6m-3-3 3-3 3 3M3 9l2 2M21 9l-2 2','M17 12a5 5 0 11-10 0 5 5 0 0110 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2','M3 19h18M4 15h16M8 15a6 6 0 1110 0M14 2v2M3 7l2 1M4 22h6','M2 17h20M7 21h10M6 17a6 6 0 0112 0M12 2v6m-3-3 3 3 3-3M3 9l2 2M21 9l-2 2','M20 15A9 9 0 019 3a9 9 0 1011 12M17 3v6m-3-3h6'];
function decorate(){
 for(const r of rows.children){
 const i=prayers.indexOf(r.dataset.prayer);
 if(i<0||r.querySelector('svg'))continue;
 const cell=r.cells[0];
 cell.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[i]+'"/></svg>');
 r.classList.toggle('past',Number(r.dataset.until)<=Date.now()/1000);
 }
 const text=()=>['Islamic Center of Lumberton',id('selected-day').textContent+' · ET',...Array.from(rows.children,r=>[...r.cells].map(c=>c.textContent).join('  ')),t('Athan / Iqamah','الأذان / الإقامة'),'https://mohamedo4.github.io/Athan-App/#prayers'].join('\n');
 id('share-day').disabled=!rows.children.length;
 id('wa-day').hidden=!rows.children.length;
 id('wa-day').href='https://wa.me/?text='+encodeURIComponent(text());
 id('share-day').onclick=async()=>{
 try{if(navigator.share)await navigator.share({text:text()});
 else{await navigator.clipboard.writeText(text());show('share-result',t('Times copied','تم نسخ المواقيت'))}}
 catch(e){if(e.name!=='AbortError')show('share-result',text())}
 };
}
new MutationObserver(decorate).observe(rows,{childList:true});decorate();
fetch('./hub/month.json').then(r=>r.json()).then(({month})=>{
 if(month!==day(new Date()).slice(0,7))return;
 id('csv').href='./hub/'+month+'.csv';id('csv').hidden=false;
}).catch(()=>{});
const lines=['أَسْتَغْفِرُ اللَّهَ','اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ','سُبْحَانَ اللَّهِ','الْحَمْدُ لِلَّهِ','اللَّهُ أَكْبَرُ'];
let snapshot,signature='',period;
function season(today,events,ramadan,friday){
 const list=events.filter(e=>e.kind==='athan'&&day(when(e))===today);
 const format=n=>{const e=list.find(v=>v.prayer===n);return e?dateText(when(e),{hour:'numeric',minute:'2-digit'}):'—'};
 const message=t('Suhoor ends','نهاية السحور')+' · '+format('Fajr')+'   /   '+t('Iftar','الإفطار')+' · '+format('Maghrib');
 show('fast-times',message);
 const box=id('season');box.replaceChildren();box.hidden=!(ramadan||friday);
 if(ramadan)box.append(node('p',t('Ramadan · Estimated calendar','رمضان · تقويم تقديري')+' · '+message));
 if(friday){
 const link=node('button',t('Read Al-Kahf →','قراءة سورة الكهف ←'));link.className='directions';
 link.onclick=()=>window.openChapter(18);
 box.append(node('p',t('Friday khutbah · 1:00 PM','خطبة الجمعة · ١ ظهرًا')),link);
 }
}
function tick(data){
 snapshot=data;
 const {now,events,next}=data,d=new Date(now*1000),today=day(d);
 const hour=+local(d,{hour:'numeric'}),minute=hour*60+ +local(d,{hour:'numeric',minute:'2-digit'}).split(':')[1];
 const friday=new Date(today+'T12:00Z').getUTCDay()===5;
 const ramadan=+local(d,{calendar:'islamic-umalqura',month:'numeric'})===9;
 const key=today+ar()+events[0]?.time;
 if(signature!==key){signature=key;season(today,events,ramadan,friday);daily(today);if(period)adhkar(period)}
 document.body.dataset.sky=hour<7?'dawn':hour<16?'noon':hour<19?'sunset':'evening';
 if(!tv())return;
 show('wall-time',local(d,{hour:'2-digit',minute:'2-digit',second:'2-digit'}));
 const last=events.filter(e=>e.kind!=='sunrise'&&e.time<=now).at(-1);
 const since=last?now-last.time:Infinity, left=next?next.time-now:Infinity;
 document.body.classList.toggle('jummah',friday);
 const jumuah=e=>friday&&e?.prayer==='Dhuhr'&&day(when(e))===today;
 let phase='normal',cue='',call='',caption='';
 if(friday&&minute>=750&&minute<840){
   phase='friday';cue=minute<780?t('Friday khutbah at 1:00 PM','خطبة الجمعة الساعة الواحدة'):t('Jumu’ah · Please silence your phone','صلاة الجمعة · يرجى إغلاق صوت الهاتف');
 }else if(last&&!jumuah(last)&&last.kind==='athan'&&since<25){
   phase='call';call='حان وقت أذان '+arabic[prayers.indexOf(last.prayer)];caption=t(label(last)+' · Athan','الله أكبر');
 }else if(last&&!jumuah(last)&&last.kind==='iqamah'&&since<30){
   phase='call';call='استووا واعتدلوا';caption=t('Straighten the rows · '+last.prayer,'إقامة '+label(last));
 }else if(last&&!jumuah(last)&&last.kind==='iqamah'&&+quiet.value>0&&since<+quiet.value*60){
   phase='dim';
 }else if(last&&!jumuah(last)&&last.kind==='iqamah'&&+quiet.value>0&&since<+quiet.value*60+180){
   phase='after';cue=lines[Math.floor((since-quiet.value*60)/12)%lines.length];
 }else if(next&&!jumuah(next)&&next.kind==='iqamah'){
   phase='wait';cue=left<=120?t('Please silence your phone','يرجى إغلاق صوت الهاتف'):t('Prepare for prayer','استعدوا للصلاة');
 }else if(next&&!jumuah(next)&&left<=600){
   phase='soon';cue=t('Approaching ','اقترب أذان ')+label(next);
 }
 document.body.dataset.phase=phase;
 show('cue',cue);show('call',call);show('caption',caption);
 show('tv-note',ramadan?id('fast-times').textContent:friday?t('Remember Surah Al-Kahf','تذكّر سورة الكهف'):t('Please keep phones silent','يرجى إغلاق صوت الهاتف'));
 if(friday&&minute>=780&&minute<840){
   queueMicrotask(()=>{if(tv()){show('event-name',t('Friday khutbah','خطبة الجمعة'));show('remaining','1:00 PM')}});
 }else if(jumuah(next)){
 const sec=13*3600-minute*60-Math.floor(now)%60;
 if(sec>0)id('dial').style.setProperty('--progress',(100*(1-sec/(13*3600)))+'%');
 queueMicrotask(()=>{if(!tv())return;show('event-name',sec>0?t('Friday khutbah in','باقي على خطبة الجمعة'):t('Jumu’ah','صلاة الجمعة'));show('remaining',sec>0?timer(sec):'1:00 PM')});
 }
}
window.addEventListener('icl-clock',e=>tick(e.detail));
if(new URLSearchParams(location.search).has('display'))id('tv').click();
const verses=[
 [94,5,'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا','With hardship comes ease.'],
 [20,25,'قَالَ رَبِّ اشْرَحْ لِي صَدْرِي','He said, “My Lord, open my heart for me.”'],
 [20,26,'وَيَسِّرْ لِي أَمْرِي','“And make my task easy for me.”'],
 [93,11,'وَأَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ','Speak of the blessings of your Lord.'],
 [55,60,'هَلْ جَزَاءُ الْإِحْسَانِ إِلَّا الْإِحْسَانُ','Is there any reward for goodness except goodness?'],
 [112,1,'قُلْ هُوَ اللَّهُ أَحَدٌ','Say, “He is Allah, the One.”'],
 [1,6,'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ','Guide us along the straight path.']
];
function daily(today){
 const [n,v,arabic,meaning]=verses[Math.floor(Date.parse(today)/86400000)%verses.length];
 show('arabic-verse',arabic);show('meaning',meaning);show('reference',t('Quran ','القرآن ')+n+':'+v);
 const sound=id('verse-sound');
 id('hear').onclick=()=>{
 id('recital').pause();
 const pad=x=>String(x).padStart(3,'0');
 sound.hidden=false;
 sound.src='https://everyayah.com/data/Alafasy_128kbps/'+pad(n)+pad(v)+'.mp3';
 sound.play().catch(()=>{});
 };
}
daily(day(new Date()));
id('recital').addEventListener('play',()=>id('verse-sound').pause());
function adhkar(part){
 period=part;
 for(const key of ['am','pm'])id(key).setAttribute('aria-pressed',String(key===part));
 const box=id('phrases');box.replaceChildren();
 const key='remembrance.'+part;
 let store;try{store=JSON.parse(read(key))}catch{}
 const date=day(new Date());
 const counts=store?.date===date?store.counts:[0,0,0,0];
 const phrases=[['Al-Ikhlas','الإخلاص'],['Al-Falaq','الفلق'],['An-Nas','الناس'],['Subhan Allahi wa bihamdihi','سُبْحَانَ اللَّهِ وَبِحَمْدِهِ']];
 phrases.forEach((names,i)=>{
 const section=node('section'),total=i===3?100:3;
 const count=node('button'),undo=node('button',t('Undo','تراجع'));
 function update(){
 count.textContent=(counts[i]===total?'✓ ':'+ ')+counts[i]+' / '+total;
 count.disabled=counts[i]>=total;undo.disabled=!counts[i];
 save(key,JSON.stringify({date,counts}));
 }
 count.onclick=()=>{counts[i]++;update()};undo.onclick=()=>{counts[i]--;update()};
 section.append(node('strong',t(...names)));
 if(i<3){const open=node('button',t('Read','اقرأ'));open.onclick=()=>window.openChapter(112+i);section.append(open)}
 else section.append(node('p','سُبْحَانَ اللَّهِ وَبِحَمْدِهِ'));
 section.append(count,undo);update();box.append(section);
 });
}
for(const key of ['am','pm'])id(key).onclick=()=>adhkar(key);
document.querySelector('[data-popup="dhikr"]').addEventListener('click',()=>adhkar(+local(new Date(),{hour:'numeric'})<15?'am':'pm'));
let names=[];
function drawNames(){
 const box=id('all-names'),clean=s=>s.toLowerCase().replace(/[\u064b-\u065f]/g,'');
 box.replaceChildren();
 names.forEach(([name,sound,meaning,note],i)=>{
 if(!clean([name,sound,meaning,i+1].join(' ')).includes(clean(id('search-names').value.trim())))return;
 const item=node('div');item.append(node('b',name),node('span',(i+1)+' · '+sound),node('small',meaning),node('span',note));box.append(item);
 });
 if(!box.childElementCount)box.textContent=t('No matches','لا نتائج');
}
id('search-names').oninput=drawNames;
document.querySelector('[data-popup="names"]').addEventListener('click',async()=>{
 try{if(!names.length)names=await (await fetch('./hub/names.json')).json();drawNames()}
 catch{id('all-names').textContent=t('Reload to try again.','أعد تحميل الصفحة.')}
});
})();
