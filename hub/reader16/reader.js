(()=>{
const base='hub/reader16/',voice=[
['Alafasy_128kbps','Mishary Alafasy','مشاري العفاسي'],['MaherAlMuaiqly128kbps','Maher Al Muaiqly','ماهر المعيقلي'],['Abdurrahmaan_As-Sudais_192kbps','Abdul Rahman Al-Sudais','عبد الرحمن السديس'],['Saood_ash-Shuraym_128kbps','Saud Al-Shuraim','سعود الشريم'],['Abdul_Basit_Murattal_192kbps','Abdul Basit','عبد الباسط'],['Husary_128kbps','Al-Husary','الحصري'],['Minshawy_Murattal_128kbps','Al-Minshawi','المنشاوي']]
const get=(k,f)=>{try{return JSON.parse(localStorage.getItem('icl.q16.'+k))??f}catch{return f}}
const put=(k,v)=>{try{localStorage.setItem('icl.q16.'+k,JSON.stringify(v));return true}catch{return false}}
const node=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e}
const button=(text,fn,cls)=>{const b=node('button',text,cls);b.type='button';b.onclick=fn;return b}
const pick=(label,items,value,fn)=>{const e=node('select');e.setAttribute('aria-label',label);items.forEach(([id,name])=>e.add(new Option(name,id)));e.value=value;e.onchange=()=>fn(e.value);return e}
const num=n=>n.toLocaleString('ar-EG',{useGrouping:false})
async function fetchOK(url){let r=await fetch(url);if(!r.ok)throw Error();return r}
let savedData
async function book(){
 if(savedData)return savedData
 const [raw,m,names]=await Promise.all([fetchOK(base+'quran.txt').then(r=>r.text()),fetchOK(base+'layout.json').then(r=>r.json()),fetchOK('hub/surahs.json').then(r=>r.json())])
 const all=[],by=[[]],lines=[],starts=[],pt=m.pages,jz=m.juz
 let p=0,j=0
 for(const row of raw.split(/\r?\n/)){
  if(!/^\d+\|/.test(row))continue
  const [s,a,v]=row.split('|'),n=+s,i=all.length
  if(i===pt[p])p++
  if(i===jz[j])j++
  if(+a===1){starts.push(i);by[n]=[]}
  const verse={n,a:+a,i,p,j,text:v}
  by[n].push(verse);all.push(verse)
 }
 if(all.length!==6236||p!==604||j!==30||starts.length!==114)throw Error()
 for(let k=0;k<604;k++){
  let words=[]
  for(let v of all.slice(pt[k],pt[k+1])){
   let parts=v.text.split(' ')
   if(v.a===1&&v.n!==1&&v.n!==9) v.bism=parts.splice(0,4).join(' ')
   for(const word of parts)words.push([word,v.i])
   words.push(['﴿'+num(v.a)+'﴾',v.i])
  }
  let offset=0
  lines.push(m.lines.slice(k*15,k*15+15).map(c=>c<=0?c:words.slice(offset,offset+=c)))
  if(offset!==words.length)throw Error()
 }
 return savedData={all,by,lines,starts,pt,jz,names}
}
const cached=new Map()
async function edition(n,ed,count){
 const id=n+'/'+ed
 if(!cached.has(id)){
  const r=await fetchOK('https://api.alquran.cloud/v1/surah/'+id)
  const {data}=await r.json()
  if(data.number!==n||data.edition.identifier!==ed||data.ayahs.length!==count||!data.ayahs.every((v,i)=>v.numberInSurah===i+1&&v.text))throw Error()
  cached.set(id,data.ayahs.map(v=>v.text))
 }
 return cached.get(id)
}
function colorText(el,text,ar){
 const parts=document.createDocumentFragment(),stack=['']
 for(const piece of text.split(/(\[[a-z](?::\d+)?\[|\])/)){
  if(piece.startsWith('['))stack.push(piece[1])
  else if(piece===']')stack.pop()
  else if(piece){
   const k=stack.at(-1),span=node('span',piece)
   if(window.hifzRules[k]){span.className='r-'+k;span.title=window.hifzRules[k][ar?1:0]}
   parts.append(span)
  }
 }
 if(stack.length===1&&!/[\[\]]/.test(parts.textContent))el.replaceChildren(parts)
}
window.mountLumberReader=(host,ar,dark,go,jump)=>{
 const t=(en,arabic)=>ar?arabic:en
 let cleanup=()=>{},dead=false,version=0,active,scrollTimer,marks=get('marks',[]),last=get('last',0),completed=get('done',[])
 let size=get('size',matchMedia('(max-width:849px)').matches?36:30),space=get('space',matchMedia('(max-width:849px)').matches?2.5:2),theme=get('theme',dark?'night':'paper'),translated=get('en',false),taj=get('taj',false),speaker=get('speaker',0)
 let audio=node('audio'),ahead=node('audio'),body=node('div',undefined,'rBody'),message=node('p','','rStatus')
 audio.controls=true;audio.preload='none';ahead.preload='auto';message.setAttribute('role','status')
 const say=v=>message.textContent=v
 host.dataset.script=get('script','new')
 const fontPick=fn=>pick(t('Typeface','الخط'),[['new',t('Scheherazade','شهرزاد')],['old',t('Amiri','أميري')]],host.dataset.script,x=>{host.dataset.script=x;save('script',x);fn();document.fonts.load('30px '+(x==='new'?'SIL17':'ICLQ')).then(fn).catch(fn)})
 host.className='r16';host.dataset.theme=theme;host.dir=ar?'rtl':'ltr'
 const offline=node('span',t('Preparing offline text…','جارٍ حفظ النص…'))
 const credit=node('small',undefined,'rCredit')
 credit.innerHTML='<a href="https://tanzil.net/" target="_blank" rel="noopener">Tanzil Project</a> · <a href="hub/reader16/quran.txt">CC BY 3.0</a> · <a href="hub/reader16/OFL.txt">Amiri Quran</a> · <a href="hub/reader16/Sch-OFL.txt">Scheherazade New</a> · Al Quran Cloud · EveryAyah'
 credit.prepend(offline,' · ')
 host.replaceChildren(message,body,credit)
 if('serviceWorker' in navigator){
  navigator.serviceWorker.register('./sw.js?v=35',{scope:'./',updateViaCache:'none'}).then(async reg=>{
   await navigator.serviceWorker.ready
   const ok=await caches.has('lumberton-reader-35')
   offline.textContent=ok?t('Arabic text saved offline','النص العربي محفوظ دون اتصال'):t('Online text','النص متاح عبر الإنترنت')
  }).catch(()=>offline.textContent=t('Offline save unavailable','تعذّر الحفظ'))
 }else offline.textContent=t('Internet required','يلزم الاتصال')
 const stop=()=>{audio.pause();audio.removeAttribute('src');audio.load();ahead.removeAttribute('src');ahead.load();active=null}
 const save=(k,v)=>{if(!put(k,v))say(t('Storage unavailable. This session only.','تعذّر التخزين. لهذه الجلسة فقط.'))}
 const remember=i=>{last=i;save('last',i)}
 const current=()=>!dead&&host.isConnected
 say(t('Opening the Quran…','جارٍ فتح المصحف…'))
 book().then(({all,by,lines,starts,pt,jz,names})=>{
 if(!current())return
 say('')
 const name=n=>names[n-1][ar?1:0],label=i=>name(all[i].n)+' · '+all[i].n+':'+all[i].a
 if(!all[last])last=0
 marks=marks.filter(i=>all[i])
 try{
  const [n,a]=(localStorage.getItem('icl.mark')||'').split(':').map(Number)
  if(!get('imported',false)&&by[n]?.[a-1]){marks=[...new Set([...marks,by[n][a-1].i])];save('marks',marks);save('imported',true)}
 }catch{}
 const title=t('The Quran','القرآن الكريم')
 const bookTitle=t('Mushaf','المصحف'),readTitle=t('Reading','القراءة'),planTitle=t('Ramadan plan','خطة رمضان')
 let panelOpen=false,loopVerse=false
 const pad18=k=>String(k).padStart(3,'0')
 const verseURL=i=>'https://everyayah.com/data/'+voice[speaker][0]+'/'+pad18(all[i].n)+pad18(all[i].a)+'.mp3'
 function range30(track,i){
  const pair=track.range30
  return pair&&i===pair[1]&&all[i]?.n===all[pair[0]].n?pair[0]:null
 }
 function audio30(parent,start){
  const opener=button(t('Playback','التشغيل'),()=>{
   const track=audio,i=active??pos,verses=by[all[i].n],d=node('dialog',undefined,'play30')
   const title=t('Playback','التشغيل')+' · '+name(all[i].n)
   d.setAttribute('aria-label',title);d.append(node('strong',title))
   const field=(label,items,initial,fn=()=>{})=>{
    const l=node('label',label),s=pick(label,items,initial,fn);l.append(s);d.append(l);return s
   }
   field(t('Speed','السرعة'),[.75,1,1.15,1.25,1.5].map(v=>[v,v+'×']),track.defaultPlaybackRate,x=>{track.defaultPlaybackRate=track.playbackRate=+x;save('rate30',+x)})
   const status=node('p');status.setAttribute('role','status')
   const time=()=>{status.textContent=track.until30>Date.now()?t('Pause at ','إيقاف عند ')+new Date(track.until30).toLocaleTimeString():''}
   field(t('Sleep timer','مؤقت النوم'),[[0,t('Off','متوقف')],...[5,15,30,45,60].map(m=>[m,m+t(' min',' دقيقة')])],track.until30>Date.now()?track.minutes30:0,x=>{
    clearTimeout(track.timer30);track.minutes30=+x;track.until30=+x?Date.now()+60000*x:0
    if(+x)track.timer30=setTimeout(()=>{track.pause();track.until30=0;time()},60000*x)
    time()
   })
   d.append(status);time()
   const choices=verses.map(a=>[a.i,a.a]),pair=track.range30
   const begin=field(t('Repeat from ayah','بداية التكرار'),choices,pair?.[0]??i),end=field(t('Through ayah','نهاية التكرار'),choices,pair?.[1]??i)
   const close=()=>d.close()
   d.append(button(t('Play on repeat','تشغيل متكرر'),()=>{
    if(+end.value<+begin.value){status.textContent=t('End must follow start.','تحقق من ترتيب الآيات.');return}
    loopVerse=false;track.range30=[+begin.value,+end.value];close();start(+begin.value)
   }),button(t('Stop repeating','إلغاء التكرار'),()=>{track.range30=null;loopVerse=false;close()}),button(t('Done','تم'),close))
   d.onclose=()=>{d.remove();opener.focus();if(parent.classList.contains('desk17'))parent.querySelector('.repeat18')?.setAttribute('aria-pressed',String(loopVerse))}
   parent.append(d);d.showModal()
  })
  return opener
 }

 audio.defaultPlaybackRate=audio.playbackRate=get('rate30',1)
 let mode='choice',pos=last,zoom=1
 const reset=()=>{cleanup();host.dataset.theme=theme;cleanup=()=>{};version++;clearTimeout(scrollTimer);stop();say('');body.replaceChildren()}
 const focus=()=>{body.tabIndex=-1;body.focus({preventScroll:true});if(host.getBoundingClientRect().top<0)host.scrollIntoView({block:'start',behavior:'instant'})}
 function minimize19(){
  const i=active??pos
  const track=audio
  if(!track.src)track.src=verseURL(i)
  track.onpause=track.onplay=track.onended=track.onplaying=track.onerror=null
  audio=node('audio')
  const mini=node('aside',undefined,'mini19'),resume=button('',()=>{window.resume19=true;window.goto19('Quran')}),play=button('',()=>{if(track.paused)start();else track.pause()}),close=button('×',()=>release(true))
  mini.dir=ar?'rtl':'ltr';mini.setAttribute('aria-label',t('Quran audio','تلاوة القرآن'))
  let index=i
  function refresh(){
   resume.textContent=label(index)
   resume.title=t('Return to Mushaf','العودة للمصحف')
   play.textContent=track.paused?'▶':'Ⅱ'
   play.setAttribute('aria-label',track.paused?t('Play','تشغيل'):t('Pause','إيقاف مؤقت'))
  }
  function release(stopNow){
   track.onplay=track.onpause=track.onended=track.onerror=null
   if(stopNow){track.pause();track.removeAttribute('src');track.load()}
   mini.remove();window.mini19=null
   return {track,index}
  }
  function fail(){refresh();resume.textContent=t('Audio unavailable · Open Quran','تعذّر التشغيل · افتح القرآن')}
  function start(){track.play().catch(fail)}
  track.onplay=track.onpause=refresh;track.onerror=fail
  track.onended=()=>{
   if(range30(track,index)!=null){index=range30(track,index);remember(index);track.src=verseURL(index);refresh();start();return}
   if(!loopVerse&&all[index+1]?.n!==all[index].n){refresh();return}
   if(!loopVerse)index++
   remember(index);track.src=verseURL(index);refresh();start()
  }
  window.mini19=release;refresh();mini.append(play,resume,close)
  close.setAttribute('aria-label',t('Stop recitation','إيقاف التلاوة'))
  document.body.append(mini);remember(index);go('Home')
 }

 function choice(){
  reset();panelOpen=false;loopVerse=false;mode='choice'
  const intro=node('div',undefined,'rIntro')
  intro.append(node('div','۞','rSeal'),node('h2',title),node('p',t('Choose how you’d like to read.','اختر طريقة القراءة.')))
  const pair=node('div',undefined,'rPair')
  for(const [key,text,sub,glyph] of [['read',readTitle,t('Adjust text, listen and explore tafsir','خصّص الخط واستمع واقرأ التفسير'),'آ'],['page',bookTitle,t('604 pages · read and listen','٦٠٤ صفحات · قراءة واستماع'),'۝']]){
   const b=button('',()=>open(key,pos),'rCard')
   b.append(node('span',glyph),node('strong',text),node('small',sub))
   pair.append(b)
  }
  intro.append(pair,node('p',t('Continue from ','تابع من ')+label(pos)+' · '+t('Page ','ص ')+all[pos].p))
  const tools=node('div',undefined,'rBar')
  tools.append(button(planTitle,plan),button(t('Bookmarks','المحفوظات')+' · '+marks.length,bookmarks),button(t('Hifz & revision','الحفظ والمراجعة'),()=>go('Memorization')))
  intro.append(tools);body.append(intro);focus()
 }
 function bookmarks(){
  reset();body.append(button(t('Back','رجوع'),choice),node('h2',t('Bookmarks','المحفوظات')))
  if(!marks.length)body.append(node('p',t('Tap Save under an ayah to return to it here.','اضغط على حفظ تحت الآية لتجدها هنا.')))
  for(const i of marks){
   const excerpt=node('p',all[i].text.split(' ').slice(0,10).join(' ')+(all[i].text.split(' ').length>10?'…':''),'excerpt17')
   excerpt.dir='rtl';excerpt.lang='ar';body.append(excerpt)
   const row=node('div',undefined,'rBar')
   row.append(button(label(i),()=>open('read',i)),button(bookTitle+' · '+all[i].p,()=>open('page',i)),button(t('Remove','حذف'),()=>{marks=marks.filter(v=>v!==i);save('marks',marks);bookmarks()}))
   body.append(row)
  }
  focus()
 }
 function plan(){
  reset();body.append(button(t('Back','رجوع'),choice),node('h2',planTitle),node('p',t('Read one juz each day for 30 days. Mark each juz when you finish.','اقرأ جزءًا كل يوم لمدة ٣٠ يومًا. حدّد كل جزء بعد إتمامه.')))
  const progress=node('progress'),count=node('strong'),grid=node('div',undefined,'rGrid')
  progress.max=30
  function update(){progress.value=completed.length;count.textContent=completed.length+' / 30 '+t('complete','مكتمل');save('done',completed)}
  update();body.append(count,progress)
  for(const [j,i] of jz.entries()){
   const box=node('div'),check=node('input'),tag=t('Juz ','الجزء ')+(j+1)
   check.type='checkbox';check.checked=completed.includes(j);check.setAttribute('aria-label',tag+t(' complete',' مكتمل'))
   check.onchange=()=>{completed=check.checked?[...completed,j]:completed.filter(k=>k!==j);update()}
   box.append(check,button(tag+' · '+all[i].p,()=>open('page',i)));grid.append(box)
  }
  const season=node('div');body.append(season);cleanup=window.notice16(season,ar,true)
  body.append(grid,button(t('Reset progress','تصفير التقدم'),()=>{if(confirm(t('Clear this plan?','مسح الخطة؟'))){completed=[];plan()}}),node('p',t('Taraweeh follows Isha. For confirmed local Taraweeh and Eid times, check with the office.','التراويح بعد العشاء. تواصل مع الإدارة لتأكيد مواعيد التراويح والعيد.')),button(t('Contact the center','اتصل بالمركز'),()=>go('Contact')))
  focus()
 }
 function open(key,i,autoPlay=false){
  if(!all[i])return
  reset();mode=key;pos=i;remember(i)
  if(window.mini19)window.mini19(true)
  if(window.transfer19){
   audio=window.transfer19;window.transfer19=null;active=i;panelOpen=true
  }
  if(audio.range30&&all[audio.range30[0]].n!==all[i].n)audio.range30=null
  const v=all[i],bar=node('div',undefined,'rBar'),nav=node('div',undefined,'rBar')
  const back=button(t('‹ Modes','الأنماط ›'),choice)
  const paper=pick(t('Appearance','المظهر'),[['paper',t('Light','نهاري')],['warm',t('Sepia','ورقي')],['night',t('Night','ليلي')]],theme,x=>{host.dataset.theme=x;if(key==='page')save('bookTheme',x);else{theme=x;save('theme',x)}})
  bar.append(back,button(key==='read'?bookTitle:readTitle,()=>open(key==='read'?'page':'read',pos),'rAccent'),paper,button(t('Saved','المحفوظات'),bookmarks))
  const jumpList=(text,list,cur)=>pick(text,list.map((start,j)=>[start,text+' '+(j+1)]),cur,x=>open(key,+x))
  const sura=pick(t('Surah','السورة'),starts.map((x,j)=>[x,(j+1)+' · '+name(j+1)]),starts[v.n-1],x=>open(key,+x))
  const juz=jumpList(t('Juz','الجزء'),jz,jz[v.j-1]),page=jumpList(t('Page','صفحة'),pt,pt[v.p-1])
  nav.append(sura,juz,page);body.append(bar,nav)
  if(key==='page'){host.dataset.theme=get('bookTheme','night');paper.value=host.dataset.theme;mushaf(v,autoPlay);return}
  else read(v,(a)=>{page.value=pt[a.p-1];juz.value=jz[a.j-1]})
  focus()
 }
 function mushaf(v,autoPlay){
  const token=version,modal=node('dialog',undefined,'desk17'),head=node('div',undefined,'top17'),foot=node('div',undefined,'bottom17')
  modal.setAttribute('aria-label',bookTitle)
  const stage=node('div',undefined,'stage17'),spread=node('div',undefined,'spread17'),meta=node('div',undefined,'meta17')
  stage.dir='ltr';spread.dir='rtl'
  const [bar,nav]=body.children,[back,reading,paper,saved]=bar.children,[sura,juz,page]=nav.children
  const wide=matchMedia('(min-width:850px) and (min-height:541px), (min-width:961px)'),dual=wide.matches&&get('pair',true)
  const first=dual?v.p-(v.p%2===0?1:0):v.p,lastPage=first+Number(dual)
  const arrows=d=>{const p=d>0?lastPage+1:first-(dual?2:1);if(pt[p-1]!=null){zoom=1;open('page',pt[p-1])}}
  const prev=button('→',()=>arrows(-1)),next=button('←',()=>arrows(1),'rAccent')
  const tip=(b,s)=>{b.title=s;b.setAttribute('aria-label',s)}
  tip(prev,t('Previous page','الصفحة السابقة'));tip(next,t('Next page','الصفحة التالية'))
  prev.disabled=first===1;next.disabled=lastPage===604
  const pages=button(dual?t('Single page','صفحة واحدة'):t('Two pages','صفحتان'),()=>{save('pair',!dual);zoom=1;open('page',pos)})
  pages.hidden=!wide.matches
  const style=fontPick(()=>requestAnimationFrame(fit))
  const ayah=pick(t('Ayah','الآية'),[],pos,x=>advance(+x,panelOpen&&!audio.paused))
  const group=node('div',undefined,'jump17'),actions=node('div',undefined,'opts17')
  group.append(sura,ayah,juz,page);actions.append(pages,style,paper)
  back.textContent=t('‹ Exit','خروج ›')
  const quiet=button('',()=>{save('focus24',!modal.classList.contains('focus24'));setQuiet(!modal.classList.contains('focus24'))},'quiet24')
  function setQuiet(on){
   modal.classList.toggle('focus24',on)
   quiet.textContent=on?t('Show tools','الأدوات'):t('Focus','تركيز')
   quiet.setAttribute('aria-pressed',String(on))
  }
  setQuiet(get('focus24',true))
  head.append(back,group,actions,quiet)
  const flag=button('',()=>toggle(pos),'flag17'),info=node('span','','ref17')
  const status=node('span','','status17');status.setAttribute('role','status')
  const down=button('−',()=>magnify(-1)),up=button('+',()=>magnify(1))
  tip(down,t('Zoom out','تصغير'));tip(up,t('Zoom in','تكبير'))
  const count=node('span',first+(dual?' – '+lastPage:'')+' / 604','count17')
  count.dir='ltr'
  const turn=node('div',undefined,'turn17');turn.dir='ltr';turn.append(next,count,prev)
  const scale=node('div',undefined,'scale17');scale.append(down,up)
  const strip=node('div',undefined,'strip18'),controls=node('div',undefined,'controls18')
  const listen=button(t('Listen','استماع'),()=>{if(!panelOpen){panelOpen=true;showPlayer();playHere(pos)}else{clearVoice();panelOpen=false;showPlayer()}},'listen18')
  const reciter=pick(t('Reciter','القارئ'),voice.map(([code,en,arabic],j)=>[j,ar?arabic:en]),speaker,x=>{
   const resume=!audio.paused
   clearVoice();speaker=+x;save('speaker',speaker)
   if(resume)playHere(pos)
  })
  const togglePlay=button('',()=>{if(audio.paused)playHere(pos);else audio.pause()},'play18')
  const before=button('‹',()=>advance(pos-1,!audio.paused)),after=button('›',()=>advance(pos+1,!audio.paused))
  tip(before,t('Previous ayah','الآية السابقة'));tip(after,t('Next ayah','الآية التالية'))
  const repeat=button('↻',()=>{audio.range30=null;loopVerse=!loopVerse;syncPlayer()},'repeat18')
  tip(repeat,t('Repeat this ayah','تكرار الآية'))
  const transport=node('div',undefined,'transport18');transport.dir='ltr'
  transport.append(before,togglePlay,after)
  const now=node('span','','now18'),note=node('span','','note18')
  note.setAttribute('role','status')
  controls.append(reciter,transport,repeat,audio30(modal,i=>advance(i,true)),now,note)
  strip.append(meta,controls)
  let ticket=0
  function syncPlayer(){
   const paused=audio.paused
   togglePlay.textContent=paused?'▶':'Ⅱ'
   tip(togglePlay,paused?t('Play','تشغيل'):t('Pause','إيقاف مؤقت'))
   repeat.setAttribute('aria-pressed',String(loopVerse))
   before.disabled=pos<=0;after.disabled=pos>=all.length-1
   const a=all[pos]
   now.textContent=a.n+':'+a.a;now.dir='ltr'
   spread.classList.toggle('reciting18',!paused)
  }
  function showPlayer(){
   listen.textContent=panelOpen?t('× Close audio','× إغلاق الصوت'):t('▶ Listen','▶ استماع')
   listen.setAttribute('aria-expanded',String(panelOpen))
   meta.hidden=panelOpen;controls.hidden=!panelOpen
   syncPlayer()
  }
  function clearVoice(){ticket++;stop();note.textContent='';syncPlayer()}
  function failure(){
   if(!dead&&version===token&&audio.hasAttribute('src')){
    note.textContent=t('Could not play. Check internet or try another reciter.','تعذّر التشغيل. تحقق من الاتصال أو غيّر القارئ.')
    syncPlayer()
   }
  }
  function playHere(i){
   const request=++ticket
   note.textContent=''
   select(i)
   if(active!==i||audio.error||audio.ended){active=i;audio.src=verseURL(i)}
   audio.play().catch(e=>{
    if(request!==ticket||dead||version!==token||e.name==='AbortError')return
    if(e.name==='NotAllowedError'){note.textContent=t('Press Play to continue.','اضغط تشغيل للمتابعة.');syncPlayer()}
    else failure()
   })
   syncPlayer()
  }
  function advance(i,play){
   if(!all[i])return
   const p=all[i].p
   if(p<first||p>lastPage){zoom=1;open('page',i,play);return}
   if(play)playHere(i)
   else{clearVoice();select(i);syncPlayer()}
  }
  audio.onplay=audio.onpause=()=>{if(version===token)syncPlayer()}
  audio.onplaying=()=>{
   if(version!==token||active==null)return
   note.textContent='';syncPlayer()
   if(all[active+1]?.n===all[active].n)ahead.src=verseURL(active+1)
  }
  audio.onerror=failure
  audio.onended=()=>{
   if(dead||version!==token||active==null)return
   if(range30(audio,active)!=null)advance(range30(audio,active),true);else if(loopVerse)playHere(active)
   else if(all[active+1]?.n===all[active].n)advance(active+1,true)
   else{syncPlayer();note.textContent=t('End of surah','نهاية السورة')}
  }
  showPlayer()
  const mini=button(t('Minimize','تصغير'),minimize19,'min19')
  controls.append(mini)
  foot.append(turn,listen,flag,saved,reading,scale)

  const guide=node('span',t('Tap a verse number to bookmark it','اضغط رقم الآية لحفظها'))
  const source=node('a','Tanzil');source.href='https://tanzil.net/';source.target='_blank';source.rel='noopener'
  meta.append(info,status,guide,source)
  const size29=pick(t('Page text','حجم النص'),[['fit',t('Full page','صفحة كاملة')],['large',t('Large','كبير')],['xl',t('Extra large','كبير جداً')]],get('mobile29','large'),x=>{
    save('mobile29',x);zoom=1;fit();reveal29(pos)
   })
   size29.classList.add('size29');head.append(size29)
   function reveal29(i){
    requestAnimationFrame(()=>{
     if(!modal.open||!modal.classList.contains('flow29')||pos!==i)return
     const el=bits.find(b=>+b.dataset.i===i)
     if(!el)return
     const a=el.getClientRects()[0],s=stage.getBoundingClientRect()
     if(a&&(a.top<s.top||a.bottom>s.bottom))stage.scrollTop+=a.top-s.top-28
    })
   }
   stage.append(spread);modal.append(head,stage,strip,foot)
  body.replaceChildren(modal);modal.showModal()
  const rows=[],bits=[],markers=[]
  let manual33=false;function select(i,highlight=true){
   if(i!==pos){manual33=false;reveal29(i)}
   pos=i;remember(i)
   const a=all[i],has=marks.includes(i)
   info.textContent=label(i)
   flag.textContent=(has?'✓ '+t('Saved ','محفوظ '):t('Save ','حفظ '))+a.n+':'+a.a
   flag.setAttribute('aria-pressed',has)
   tip(flag,(has?t('Remove bookmark ','إزالة العلامة '):t('Bookmark ','حفظ '))+label(i))
   saved.textContent=t('Bookmarks','المحفوظات')+' ('+marks.length+')'
   for(const b of bits)b.classList.toggle('selected17',highlight&&+b.dataset.i===i)
   for(const b of markers)b.setAttribute('aria-pressed',marks.includes(+b.dataset.i))
   if(sura.value!=starts[a.n-1]||!ayah.length){
    ayah.replaceChildren(...by[a.n].map(m=>new Option(t('Ayah ','آية ')+m.a,m.i)))
   }
   sura.value=starts[a.n-1];ayah.value=i;juz.value=jz[a.j-1];page.value=pt[a.p-1]
  }
  function toggle(i){
   marks=marks.includes(i)?marks.filter(x=>x!==i):[i,...marks]
   const ok=put('marks',marks);if(!panelOpen||audio.paused){if(panelOpen&&pos!==i)clearVoice();select(i);syncPlayer()}else select(pos)
   status.textContent=!ok?t('Session only','لهذه الجلسة فقط'):marks.includes(i)?t('Bookmark saved','تم الحفظ'):t('Bookmark removed','تم الحذف')
   if(panelOpen)note.textContent=status.textContent;guide.hidden=true;clearTimeout(timer)
   timer=setTimeout(()=>{if(note.textContent===status.textContent)note.textContent='';status.textContent='';guide.hidden=false},2000)
  }
  let timer
  for(let p=first;p<=lastPage;p++){
   const sheet=node('section',undefined,'leaf17'),title=node('div',undefined,'title17'),panel=node('div',undefined,'panel17'),start=all[pt[p-1]]
   if(p<=2)sheet.classList.add('opening17');sheet.lang='ar';sheet.dir='rtl';sheet.setAttribute('aria-label','صفحة '+num(p))
   title.append(node('span',names[start.n-1][1]),node('span','الجزء '+num(start.j)))
   const printed=lines[p-1].slice();if(p<=2)printed.push(...printed.splice(0,3))
   for(const line of printed){
    const row=node('div',undefined,'line17'),ink=node('span')
    if(Array.isArray(line)){
     let part
     for(const [word,i] of line){
      const end=word.startsWith('﴿')
      if(end||!part||+part.dataset.i!==i){
       if(ink.childNodes.length)ink.append(' ')
       part=end?button(num(all[i].a),()=>toggle(i),'num17'):node('span','','words17')
       if(end){tip(part,t('Toggle bookmark ','حفظ أو حذف ')+label(i));markers.push(part)}
       else part.onclick=()=>panelOpen?advance(i,!audio.paused):select(i)
       part.dataset.i=i;bits.push(part);ink.append(part)
      }
      if(!end)part.textContent+=(part.textContent?' ':'')+word
     }
    }else if(line< -200)ink.textContent=by[-line-200][0].bism
    else if(line<0){ink.textContent=names[-line-1][1];row.classList.add('chapter17')}
    if(line< -200)row.classList.add("bism29")
    row.append(ink);panel.append(row);rows.push([row,ink,p>2&&Array.isArray(line)&&line.length>5])
   }
   sheet.append(title,panel,node('div','۞  '+num(p)+'  ۞','folio17'));spread.append(sheet)
  }
  select(v.i,marks.includes(v.i)||v.i!==pt[v.p-1])
  function magnify(d){zoom=Math.min(2.5,Math.max(1,zoom+d*.25));fit()}
  function fit(){
    if(dead||version!==token||!modal.open)return;const flowing=!wide.matches&&size29.value!=='fit'
    modal.classList.toggle('flow29',flowing)
    if(flowing){
     modal.style.setProperty('--arabic29',size29.value==='xl'?'42px':'36px')
     return
    }
   if(dead||version!==token)return
   const width=Math.floor(Math.min((stage.clientWidth-4)/(dual?2:1),(stage.clientHeight-4)*.735)*zoom)
   spread.style.width=width*(dual?2:1)+'px';spread.style.height=Math.floor(width/.735)+'px'
   up.disabled=zoom>=2.5;down.disabled=zoom<=1
   const ratios=rows.map(([r,x,wide])=>Math.min(wide?1.22:1,(r.clientWidth-3)/Math.max(1,x.offsetWidth)))
   rows.forEach(([,x],j)=>x.style.transform='scaleX('+ratios[j]+')')
  }
  const resize=new ResizeObserver(()=>{
   if(!modal.open||dead||version!==token)return
   if(dual!==(wide.matches&&get('pair',true))){change();return}
   fit()
  });resize.observe(stage)
    // Preserve an ayah and its offset within the viewport, including long ayahs.
  let timer33
  const anchor33=get('anchor33',null)
  function save33(){
   if(!modal.open||!modal.classList.contains('flow29')||!manual33||!audio.paused)return
   const top=stage.getBoundingClientRect().top
   const bit=bits.find(b=>b.getBoundingClientRect().bottom>top+18)
   if(!bit)return
   const i=+bit.dataset.i,r=bit.getBoundingClientRect()
   if(!all[i]||!r.height)return
   pos=i;remember(i);put('anchor33',{i,part:bits.indexOf(bit),ratio:(top-r.top)/r.height})
  }
  function restore33(){
   if(manual33||!modal.open||!modal.classList.contains('flow29')||autoPlay||anchor33?.i!==pos||!Number.isFinite(anchor33.ratio))return
   const bit=bits[anchor33.part]
   if(!bit||+bit.dataset.i!==pos)return
   if(!bit)return
   const r=bit.getBoundingClientRect()
   stage.scrollTop+=r.top-stage.getBoundingClientRect().top+r.height*anchor33.ratio
  }
  for(const type of ['touchmove','wheel','pointermove'])stage.addEventListener(type,e=>{
   if(type!=='pointermove'||e.buttons)manual33=true
  },{passive:true})
  stage.addEventListener('scroll',()=>{clearTimeout(timer33);timer33=setTimeout(save33,150)},{passive:true})
  window.addEventListener('pagehide',save33)
  fit();reveal29(pos);document.fonts.ready.then(()=>{
   if(!modal.open)return
   fit();if(!manual33)reveal29(pos);requestAnimationFrame(restore33)
  })

  const change=()=>{if(!modal.open||dead||version!==token)return;save33();zoom=1;open('page',pos)}
  wide.addEventListener('change',change)
  let start=null
  stage.addEventListener('touchstart',e=>{start=e.touches.length===1&&zoom===1&&(window.visualViewport?.scale||1)<=1.01?e.touches[0]:null},{passive:true})
  stage.addEventListener('touchend',e=>{if(!start)return;const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;start=null;if(Math.abs(dx)>55&&Math.abs(dx)>2*Math.abs(dy))arrows(dx>0?1:-1)},{passive:true})
  modal.onkeydown=e=>{e.stopPropagation();if(e.target.tagName!=='SELECT'&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();arrows(e.key==='ArrowLeft'?1:-1)}}
  let idle30,keyboard30=false
  const revealTools30=button(t('Show controls','إظهار الأدوات'),()=>{wake30();back.focus({preventScroll:true})},'wake30')
  modal.append(revealTools30)
  function wake30(){
   clearTimeout(idle30);modal.classList.remove('rest30')
   idle30=setTimeout(()=>{
    if(modal.open&&!panelOpen&&!modal.querySelector('dialog[open]')&&!modal.querySelector('select:focus')&&!keyboard30&&get('hide30',true))modal.classList.add('rest30')
   },5500)
  }
  const auto30=button('',()=>{save('hide30',!get('hide30',true));label30();wake30()})
  function label30(){auto30.textContent=get('hide30',true)?t('Auto-hide on','إخفاء تلقائي'):t('Auto-hide off','إظهار دائم');auto30.setAttribute('aria-pressed',get('hide30',true))}
  label30();actions.append(auto30)
  modal.addEventListener('keydown',()=>{keyboard30=true;wake30()},true)
  modal.addEventListener('pointerdown',e=>{keyboard30=false;if(e.target!==revealTools30&&!modal.classList.contains('rest30'))wake30()})
  modal.addEventListener('click',wake30);wake30()

  modal.oncancel=e=>{e.preventDefault();choice()}
  if(panelOpen)select(v.i)
  if(autoPlay)playHere(v.i)
  cleanup=()=>{save33();clearTimeout(timer33);window.removeEventListener("pagehide",save33);clearTimeout(idle30);audio.onpause=audio.onplay=audio.onerror=audio.onplaying=audio.onended=null;clearTimeout(timer);resize.disconnect();wide.removeEventListener('change',change);modal.close()}
 }
 function read(v,updateNav){
  const n=v.n,list=by[n],token=version,rows=[],scroll=node('div',undefined,'rScroll')
  const options=node('details'),summary=node('summary',t('Reading settings','إعدادات القراءة')),tools=node('div',undefined,'rBar'),playbar=node('div',undefined,'rBar')
  options.append(summary,tools)
  const font=()=>{scroll.style.setProperty('--rSize',size+'px');scroll.style.setProperty('--rLead',space)}
  font()
  const grow=d=>{size=Math.max(22,Math.min(54,size+d));save('size',size);font();locate(pos)}
  const spacing=pick(t('Line spacing','تباعد الأسطر'),[[1.8,t('Close','متقارب')],[2,t('Normal','عادي')],[2.5,t('Spacious','متباعد')]],space,x=>{space=+x;save('space',space);font();locate(pos)})
  const en=button(t('English translation','الترجمة الإنجليزية'),()=>{translated=!translated;save('en',translated);extras();locate(pos)})
  const colors=button(t('Tajweed','التجويد'),()=>{taj=!taj;save('taj',taj);extras();locate(pos)})
  tools.append(fontPick(()=>locate(pos)),button('A−',()=>grow(-2)),button('A+',()=>grow(2)),spacing,en,colors)
  const legend=node('small'),info=node('p','','rStatus')
  info.setAttribute('role','status')
  options.append(legend)
  const voiceSelect=pick(t('Reciter','القارئ'),voice.map(([code,e,a],j)=>[j,ar?a:e]),speaker,x=>{speaker=+x;save('speaker',speaker);if(!audio.paused)play(active??pos);else cue(pos)})
  const verse=pick(t('Ayah','الآية'),list.map(a=>[a.i,t('Ayah ','آية ')+a.a]),v.i,x=>{audio.pause();cue(+x);locate(+x)})
  playbar.append(audio30(body,play),voiceSelect,verse,button(t('Surah tafsir','تفسير السورة'),()=>tafsir(0)))
  const dlg=node('dialog',undefined,'rDialog'),close=button(t('Close ×','إغلاق ×'),()=>dlg.close()),panel=node('div')
  dlg.onkeydown=e=>{if(e.key==="Escape")e.stopPropagation()}
  dlg.append(close,panel);dlg.setAttribute('aria-label',t('Tafsir','التفسير'))
  function tafsir(a){audio.pause();dlg.showModal();window.iclTafsir(panel,n,a,list)}
  const follow=node('input');follow.type='checkbox';follow.checked=true
  const lbl=node('label');lbl.append(follow,' '+t('Follow recitation','متابعة التلاوة'))
  body.append(options,playbar,audio,button(t('Minimize player','تصغير المشغّل'),minimize19,'min19'),lbl,info,scroll,dlg)
  scroll.tabIndex=0;scroll.setAttribute('aria-label',name(n))
  const url=verseURL
  function cue(i){active=i;audio.src=url(i)}
  function play(i){cue(i);audio.play().catch(()=>{if(version===token&&audio.paused)say(t('Tap play to retry or choose another reciter.','اضغط للتشغيل أو اختر قارئاً آخر.'))})}
  function mark(i){
   if(!all[i]||all[i].n!==n)return
   pos=i;remember(i);updateNav(all[i]);verse.value=i
  }
  const offset33=get('verseOffset33',null)
  let initial33=true
  for(const type of ['touchmove','wheel','pointerdown','keydown'])scroll.addEventListener(type,()=>initial33=false,{passive:true})
  function locate(i){mark(i);const r=rows[all[i].a-1];if(r)scroll.scrollTop=r.row.offsetTop-rows[0].row.offsetTop+(initial33&&offset33?.i===i&&Number.isFinite(offset33.ratio)&&audio.paused?r.row.offsetHeight*offset33.ratio:0)}
  audio.onplaying=()=>{
   if(version!==token||active==null)return
   say('')
   scroll.querySelector('[aria-current]')?.removeAttribute('aria-current')
   rows[all[active].a-1].row.setAttribute('aria-current','true')
   if(follow.checked)locate(active)
   if(all[active+1]?.n===n)ahead.src=url(active+1)
  }
  audio.onended=()=>{if(range30(audio,active)!=null)play(range30(audio,active));else if(all[active+1]?.n===n)play(active+1);else say(t('End of surah','نهاية السورة'))}
  audio.onerror=()=>{if(audio.hasAttribute('src')&&version===token)say(t('Audio unavailable. Check your connection.','تعذر تشغيل الصوت، تحقق من الاتصال.'))}
  for(const a of list){
   const row=node('article'),p=node('p',a.text,'rArabic'),tr=node('p','','rEnglish'),actions=node('div',undefined,'rBar')
   p.lang='ar';p.dir='rtl';tr.lang='en';tr.dir='ltr'
   const flag=button('',()=>{marks=marks.includes(a.i)?marks.filter(k=>k!==a.i):[...marks,a.i];save('marks',marks);refresh();mark(a.i)})
   const refresh=()=>{const has=marks.includes(a.i);flag.textContent=has?t('★ Saved','★ محفوظ'):t('☆ Save','☆ حفظ');flag.setAttribute('aria-pressed',has)}
   refresh()
   const listen=button('▶ '+n+':'+a.a,()=>play(a.i))
   listen.setAttribute('aria-label',t('Play ayah ','تشغيل الآية ')+a.a)
   actions.append(listen,flag,button(t('Tafsir','التفسير'),()=>tafsir(a.a)),button(t('Practice','حفظ الآية'),()=>{mark(a.i);go('Memorization',[n,a.a])}))
   row.append(p,tr,actions);scroll.append(row);rows.push({row,p,tr,a})
  }
  let revision=0
  async function extras(){
   const run=++revision
   en.setAttribute('aria-pressed',translated);colors.setAttribute('aria-pressed',taj)
   legend.textContent=taj?t('Tajweed · <a href="hub/reader16/Sch-OFL.txt">Scheherazade New</a> · Al Quran Cloud. See Hifz for the color rules.','التجويد · راجع الحفظ لشرح الألوان.'):''
   for(const r of rows){r.tr.hidden=!translated;r.p.textContent=r.a.text}
   const requested=[...(translated?['en.asad']:[]),...(taj?['quran-tajweed']:[])]
   info.textContent=requested.length?t('Loading reading aids…','جارٍ التحميل…'):''
   const results=await Promise.allSettled(requested.map(k=>edition(n,k,list.length)))
   if(run!==revision||version!==token||dead)return
   let misses=[]
   results.forEach((result,i)=>{
    const key=requested[i]
    if(result.status!=='fulfilled'){misses.push(key);return}
    rows.forEach(({tr,p},j)=>{if(key==='en.asad')tr.textContent=result.value[j];else colorText(p,result.value[j],ar)})
   })
   info.textContent=misses.length?t('Unavailable online: ','تعذّر التحميل: ')+misses.join(', '):(translated?'English · Muhammad Asad':'')
   if(requested.length&&initial33)locate(pos)
  }
  scroll.onscroll=()=>{clearTimeout(scrollTimer);scrollTimer=setTimeout(()=>{
   if(token!==version||dead||(!audio.paused&&follow.checked))return
   const top=scroll.getBoundingClientRect().top
   const item=rows.find(r=>r.row.getBoundingClientRect().bottom>top+40)
   if(item){
    mark(item.a.i)
    const r=item.row.getBoundingClientRect()
    if(r.height)put('verseOffset33',{i:item.a.i,ratio:(top-r.top)/r.height})
   }
  },180)}
  scroll.append(node('div',undefined,'rSpace'))
  cue(v.i);locate(v.i);extras()
  document.fonts.ready.then(()=>{if(!dead&&token===version&&initial33)locate(pos)})
 }
 pos=by[jump?.[0]]?.[jump?.[1]-1]?.i??last
 if(window.mini19){
  const {track,index}=window.mini19(false)
  window.transfer19=track;window.resume19=false;open('page',index)
 }else if(window.resume19){window.resume19=false;open('page',pos)}
 else choice()
 }).catch(e=>{if(current()){say(t('Could not load the Arabic text. Reconnect and retry.','تعذّر تحميل النص. تحقق من الاتصال.'));body.replaceChildren(button(t('Reload','تحديث'),()=>location.reload()));console.error(e)}})
 return ()=>{dead=true;version++;cleanup();clearTimeout(scrollTimer);stop();host.replaceChildren()}
}
})()
