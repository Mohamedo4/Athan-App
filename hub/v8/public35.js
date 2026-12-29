(()=>{
const zone='America/New_York'
const day=ms=>new Date(ms).toLocaleDateString('sv-SE',{timeZone:zone})
window.sync35={stamp:0,connected:false,ok:false}
function status(ar){
 const s=window.sync35,t=(a,b)=>ar?b:a
 const label=!navigator.onLine?t('Offline','دون اتصال'):!s.ok?t('Updates unverified','لم يتم التحقق من التحديثات'):s.connected?t('Connected','متصل'):t('Periodic updates','تحديث دوري')
 const age=Math.max(0,Math.floor((Date.now()-s.stamp)/60000))
 return label+' · '+(s.stamp?t('Schedule synced '+age+' min ago','تم تحديث الجدول قبل '+age+' دقيقة'):t('Using built-in schedule','الجدول المدمج'))
}
window.show35=()=>{
 for(const node of document.querySelectorAll('[data-sync35]')){
  const text=status(document.documentElement.lang==='ar'||document.documentElement.dir==='rtl')
  if(node.textContent!==text)node.textContent=text
 }
}
setInterval(window.show35,30000)
addEventListener('offline',()=>{window.sync35.ok=false;window.show35()})
window.answer35=(term,ar=false,now=Date.now())=>{
 const q=term.toLowerCase().replace(/[?؟!.]+$/,'').replace(/['’]/g,'').replace(/\s+/g,' ').trim()
 const t=(a,b)=>ar?b:a
 if(/^(where is (the )?(mosque|masjid|center)|address|اين المسجد|عنوان المسجد)$/.test(q))return '104 S Chestnut St, Lumberton, NC 28358'
 if(/^(phone number|how (can|do) i contact (you|the mosque)|رقم المسجد)$/.test(q))return (window.icl22?.settings?.site?.phone||'(910) 802-3212')+' · '+(window.icl22?.settings?.site?.email||'islamiclumberton@gmail.com')
 if(/^(when is (the )?weekend school|متى مدرسة نهاية الاسبوع)$/.test(q))return t('Regular hours · Saturday and Sunday, 10 AM to Dhuhr. Check announcements for changes.','السبت والأحد من العاشرة صباحاً حتى الظهر. راجع الإعلانات للتغييرات.')
 if(/^(when is (the )?(friday khutbah|jummah|jumuah)|متى خطبة الجمعة)$/.test(q)&&window.icl22)return t('Next Friday khutbah · ','خطبة الجمعة القادمة · ')+window.icl22.nextFriday()+' ET · '+status(ar)
 const m=q.match(/^(?:(?:when (?:is|does)|what time (?:is|does)|whens|متى|ما وقت|وقت) )?(?:(iqamah?|athan|adhan|اقامة|اذان|صلاة) (?:for )?)?(?:ال)?(fajr|sunrise|dhuhr|zuhr|asr|maghr[ie]b|isha|فجر|شروق|ظهر|عصر|مغرب|عشاء)(?: (iqamah?|athan|adhan|start|prayer|time))?(?: (today|tomorrow|اليوم|غدا))?$/)
 if(!m||m[1]&&m[3]&&!['start','time','prayer'].includes(m[3]))return null
 const i=['fajr فجر','sunrise شروق','dhuhr zuhr ظهر','asr عصر','maghrib maghreb مغرب','isha عشاء'].findIndex(x=>x.split(' ').includes(m[2]))
 const iq=/iqama|اقامة/.test(m[1]||m[3]||'')
 if(i===1&&iq)return t('Sunrise has no iqamah.','لا إقامة للشروق.')
 const key=day(Date.parse(day(now)+'T12:00Z')+(['tomorrow','غدا'].includes(m[4])?86400000:0))
 const ms=window.ICL_DAYS?.[key]?.[[0,2,3,5,7,9][i]+Number(iq)]*1000
 if(!Number.isFinite(ms)||day(ms)!==key)return t('No verified time for ','لا يوجد وقت مؤكد ليوم ')+key
 const name=t(['Fajr','Sunrise','Dhuhr','Asr','Maghrib','Isha'],['الفجر','الشروق','الظهر','العصر','المغرب','العشاء'])[i]
 const time=new Date(ms).toLocaleTimeString(ar?'ar':'en-US',{timeZone:zone,hour:'numeric',minute:'2-digit'})
 return name+(i===1?'':iq?t(' iqamah',' · الإقامة'):t(' athan',' · الأذان'))+' · '+time+' · '+key+' · Lumberton ET · '+status(ar)
}
addEventListener('load',()=>{
 const pages={prayers:'Prayer times',school:'Weekend school',visit:'Contact',events:'Events',quran:'Quran',services:'Services'}
 const dest=new URLSearchParams(location.search).get('go')
 if(Object.hasOwn(pages,dest)){
  let count=0
  function route(){
   if(window.goto19)window.goto19(pages[dest])
   else if(++count<50)setTimeout(route,100)
  }
  route()
 }
})
})()
