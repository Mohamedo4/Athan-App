(()=>{
const d=document, root=d.documentElement, tv=d.createElement('dialog')
tv.id='masjidTV'
tv.setAttribute('aria-labelledby','tvName')
d.body.append(tv)
const zone='America/New_York', fmt=(locale,options)=>new Intl.DateTimeFormat(locale,{timeZone:zone,...options})
const key=fmt('sv-SE',{}).format, clock=fmt('en-US',{hour:'numeric',minute:'2-digit'}).format
const names=['Fajr','Sunrise','Dhuhr','Asr','Maghrib','Isha'], arabic=['الفجر','الشروق','الظهر','العصر','المغرب','العشاء']
const get=s=>tv.querySelector(s), put=(s,v)=>{if(get(s).textContent!==v)get(s).textContent=v}
const read=k=>{try{return localStorage.getItem(k)}catch{}}, save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}}
let live=[],timer,lock,ar,signature,events,friday,night,quiet=Number(read('icl.quiet')??10),owned=false
const t=(a,b)=>ar?b:a, name=n=>ar?arabic[names.indexOf(n)]:n
addEventListener('icl-clock',e=>{if(Array.isArray(e.detail?.events))live=e.detail.events})
function schedule(k){
 const a=live.filter(e=>Number.isFinite(e.time)&&key(e.time*1000)===k)
 return a.length===11?a:(window.ICL?.events||[]).filter(e=>Math.abs(e.time*1000-Date.parse(k+'T12:00Z'))<86400000&&key(e.time*1000)===k)
}
function populate(today,now){
 const noon=Date.parse(today+'T12:00Z'), tomorrow=key(noon+86400000)
 const a=schedule(today), b=schedule(tomorrow)
 events=[...a,...b].filter(e=>e.kind!=='sunrise').sort((x,y)=>x.time-y.time)
 friday=new Date(noon).getUTCDay()===5
 const locale=ar?'ar':'en-US'
 put('#tvDate',fmt(locale,{weekday:'long',month:'long',day:'numeric'}).format(now)+'  ·  '+fmt(locale,{calendar:'islamic-umalqura',day:'numeric',month:'long',year:'numeric'}).format(now))
 const time=(n,k)=>{const e=a.find(x=>x.prayer===n&&x.kind===k);return e?clock(e.time*1000):'—'}
 put('#tvRise',t('Sunrise','الشروق')+'  '+time('Sunrise','sunrise'))
 get('#tvRows').innerHTML=names.filter(n=>n!=='Sunrise').map(n=>'<div data-row="'+n+'"><strong>'+name(n)+'</strong><span dir="ltr">'+time(n,'athan')+'</span><b dir="ltr">'+time(n,'iqamah')+'</b></div>').join('')
}
const wall=fmt('en-GB',{hour:'numeric',minute:'numeric',hourCycle:'h23'})
function tick(){
 window.show35?.()
 const ms=Date.now(),now=Math.floor(ms/1000), today=key(ms)
 const sig=today+live.map(x=>x.time).join(',')
 if(sig!==signature){signature=sig;populate(today,ms)}
 put('#tvClock',clock(ms))
 const next=events.find(e=>e.time>now),last=events.filter(e=>e.time<=now).at(-1)
 const elapsed=last?now-last.time:Infinity, iq=last?.kind==='iqamah'
 const opts=window.icl22.settings.tv||{},fr=window.icl22.friday(today)
 const minutes=x=>Number(x.slice(0,2))*60+Number(x.slice(3,5))
 const hm=wall.format(ms),delta=minutes(hm)-minutes(fr),jum=friday&&delta>=-30&&delta<60
 const time22=(Number(fr.slice(0,2))%12||12)+fr.slice(2)+(minutes(fr)>=720?' PM':' AM')
 tv.classList.toggle('nightTV',opts.mode==='Night'||opts.mode!=='Light'&&night)
 const photos=[0,1,2].map(i=>window.icl22.images[i]).filter(Boolean),pic=get('#tvPhoto22')
 pic.hidden=opts.slides!=='On'||!photos.length||jum||elapsed<30||iq&&elapsed<(opts.quiet&&opts.quiet!=='Local control'?Number(opts.quiet):quiet)*60+180
 if(!pic.hidden){const src=photos[Math.floor(now/Number(opts.speed||12))%photos.length];if(pic.src!==src)pic.src=src}
 const left=next?next.time-now:0
 const countdown=[Math.floor(left/3600),Math.floor(left/60)%60,left%60].map(x=>String(x).padStart(2,'0')).join(':')
 let cue=t('Please silence your phone','يرجى إغلاق صوت الهاتف')
 if(jum)cue=t('Friday khutbah · ','خطبة الجمعة · ')+time22
 else if(elapsed<30)cue=iq?t('Straighten the rows','استووا واعتدلوا'):t('Time for '+last.prayer+' athan','حان وقت أذان '+name(last.prayer))
 else if(iq&&elapsed<(opts.quiet&&opts.quiet!=='Local control'?Number(opts.quiet):quiet)*60)cue=t('Prayer in progress','الصلاة قائمة')
 else if(iq&&elapsed<(opts.quiet&&opts.quiet!=='Local control'?Number(opts.quiet):quiet)*60+180)cue=['سُبْحَانَ اللَّهِ','الْحَمْدُ لِلَّهِ','اللَّهُ أَكْبَرُ'][Math.floor(elapsed/12)%3]
 tv.classList.toggle('quiet',!jum&&iq&&elapsed>=30&&elapsed<(opts.quiet&&opts.quiet!=='Local control'?Number(opts.quiet):quiet)*60)
 const bulletin=window.screen21?.(ar)
 if(bulletin&&!jum&&elapsed>=30&&(!iq||elapsed>=(opts.quiet&&opts.quiet!=='Local control'?Number(opts.quiet):quiet)*60+180))cue=bulletin
 put('#tvCue',cue)
 put('#tvNext',jum?t('Jumu’ah','الجمعة'):next?(key(next.time*1000)!==today?t('Tomorrow · ','غدًا · '):'')+name(next.prayer)+' · '+(next.kind==='iqamah'?t('Iqamah in','الإقامة بعد'):t('Athan in','الأذان بعد')):t('Schedule unavailable','المواقيت غير متاحة'))
 put('#tvCount',jum?time22:next?countdown:'—')
 tv.querySelectorAll('[data-row]').forEach(r=>r.classList.toggle('tvUpcoming',!jum&&r.dataset.row===next?.prayer&&key(next.time*1000)===today))
}
async function wake(){
 if(!tv.open||d.hidden||lock&&!lock.released)return
 try{lock=await navigator.wakeLock.request('screen');if(!tv.open)lock.release()}catch{}
}
d.addEventListener('visibilitychange',wake)
function render(){
 tv.dir=ar?'rtl':'ltr';tv.lang=ar?'ar':'en'
 tv.innerHTML=`<div class="tvShell">
 <div class="tvTop"><div><div id="tvName">${t('Islamic Center of Lumberton','المركز الإسلامي في لومبرتون')}</div><div id="tvDate"></div><small data-sync35 style="font-size:.8rem"></small></div><b dir="ltr" id="tvClock"></b></div>
 <div class="tvPanel"><div><div id="tvNext"></div><div id="tvCount" dir="ltr"></div></div><div><img id="tvPhoto22" hidden alt=""><div id="tvCue"></div></div></div>
 <div class="tvLabels"><span>${t('Prayer','الصلاة')}</span><span>${t('Athan','الأذان')}</span><span>${t('Iqamah','الإقامة')}</span></div>
 <div id="tvRows"></div>
 <div class="tvBottom"><span id="tvRise"></span><label>${t('Dim after iqamah (min)','تعتيم بعد الإقامة (د)')} <select>${[0,5,10,15,20].map(n=>'<option>'+n+'</option>').join('')}</select></label>
 <button id="tvLang">${t('العربية','English')}</button><button id="tvMode"></button>
 <button id="tvFull">${t('Full screen','ملء الشاشة')}</button><button id="tvExit">${t('Exit','خروج')}</button></div></div>`
 const mode=()=>{tv.classList.toggle('nightTV',night);put('#tvMode',night?t('Light','نهاري'):t('Dark','ليلي'))}
 mode()
 get('#tvMode').onclick=()=>{night=!night;save('tvNight',Number(night));mode()}
 get('#tvLang').onclick=()=>{ar=!ar;render();get('#tvLang').focus()}
 get('select').value=quiet
 get('select').onchange=e=>{quiet=Number(e.target.value);save('icl.quiet',quiet);tick()}
 get('#tvFull').hidden=!d.fullscreenEnabled
 get('#tvFull').onclick=async()=>{try{if(d.fullscreenElement)await d.exitFullscreen();else{await root.requestFullscreen();owned=true}}catch{}}
 get('#tvExit').onclick=exit
 signature='';tick()
}
const requested=()=>new URL(location.href).searchParams.get('display')==='1'
function show(){
 if(tv.open)return
 ar=root.lang==='ar'
 night=read('tvNight')===null?!!d.querySelector('.root.night'):read('tvNight')==='1'
 render();tv.showModal();root.classList.add('tvActive');wake();timer=setInterval(tick,1000)
}
function hide(){
 clearInterval(timer);lock?.release();lock=null
 if(owned&&d.fullscreenElement)d.exitFullscreen().catch(()=>{})
 owned=false;tv.close();root.classList.remove('tvActive')
}
function exit(){
 if(history.state?.masjidScreen)return history.back()
 const u=new URL(location.href);u.searchParams.delete('display');history.replaceState(history.state,'',u);hide()
}
tv.oncancel=e=>{e.preventDefault();exit()}
window.iclDisplay=()=>{
 if(!requested()){const u=new URL(location.href);u.searchParams.set('display','1');history.pushState({...history.state,masjidScreen:true},'',u)}
 show()
}
addEventListener('popstate',e=>{
 if(requested()!==tv.open){e.stopImmediatePropagation();requested()?show():hide()}
},true)
if(requested()){show();d.addEventListener('DOMContentLoaded',()=>{if(tv.open){ar=root.lang==='ar';render()}})}
})()
