window.times24=function(current,publish,today){
 const wrap=document.createElement('section')
 wrap.className='times24'
 wrap.innerHTML=`<style>
 .times24{padding:clamp(12px,3vw,28px);border:1px solid #63998c;border-radius:18px;margin-block:14px;min-width:0}
 .times24 .pair24{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:16px}
 .times24 .fields24{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,140px),1fr));gap:10px}
 .times24 input{width:100%;min-width:0;box-sizing:border-box;min-height:42px}
 .times24 summary{cursor:pointer;padding:12px 0}
 .times24 .photo24{overflow:auto;max-height:72vh;position:sticky;top:8px;align-self:start;background:#102f29;border-radius:12px}
 .times24 img{display:block;max-width:none;width:100%;cursor:zoom-in}
 .times24 img.zoom{width:220%;cursor:zoom-out}
 .times24 [hidden]{display:none!important}
 .times24 pre{white-space:pre-wrap;line-height:1.7;max-height:45vh;overflow:auto;font-size:14px}
 @media(max-width:720px){.times24 .photo24{max-height:27vh;z-index:2}}
 </style><h2>Prayer timetable</h2><p>Lumberton · Eastern time. Leave a field blank to use the base time. Review the full day before publishing. Already queued alerts may need to be changed in OneSignal.</p>
 <details><summary>Use a printed sheet</summary><p>Choose a photo, tap it to zoom and enter the times by hand. The image stays on this device.</p><input type=file accept="image/jpeg,image/png,image/webp" aria-label="Timetable photo"></details>
 <details><summary>Import a month from CSV</summary><label>Template month<input type=month></label><button type=button>Download CSV</button><p>Keep the header. Use YYYY-MM-DD and 24-hour HH:MM. Blank cells in CSV keep current times. Remove unused dates. Review every row.</p><label>Review CSV<input type=file accept=".csv"></label></details>
 <div class=pair24><div class=photo24 hidden><img alt="Printed prayer timetable"></div><form><label>Date<input required type=date></label><div class=fields24></div><button>Review day</button></form></div>
 <p role=status></p><pre></pre><button type=button hidden>Confirm and publish</button>`
 const q=s=>wrap.querySelector(s),form=q('form'),date=q('[type=date]'),month=q('[type=month]'),photo=q('img'),msg=q('[role=status]'),preview=q('pre'),commit=wrap.lastElementChild
 const keys=['FajrAthan','Fajr','Sunrise','DhuhrAthan','Dhuhr','AsrAthan','Asr','MaghribAthan','Maghrib','IshaAthan','Isha','Friday']
 const labels=keys.map(k=>k==='Friday'?'Friday khutbah':k==='Sunrise'?k:k.endsWith('Athan')?k.slice(0,-5)+' athan':k+' iqamah')
 const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'America/New_York',hourCycle:'h23',hour:'2-digit',minute:'2-digit'})
 const base=(d,i)=>i===11?(new Date(d+'T12:00Z').getUTCDay()===5?'13:00':''):clock.format(ICL_DAYS[d][i]*1000)
 const inputs=keys.map((k,i)=>{const l=document.createElement('label'),el=document.createElement('input'),hint=document.createElement('small');el.type='time';l.append(labels[i],el,hint);q('.fields24').append(l);return {el,hint}})
 let queue=[]
 function clear(){queue=[];commit.hidden=true;msg.textContent=preview.textContent=''}
 function load(){
  clear();const d=date.value,s=current(d)||{},ok=!!ICL_DAYS[d]
  inputs.forEach(({el,hint},i)=>{el.value=s[keys[i]]||'';el.disabled=!ok||(i===11&&!base(d,i));hint.textContent=el.disabled?'':'Base '+base(d,i)})
  if(!ok)msg.textContent='No published timetable for this date.'
 }
 date.value=today;month.value=today.slice(0,7);date.onchange=load;wrap.oninput=clear;load()
 q('details input').onchange=e=>{const f=e.target.files[0];if(!f)return;const reader=new FileReader();reader.onload=()=>{photo.src=reader.result;photo.parentElement.hidden=false};reader.readAsDataURL(f)}
 photo.onclick=()=>photo.classList.toggle('zoom')
 function review(rows){
  clear()
  if(!rows.length||rows.length>31||new Set(rows.map(x=>x.date)).size!==rows.length)throw Error('Choose 1–31 unique dates.')
  preview.textContent=rows.map(v=>{
   const d=v.date;if(!Object.hasOwn(ICL_DAYS,d))throw Error('No timetable for '+d)
   const old=current(d)||{},times=keys.map((k,i)=>v[k]||base(d,i))
   times.forEach((t,i)=>{
    if(i===11&&!t)return
    if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(t)||(i>0&&i<11&&t<=times[i-1])||(i===11&&(!base(d,i)||t<'11:00'||t>'16:00'||(v.Friday2&&t>=v.Friday2))))throw Error(d+' · Check '+labels[i]+' and prayer order.')
   })
   if(v.Taraweeh&&v.Taraweeh<times[10])throw Error(d+' · Check Taraweeh.')
   return d+'\n'+times.map((t,i)=>{const before=old[keys[i]]||base(d,i);return t?labels[i]+'  '+(before!==t?before+' → ':'')+t:''}).filter(Boolean).join('\n')
  }).join('\n\n')
  queue=rows;msg.textContent='Review '+rows.length+' day(s) · Eastern time';commit.hidden=false;preview.scrollIntoView({block:'nearest'})
 }
 form.onsubmit=e=>{e.preventDefault();const d=date.value;try{review([{...current(d),date:d,...Object.fromEntries(inputs.map(({el},i)=>[keys[i],el.disabled?'':el.value]))}])}catch(e){msg.textContent=e.message}}
 const header=['date',...keys].join(',')
 q('details button').onclick=()=>{
  const list=Object.keys(ICL_DAYS).filter(d=>month.value&&d.startsWith(month.value+'-')).sort()
  if(!list.length){msg.textContent='No dates available.';return}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([[header,...list.map(d=>[d,...keys.map((k,i)=>current(d)?.[k]||base(d,i))].join(','))].join('\n')],{type:'text/csv'}));a.download='Lumberton-'+month.value+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
 }
 q('input[accept=".csv"]').onchange=async e=>{
  clear();try{
   const file=e.target.files[0];if(!file||file.size>64000)throw Error('Choose a CSV under 64 KB.')
   const lines=(await file.text()).trim().replaceAll('"','').split(/\r?\n/)
   if(lines.shift()!==header)throw Error('Use the template above.')
   review(lines.map(line=>{const [d,...a]=line.split(',').map(x=>x.trim());if(a.length!==keys.length||!Object.hasOwn(ICL_DAYS,d))throw Error('Check CSV date and columns.');const v={...current(d),date:d};a.forEach((t,i)=>{if(t)v[keys[i]]=t});return v}))
  }catch(err){msg.textContent=err.message}finally{e.target.value=''}
 }
 commit.onclick=async()=>{
  if(!queue.length||!confirm('Publish '+queue.length+' reviewed day(s) to the public timetable?'))return
  commit.disabled=true;const rows=queue.slice()
  try{await publish(rows);clear();msg.textContent='Published.'}catch(e){clear();msg.textContent=e.message+' Refresh and verify saved dates before retrying.'}finally{commit.disabled=false}
 }
 return wrap
}
