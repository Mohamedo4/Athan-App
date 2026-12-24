(()=>{
const data=window.ICL_DAYS,keys=Object.keys(data).sort(),months=[...new Set(keys.map(x=>x.slice(0,7)))];
const zone='America/New_York',format=new Intl.DateTimeFormat('sv-SE',{timeZone:zone}),time=new Intl.DateTimeFormat('en-GB',{timeZone:zone,hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
const names=['Fajr','Sunrise','Dhuhr','Asr','Maghrib','Isha'],arabic=['الفجر','الشروق','الظهر','العصر','المغرب','العشاء'];
const slots=names.flatMap(prayer=>(prayer==='Sunrise'?['sunrise']:['athan','iqamah']).map(kind=>({prayer,kind})));
const events=keys.flatMap(key=>data[key].map((v,i)=>({...slots[i],time:v})));
const today=()=>keys.indexOf(format.format(Date.now()));
const label=(key,ar)=>new Date(key+'-01T12:00Z').toLocaleDateString(ar?'ar-EG':'en-US',{timeZone:zone,month:'long',year:'numeric'});
const clock=t=>time.format(t*1000);
function output(key,download){
 const twelve=window.iclTime12
 const fmt=new Intl.DateTimeFormat('en-US',{timeZone:zone,hour:'numeric',minute:'2-digit',hour12:true})
 const clock=t=>twelve?fmt.format(t*1000).replace(' ',''):time.format(t*1000)
 const cv=document.createElement('canvas');cv.width=1700;cv.height=2200;
 const ctx=cv.getContext('2d');
 function rect(y,h,color){ctx.fillStyle=color;ctx.fillRect(0,y,1700,h)}
 function write(text,x,y,size,color='#133e36',bold=false){
 ctx.fillStyle=color;ctx.textAlign='center';ctx.font=(bold?'bold ':'')+size+'px Arial, sans-serif';ctx.fillText(text,x,y)}
 rect(0,2200,'white');rect(0,180,'#104a40');
 write('Islamic Center of Lumberton   •   المركز الإسلامي في لومبرتون',850,70,46,'white',true);
 write(label(key,false)+'   /   '+label(key,true),850,139,40,'#f4da98');
 write('Athan / الأذان',400,239,34,'#104a40',true);write('Iqamah / الإقامة',870,239,34,'#995519',true);write(twelve?'Lumberton ET · 12h':'Lumberton ET · 24h',1340,239,32);
 rect(270,78,'#def1e9');write('Date / اليوم',120,320,29);
 names.forEach((n,i)=>write(n+' / '+arabic[i],360+240*i,320,26,'#104a40',true));
 keys.filter(x=>x.startsWith(key)).forEach((k,i)=>{
 let d=new Date(k+'T12:00Z'),y=348+56*i;
 rect(y,56,d.getUTCDay()===5?'#fcf0d6':i%2?'#f0f6f4':'white');
 write(k.slice(-2)+' '+d.toLocaleDateString('en-US',{weekday:'short',timeZone:zone}),120,y+38,29);
 [0,2,3,5,7,9].forEach((j,c)=>{
 let x=360+240*c;write(clock(data[k][j]),x-(j===2?0:55),y+38,twelve?21:30,'#104a40',true);
 if(j!==2)write(clock(data[k][j+1]),x+55,y+38,twelve?21:30,'#995519');
 });
 });
 write('Athan+  •  Iqamah follows center guidelines. Check for local changes.',850,2150,27);
 const uri=cv.toDataURL('image/jpeg',.95),img=document.querySelector('.printCopy');
 if(!download){img.onload=()=>{img.onload=null;window.print()};img.src=uri;return}
 const jpg=Uint8Array.from(atob(uri.split(',')[1]),x=>x.charCodeAt(0));
 let parts=[],offsets=[0],size=0;
 function add(v){parts.push(v);size+=v.length}
 function obj(n,v){offsets.push(size);add(n+' 0 obj\n'+v+'\nendobj\n')}
 add('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
 obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /XObject << /I 4 0 R >> >> /Contents 5 0 R >>');
 offsets.push(size);add('4 0 obj\n<< /Type /XObject /Subtype /Image /Width 1700 /Height 2200 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpg.length+' >>\nstream\n');add(jpg);add('\nendstream\nendobj\n');
 const stream='q 578 0 0 748 17 22 cm /I Do Q\n';obj(5,'<< /Length '+stream.length+' >>\nstream\n'+stream+'endstream');
 let xref=size;add('xref\n0 6\n0000000000 65535 f \n');offsets.slice(1).forEach(n=>add(String(n).padStart(10,'0')+' 00000 n \n'));add('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(parts,{type:'application/pdf'}));a.download='Lumberton-'+key+'.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
}
window.ICL={keys,months,events,today,label,clock,output};
})();
