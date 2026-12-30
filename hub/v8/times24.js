async function sheet28(file){
 if(!file||file.size>2097152)throw Error('Choose a file under 2 MB.')
 if(/\.csv$/i.test(file.name))return (await file.text()).trim().split(/\r?\n/).map(l=>l.split(/[,;\t]/).map(x=>x.trim().replace(/^"|"$/g,'')))
 if(/\.xls$/i.test(file.name)){
  if(!window.XLSX)throw Error('Legacy reader unavailable. Save the file in Excel as .xlsx or CSV.')
  const b=XLSX.read(await file.arrayBuffer(),{type:'array',sheetRows:34})
  if(b.Workbook?.WBProps?.date1904)throw Error('Use a workbook with 1900 dates.')
  if(b.SheetNames.length!==1)throw Error('Use one worksheet.')
  const sh=b.Sheets[b.SheetNames[0]]
  if(sh['!fullref']||Object.values(sh).some(x=>x?.f))throw Error('Use up to 31 dates and paste values only.')
  return XLSX.utils.sheet_to_json(sh,{header:1,defval:'',raw:true,blankrows:false})
 }
 if(!/\.xlsx$/i.test(file.name))throw Error('Choose CSV, XLS or XLSX.')
 const a=new Uint8Array(await file.arrayBuffer()),d=new DataView(a.buffer),u=i=>d.getUint16(i,true),v=i=>d.getUint32(i,true),decode=x=>new TextDecoder().decode(x)
 let end=a.length-22
 while(end>=0&&v(end)!==0x06054b50)end--
 if(end<0)throw Error('Invalid workbook.')
 let pos=v(end+16),total=0
 const xml={}
 for(let j=0;j<u(end+10);j++){
  if(v(pos)!==0x02014b50)throw Error('Invalid spreadsheet.')
  const name=decode(a.slice(pos+46,pos+46+u(pos+28))),p=v(pos+42),start=p+30+u(p+26)+u(p+28),buf=a.slice(start,start+v(pos+20)),method=u(pos+10)
  pos+=46+u(pos+28)+u(pos+30)+u(pos+32)
  if(!/^xl\/(workbook|sharedStrings|worksheets\/sheet\d+)\.xml$/.test(name))continue
  let stream=new Blob([buf]).stream()
  if(method===8)stream=stream.pipeThrough(new DecompressionStream('deflate-raw'))
  else if(method!==0)throw Error('Unsupported compression.')
  const reader=stream.getReader(),chunks=[]
  for(;;){const x=await reader.read();if(x.done)break;total+=x.value.length;if(total>4000000){await reader.cancel();throw Error('Use a smaller workbook.')}chunks.push(x.value)}
  const text=await new Blob(chunks).text()
  if(/<!DOCTYPE/i.test(text))throw Error('Unsupported workbook.')
  xml[name]=new DOMParser().parseFromString(text,'application/xml')
  if(xml[name].querySelector('parsererror'))throw Error('Invalid worksheet XML.')
 }
 const sheets=Object.keys(xml).filter(x=>x.startsWith('xl/worksheets/'))
 if(sheets.length!==1)throw Error('Upload one worksheet at a time.')
 const epoch=xml['xl/workbook.xml']?.querySelector('workbookPr')?.getAttribute('date1904')
 if(['1','true'].includes(epoch))throw Error('Use a workbook with 1900 dates.')
 const strings=Array.from(xml['xl/sharedStrings.xml']?.querySelectorAll('si')||[],x=>x.textContent)
 return Array.from(xml[sheets[0]].querySelectorAll('sheetData row'),r=>{
  const row=[]
  for(const c of r.querySelectorAll('c')){
   if(c.querySelector('f'))throw Error('Paste values only. Formula at '+c.getAttribute('r'))
   const val=c.querySelector('v')?.textContent??c.querySelector('is')?.textContent??'',type=c.getAttribute('t')
   if(!val)continue
   const ref=c.getAttribute('r')
   if(!/^[A-M]\d+$/.test(ref))throw Error('Unexpected column '+ref)
   row[ref.charCodeAt(0)-65]=type==='s'?strings[+val]:!type||type==='n'?Number(val):val
  }
  return row
 }).filter(x=>x.length)
}
function time28(t){
 if(typeof t==='number'){
  const m=Math.round(t*1440)
  if(t<0||m>=1440||Math.abs(t*1440-m)>.001)throw Error('Use whole minutes.')
  return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')
 }
 const x=String(t).trim().match(/^(\d{1,2}):([0-5]\d)(?::00)?\s*(AM|PM)?$/i)
 if(!x||+x[1]>23||x[3]&&(+x[1]<1||+x[1]>12))throw Error('Invalid time '+t)
 return String(x[3]?+x[1]%12+(/pm/i.test(x[3])?12:0):+x[1]).padStart(2,'0')+':'+x[2]
}
function rows28(rows,keys,current){
 const norm=x=>String(x).toLowerCase().replace(/[^a-z]/g,'').replace('adhan','athan')
 const lookup=new Map(['date',...keys].map(x=>[norm(x),x]))
 keys.filter(x=>!x.endsWith('Athan')&&!['Sunrise','Friday'].includes(x)).forEach(x=>lookup.set(norm(x)+'iqamah',x))
 const head=Array.from(rows.shift()||[],x=>lookup.get(norm(x)))
 if(head[0]!=='date'||head.length<2||head.includes(undefined)||new Set(head).size!==head.length)throw Error('Start with Date and use the template headers. Fajr means Fajr iqamah. Use FajrAthan for athan.')
 return rows.map((r,j)=>{
  let d=r[0]
  if(typeof d==='number'&&Number.isInteger(d))d=new Date((d-25569)*86400000).toISOString().slice(0,10)
  const us=String(d).match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/)
  if(us)d=us[3]+'-'+us[1].padStart(2,'0')+'-'+us[2].padStart(2,'0')
  if(!Object.hasOwn(ICL_DAYS,d)||r.length>head.length)throw Error('Row '+(j+2)+' · Check the date (YYYY-MM-DD), timetable coverage and number of columns.')
  const obj={...current(d),date:d}
  head.forEach((k,i)=>{if(i&&r[i]!=null&&r[i]!==''){try{obj[k]=time28(r[i])}catch(e){throw Error(d+' · '+k+' · '+e.message)}}})
  return obj
 })
}

window.times24=function(current,publish,today,fetch30,restore30,refresh30){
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
 <details><summary>Import a spreadsheet</summary><label>Template month<input type=month></label><button type=button>Download CSV</button><p>Use one worksheet with dates in the first column. Use template headers. Fajr, Dhuhr, Asr, Maghrib and Isha are iqamah columns. Columns ending in Athan are prayer start times. Use YYYY-MM-DD and 24-hour HH:MM. Blank cells in CSV keep current times. Remove unused dates. Review every row.</p><label>Choose CSV or Excel<input type=file accept=".csv,.xlsx,.xls"></label></details>
 <div class=pair24><div class=photo24 hidden><img alt="Printed prayer timetable"></div><form><label>Date<input required type=date></label><div class=fields24></div><button>Review day</button></form></div>
 <p role=status></p><pre></pre><button type=button hidden>Confirm and publish</button>`
 const q=s=>wrap.querySelector(s),form=q('form'),date=q('[type=date]'),month=q('[type=month]'),photo=q('img'),msg=q('[role=status]'),preview=q('pre'),commit=wrap.lastElementChild
 const keys=['FajrAthan','Fajr','Sunrise','DhuhrAthan','Dhuhr','AsrAthan','Asr','MaghribAthan','Maghrib','IshaAthan','Isha','Friday']
 const labels=keys.map(k=>k==='Friday'?'Friday khutbah':k==='Sunrise'?k:k.endsWith('Athan')?k.slice(0,-5)+' athan':k+' iqamah')
 const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'America/New_York',hourCycle:'h23',hour:'2-digit',minute:'2-digit'})
 const base=(d,i)=>i===11?(new Date(d+'T12:00Z').getUTCDay()===5?'13:00':''):clock.format(ICL_DAYS[d][i]*1000)
 const inputs=keys.map((k,i)=>{const l=document.createElement('label'),el=document.createElement('input'),hint=document.createElement('small');el.type='time';l.append(labels[i],el,hint);q('.fields24').append(l);return {el,hint}})
 let queue=[],warnings36=0
 const minutes36=x=>Number(x.slice(0,2))*60+Number(x.slice(3))
 function clear(){queue=[];commit.hidden=true;msg.textContent=preview.textContent=''}
 function load(){
  clear();const d=date.value,s=current(d)||{},ok=!!ICL_DAYS[d]
  inputs.forEach(({el,hint},i)=>{el.value=s[keys[i]]||'';el.disabled=!ok||(i===11&&!base(d,i));hint.textContent=el.disabled?'':'Base '+base(d,i)})
  if(!ok)msg.textContent='No published timetable for this date.'
 }
 date.value=today;month.value=today.slice(0,7);let lastDay33=today
 date.onchange=()=>{
  const note=wrap.querySelector('.change33')
  if(note&&!confirm('Discard pending changes and open another day?')){date.value=lastDay33;return}
  note?.remove();lastDay33=date.value;load()
 };wrap.oninput=clear;load()
 q('details input').onchange=e=>{const f=e.target.files[0];if(!f)return;const reader=new FileReader();reader.onload=()=>{photo.src=reader.result;photo.parentElement.hidden=false};reader.readAsDataURL(f)}
 photo.onclick=()=>photo.classList.toggle('zoom')
 function review(rows){
  warnings36=0;preview.classList.remove("warn36")
  clear()
  if(!rows.length||rows.length>31||new Set(rows.map(x=>x.date)).size!==rows.length)throw Error('Use 1–31 rows with a different date on each row.')
  preview.textContent=rows.map(v=>{
   const d=v.date;if(!Object.hasOwn(ICL_DAYS,d))throw Error('No timetable for '+d)
   const old=current(d)||{},times=keys.map((k,i)=>v[k]||base(d,i))
   times.forEach((t,i)=>{
    if(i===11&&!t)return
    if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(t)||(i>0&&i<11&&t<=times[i-1])||(i===11&&(!base(d,i)||t<'11:00'||t>'16:00'||(v.Friday2&&t>=v.Friday2))))throw Error(d+' · Check '+labels[i]+' and prayer order.')
   })
   if(v.Taraweeh&&v.Taraweeh<times[10])throw Error(d+' · Check Taraweeh.')
   const diff=times.map((t,i)=>{const before=old[keys[i]]||base(d,i);const delta=before&&t?minutes36(t)-minutes36(before):0
    if(Math.abs(delta)>=10)warnings36++
    return t&&before!==t?(Math.abs(delta)>=10?'⚠ ':'')+labels[i]+'  '+before+' → '+t+(delta?' ('+(delta>0?'+':'')+delta+' min)':''):(old[keys[i]]&&!v[keys[i]]?labels[i]+' · restore base '+t:'')}).filter(Boolean).join('\n')
   return diff?d+'\n'+diff:''
  }).filter(Boolean).join('\n\n')
  if(!preview.textContent)throw Error('No time changes to publish.')
  rows=rows.filter(v=>preview.textContent.includes(v.date))
  queue=rows;msg.textContent='Review '+rows.length+' day(s) · Eastern time';if(warnings36){preview.classList.add('warn36');msg.textContent+=' · '+warnings36+' changes of 10 minutes or more. Verify with the printed timetable.'}
  commit.hidden=false;requestAnimationFrame(()=>msg.scrollIntoView({block:'start'}))
 }
 form.onsubmit=e=>{e.preventDefault();const d=date.value;try{review([{...current(d),date:d,...Object.fromEntries(inputs.map(({el},i)=>[keys[i],el.disabled?'':el.value]))}])}catch(e){msg.textContent=e.message}}
 const header=['date',...keys.map((k,i)=>[1,4,6,8,10].includes(i)?k+'Iqamah':k)].join(',')
 q('details button').onclick=()=>{
  const list=Object.keys(ICL_DAYS).filter(d=>month.value&&d.startsWith(month.value+'-')).sort()
  if(!list.length){msg.textContent='No dates available.';return}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([[header,...list.map(d=>[d,...keys.map((k,i)=>current(d)?.[k]||base(d,i))].join(','))].join('\n')],{type:'text/csv'}));a.download='Lumberton-'+month.value+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
 }
 let upload=0
 const tools=document.createElement('div')
 tools.innerHTML=`<div class="tabs28" role="group" aria-label="Editing mode"><button type=button>One day</button><button type=button>Date range</button><button type=button>Spreadsheet</button></div>
 <div class="range28"><div class=fields24><label>From<input type=date></label><label>Through<input type=date></label><label>Include<select><option>Every day</option><option>Weekdays</option><option>Weekends</option><option>Fridays</option></select></label></div>
 <p>Choose up to 31 dates. Set one or more times, or shift them by minutes. Untouched fields keep their current values.</p><div class=changes28></div><button type=button>Add another time</button> <button type=button>Review range</button></div>`
 const tabs=tools.firstElementChild,range=tools.lastElementChild,[from,to]=range.querySelectorAll('input'),days=range.querySelector('select'),changes=range.querySelector('.changes28'),[add,apply]=range.querySelectorAll('button'),[paper,csv]=wrap.querySelectorAll('details')
 paper.before(tools)
 function mode(i){
  if(typeof upload!=="undefined")upload++;
  if(wrap.querySelector('.change33')&&!commit.hidden&&!confirm('Clear this review and switch editing mode?'))return
  if(!commit.hidden)wrap.querySelector('.change33')?.remove()
  clear();Array.from(tabs.children).forEach((b,n)=>b.setAttribute('aria-pressed',i===n))
  paper.hidden=form.parentElement.hidden=i!==0;range.hidden=i!==1;csv.hidden=i!==2;csv.open=i===2
 }
 Array.from(tabs.children).forEach((b,i)=>b.onclick=()=>mode(i))
 mode(0);from.value=to.value=today
 function rule(){
  clear()
  const row=document.createElement('div');row.className='rule28'
  row.innerHTML='<select aria-label="Prayer time"></select><select aria-label="Change type"><option>Set time</option><option>Shift minutes</option><option>Use base</option></select><input type=time aria-label="Value"><button type=button aria-label="Remove change">×</button>'
  const [field,op,x,b]=row.children
  labels.forEach((label,i)=>field.add(new Option(label,i)))
  field.value=changes.children.length?'1':'8'
  op.onchange=()=>{x.type=op.selectedIndex===1?'number':'time';x.value='';x.disabled=op.selectedIndex===2;x.placeholder='± min'}
  b.onclick=()=>{row.remove();clear()}
  changes.append(row)
 }
 add.onclick=rule;rule()
 apply.onclick=()=>{
  clear()
  try{
   if(!from.value||!to.value||to.value<from.value||to.valueAsNumber-from.valueAsNumber>=31*86400000)throw Error('Choose a range of 1–31 days.')
   const rules=Array.from(changes.children,r=>Array.from(r.children))
   if(!rules.length||new Set(rules.map(([x])=>x.value)).size!==rules.length)throw Error('Choose each prayer field only once.')
   const rows=[]
   for(let n=from.valueAsNumber;n<=to.valueAsNumber;n+=86400000){
    const dt=new Date(n),day=dt.getUTCDay(),d=dt.toISOString().slice(0,10)
    if(![true,day>0&&day<6,day===0||day===6,day===5][days.selectedIndex])continue
    if(!ICL_DAYS[d])throw Error('No timetable for '+d)
    const obj={...current(d),date:d}
    for(const [field,op,x] of rules){
     const i=+field.value,k=keys[i]
     if(i===11&&day!==5)continue
     if(op.selectedIndex===2)obj[k]=''
     else if(!x.value)throw Error('Enter a value for '+labels[i])
     else if(op.selectedIndex===1){
      const [h,m]=(obj[k]||base(d,i)).split(':').map(Number)
      if(!Number.isInteger(+x.value)||Math.abs(+x.value)>180)throw Error('Shift by up to 180 whole minutes.')
      obj[k]=time28((h*60+m+Number(x.value))/1440)
     }else obj[k]=time28(x.value)
    }
    rows.push(obj)
   }
   review(rows)
  }catch(e){msg.textContent=e.message}
 }

 wrap.oninput=()=>{upload++;clear()}
 q('input[accept^=".csv"]').onchange=async e=>{
  clear();const ticket=++upload
  try{
   const data=await sheet28(e.target.files[0])
   if(ticket===upload)review(rows28(data,keys,current))
  }catch(err){if(ticket===upload)msg.textContent=err.message}finally{e.target.value=''}
 }
 const key30='icl.undo30.'+location.pathname
 const same30=(a,b)=>JSON.stringify(Object.entries(a||{}).sort())===JSON.stringify(Object.entries(b||{}).sort())
 const undo=document.createElement('button')
 undo.type='button';undo.textContent='Review or undo last prayer edit'
 let saved30=[]
 try{saved30=JSON.parse(localStorage.getItem(key30)||'[]')}catch{}
 undo.hidden=!saved30?.length
 tools.prepend(undo)
 async function publish30(rows){
  {
   const latest=await fetch30()
   const snapshot=rows.map(after=>{
    const before=latest(after.date)
    if(!same30(before,current(after.date)))throw Error('Schedule changed. Reload first.')
    return {before:before||{},after}
   })
   localStorage.setItem(key30,JSON.stringify(snapshot))
   saved30=snapshot;undo.hidden=false
  }
  undo.disabled=true
  try{await publish(rows)}finally{undo.disabled=false}
 }
 undo.onclick=async()=>{
  clear();undo.disabled=commit.disabled=true
  try{
   const check=await fetch30(),pending=[],conflicts=[]
   for(const r of saved30){
    const d=r.after.date
    if(!/^\d{4}-\d\d-\d\d$/.test(d)||!Object.hasOwn(ICL_DAYS,d)||Object.keys(r.before).length&&r.before.date!==d)throw Error('Invalid backup.')
    const value=check(d)
    if(same30(value,r.before))continue
    if(!same30(value,r.after))conflicts.push(d)
    else pending.push(r)
   }
   if(conflicts.length)throw Error('Later changes detected. No restore performed. Check '+conflicts.join(', '))
   if(!pending.length)throw Error('No changes to restore.')
   const report=pending.map(({before,after})=>after.date+' · '+keys.map((k,i)=>(before[k]||base(after.date,i))!==(after[k]||base(after.date,i))?labels[i]+' '+(after[k]||base(after.date,i))+' → '+(before[k]||base(after.date,i)):'').filter(Boolean).join(', ')).join('\n')
   preview.textContent=report
   if(!confirm('Restore '+pending.length+' date(s) from this browser?\n'+report))return
   const latest=await fetch30()
   if(pending.some(r=>!same30(latest(r.after.date),r.after)))throw Error('Schedule changed. Reload and review again.')
   for(const r of pending)await restore30(r.after.date,r.before)
   const verify=await fetch30()
   if(pending.some(r=>!same30(verify(r.after.date),r.before)))throw Error('Restore incomplete.')
   localStorage.removeItem(key30);saved30=[];undo.hidden=true
   await refresh30()
  }catch(e){msg.textContent=e.message+' Reload and review before retrying.'}
  finally{undo.disabled=commit.disabled=false}
 }

 commit.onclick=async()=>{
  if(!queue.length||!confirm((warnings36?'Check the flagged times against the printed sheet. ':'')+'Publish '+queue.length+' reviewed day(s) to the public timetable?'))return
  commit.disabled=true;const rows=queue.slice()
  try{await publish30(rows);clear();msg.textContent='Published.'}catch(e){clear();msg.textContent=e.message+' Refresh and verify saved dates before retrying.'}finally{commit.disabled=false}
 }
 return wrap
}
