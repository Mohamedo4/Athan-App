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
 let size=get('size',30),space=get('space',2),theme=get('theme',dark?'night':'paper'),translated=get('en',false),taj=get('taj',false),speaker=get('speaker',0)
 const audio=node('audio'),ahead=node('audio'),body=node('div',undefined,'rBody'),message=node('p','','rStatus')
 audio.controls=true;audio.preload='none';ahead.preload='auto';message.setAttribute('role','status')
 const say=v=>message.textContent=v
 host.className='r16';host.dataset.theme=theme;host.dir=ar?'rtl':'ltr'
 const offline=node('span',t('Preparing offline text…','جارٍ حفظ النص…'))
 const credit=node('small',undefined,'rCredit')
 credit.innerHTML='<a href="https://tanzil.net/" target="_blank" rel="noopener">Tanzil Project</a> · <a href="hub/reader16/quran.txt">CC BY 3.0</a> · <a href="hub/reader16/OFL.txt">Amiri Quran</a> · Al Quran Cloud · EveryAyah'
 credit.prepend(offline,' · ')
 host.replaceChildren(message,body,credit)
 if('serviceWorker' in navigator){
  navigator.serviceWorker.register('./sw.js?v=16',{scope:'./',updateViaCache:'none'}).then(async reg=>{
   await navigator.serviceWorker.ready
   const ok=await caches.has('lumberton-reader-16')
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
 let mode='choice',pos=last,zoom=1
 const reset=()=>{cleanup();cleanup=()=>{};version++;clearTimeout(scrollTimer);stop();say('');body.replaceChildren()}
 const focus=()=>{body.tabIndex=-1;body.focus({preventScroll:true});if(host.getBoundingClientRect().top<0)host.scrollIntoView({block:'start',behavior:'instant'})}
 function choice(){
  reset();mode='choice'
  const intro=node('div',undefined,'rIntro')
  intro.append(node('div','۞','rSeal'),node('h2',title),node('p',t('Choose how you’d like to read.','اختر طريقة القراءة.')))
  const pair=node('div',undefined,'rPair')
  for(const [key,text,sub,glyph] of [['read',readTitle,t('Adjust text, listen and explore tafsir','خصّص الخط واستمع واقرأ التفسير'),'آ'],['page',bookTitle,t('604 pages · swipe or turn the page','٦٠٤ صفحات · اسحب لتقليب الصفحات'),'۝']]){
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
 function open(key,i){
  if(!all[i])return
  reset();mode=key;pos=i;remember(i)
  const v=all[i],bar=node('div',undefined,'rBar'),nav=node('div',undefined,'rBar')
  const back=button(t('‹ Modes','الأنماط ›'),choice)
  const paper=pick(t('Appearance','المظهر'),[['paper',t('Light','نهاري')],['warm',t('Sepia','ورقي')],['night',t('Night','ليلي')]],theme,x=>{theme=x;host.dataset.theme=x;save('theme',x)})
  bar.append(back,button(key==='read'?bookTitle:readTitle,()=>open(key==='read'?'page':'read',pos),'rAccent'),paper,button(t('Saved','المحفوظات'),bookmarks))
  const jumpList=(text,list,cur)=>pick(text,list.map((start,j)=>[start,text+' '+(j+1)]),cur,x=>open(key,+x))
  const sura=pick(t('Surah','السورة'),starts.map((x,j)=>[x,(j+1)+' · '+name(j+1)]),starts[v.n-1],x=>open(key,+x))
  const juz=jumpList(t('Juz','الجزء'),jz,jz[v.j-1]),page=jumpList(t('Page','صفحة'),pt,pt[v.p-1])
  nav.append(sura,juz,page);body.append(bar,nav)
  if(key==='page')mushaf(v)
  else read(v,(a)=>{page.value=pt[a.p-1];juz.value=jz[a.j-1]})
  focus()
 }
 function mushaf(v){
  const page=v.p,grid=node('div',undefined,'rCanvas'),paper=node('div',undefined,'rPaper'),ctl=node('div',undefined,'rBar')
  const previous=button(t('Previous','السابقة'),()=>turn(-1)),next=button(t('Next','التالية'),()=>turn(1),'rAccent')
  previous.disabled=page===1;next.disabled=page===604
  function turn(d){if(pt[page+d-1]!=null)open('page',pt[page+d-1])}
  const scale=()=>{paper.style.width=100*zoom+'%';if(zoom===1)grid.scrollTo(0,0)}
  const plus=button('+',()=>{zoom=Math.min(3,zoom+.25);scale()}),minus=button('−',()=>{zoom=Math.max(1,zoom-.25);scale()})
  plus.setAttribute('aria-label',t('Zoom in','تكبير'));minus.setAttribute('aria-label',t('Zoom out','تصغير'))
  ctl.append(previous,minus,node('b',page+' / 604'),plus,next)
  const frame=node('div',undefined,'rBook')
  paper.dir='rtl'
  const sheet=node('div',undefined,'rSheet')
  const head=node('div',undefined,'rHead')
  head.append(node('span',names[all[pt[page-1]].n-1][1]),node('span','الجزء '+num(all[pt[page-1]].j)))
  paper.append(head,sheet,node('div',num(page),'rPageNo'))
  const rows=[]
  const printed=lines[page-1].slice();if(page<=2)printed.push(...printed.splice(0,3))
  for(const line of printed){
   const row=node('div',undefined,'rLine'),ink=node('span')
   row.lang='ar';row.append(ink)
   if(Array.isArray(line)){
    ink.textContent=line.map(x=>x[0]).join(' ')
    if(page>2&&line.length>=6)row.classList.add('rWide')
   }else if(line< -200){ink.textContent=by[-line-200][0].bism}
   else if(line<0){ink.textContent=names[-line-1][1];row.classList.add('rChapter')}
   rows.push([row,ink]);sheet.append(row)
  }
  grid.append(paper);frame.append(grid,ctl);body.append(frame);scale()
  const token=version
  function fit(){
   if(dead||token!==version)return
   for(const [r,x] of rows){
    const ratio=(r.clientWidth-4)/Math.max(1,x.offsetWidth)
    x.style.transform='scaleX('+Math.min(r.classList.contains('rWide')?1.18:1,ratio)+')'
   }
  }
  document.fonts.load('32px ICLQ').then(fit).catch(fit)
  const resize=new ResizeObserver(fit);resize.observe(sheet);cleanup=()=>resize.disconnect()
  let start=null
  grid.addEventListener('touchstart',e=>{start=e.touches.length===1&&zoom===1&&(!window.visualViewport||window.visualViewport.scale<=1.01)?e.touches[0]:null},{passive:true})
  grid.addEventListener('touchend',e=>{if(!start)return;const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;start=null;if(Math.abs(dx)>55&&Math.abs(dx)>2*Math.abs(dy))turn(dx>0?1:-1)},{passive:true})
  grid.tabIndex=0;grid.setAttribute('aria-label',t('Mushaf page. Swipe right to advance.','صفحة المصحف. اسحب يميناً للتقدم.'))
  grid.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();turn(e.key==='ArrowRight'?1:-1)}}
  body.append(node('small',t('Swipe right for the next page. Pinch to zoom. Switch to Reading for audio and tafsir.','اسحب يمينًا للصفحة التالية. كبّر بإصبعين. انتقل إلى القراءة للصوت والتفسير.')))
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
  tools.append(button('A−',()=>grow(-2)),button('A+',()=>grow(2)),spacing,en,colors)
  const legend=node('small'),info=node('p','','rStatus')
  info.setAttribute('role','status')
  options.append(legend)
  const voiceSelect=pick(t('Reciter','القارئ'),voice.map(([code,e,a],j)=>[j,ar?a:e]),speaker,x=>{speaker=+x;save('speaker',speaker);if(!audio.paused)play(active??pos);else cue(pos)})
  const verse=pick(t('Ayah','الآية'),list.map(a=>[a.i,t('Ayah ','آية ')+a.a]),v.i,x=>{audio.pause();cue(+x);locate(+x)})
  playbar.append(voiceSelect,verse,button(t('Surah tafsir','تفسير السورة'),()=>tafsir(0)))
  const dlg=node('dialog',undefined,'rDialog'),close=button(t('Close ×','إغلاق ×'),()=>dlg.close()),panel=node('div')
  dlg.onkeydown=e=>{if(e.key==="Escape")e.stopPropagation()}
  dlg.append(close,panel);dlg.setAttribute('aria-label',t('Tafsir','التفسير'))
  function tafsir(a){audio.pause();dlg.showModal();window.iclTafsir(panel,n,a,list)}
  const follow=node('input');follow.type='checkbox';follow.checked=true
  const lbl=node('label');lbl.append(follow,' '+t('Follow recitation','متابعة التلاوة'))
  body.append(options,playbar,audio,lbl,info,scroll,dlg)
  scroll.tabIndex=0;scroll.setAttribute('aria-label',name(n))
  const pad=x=>('00'+x).slice(-3),url=i=>'https://everyayah.com/data/'+voice[speaker][0]+'/'+pad(n)+pad(all[i].a)+'.mp3'
  function cue(i){active=i;audio.src=url(i)}
  function play(i){cue(i);audio.play().catch(()=>{if(version===token&&audio.paused)say(t('Tap play to retry or choose another reciter.','اضغط للتشغيل أو اختر قارئاً آخر.'))})}
  function mark(i){
   if(!all[i]||all[i].n!==n)return
   pos=i;remember(i);updateNav(all[i]);verse.value=i
  }
  function locate(i){mark(i);const r=rows[all[i].a-1];if(r)scroll.scrollTop=r.row.offsetTop-rows[0].row.offsetTop}
  audio.onplaying=()=>{
   if(version!==token||active==null)return
   say('')
   scroll.querySelector('[aria-current]')?.removeAttribute('aria-current')
   rows[all[active].a-1].row.setAttribute('aria-current','true')
   if(follow.checked)locate(active)
   if(all[active+1]?.n===n)ahead.src=url(active+1)
  }
  audio.onended=()=>{if(all[active+1]?.n===n)play(active+1);else say(t('End of surah','نهاية السورة'))}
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
   row.append(actions,p,tr);scroll.append(row);rows.push({row,p,tr,a})
  }
  let revision=0
  async function extras(){
   const run=++revision
   en.setAttribute('aria-pressed',translated);colors.setAttribute('aria-pressed',taj)
   legend.textContent=taj?t('Tajweed · Al Quran Cloud. See Hifz for the color rules.','التجويد · راجع الحفظ لشرح الألوان.'):''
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
   if(requested.length)locate(pos)
  }
  scroll.onscroll=()=>{clearTimeout(scrollTimer);scrollTimer=setTimeout(()=>{
   if(token!==version||dead||(!audio.paused&&follow.checked))return
   const top=scroll.getBoundingClientRect().top
   const item=rows.find(r=>r.row.getBoundingClientRect().bottom>top+40)
   if(item)mark(item.a.i)
  },180)}
  scroll.append(node('div',undefined,'rSpace'))
  cue(v.i);locate(v.i);extras()
  document.fonts.ready.then(()=>{if(!dead&&token===version)locate(pos)})
 }
 pos=by[jump?.[0]]?.[jump?.[1]-1]?.i??last
 choice()
 }).catch(e=>{if(current()){say(t('Could not load the Arabic text. Reconnect and retry.','تعذّر تحميل النص. تحقق من الاتصال.'));body.replaceChildren(button(t('Reload','تحديث'),()=>location.reload()));console.error(e)}})
 return ()=>{dead=true;version++;cleanup();clearTimeout(scrollTimer);stop();host.replaceChildren()}
}
})()
