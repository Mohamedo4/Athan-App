export const slots={Fajr:0,Dhuhr:3,Asr:5,Maghrib:7,Isha:9}
export function plan(days,settings,now){
 const zone='America/New_York',fmt=new Intl.DateTimeFormat('sv-SE',{timeZone:zone})
 const minute=s=>+s.slice(0,2)*60+Number(s.slice(3))
 const clock=new Intl.DateTimeFormat('en-GB',{timeZone:zone,hourCycle:'h23',hour:'2-digit',minute:'2-digit'})
 const out=[]
 for(let n=0;n<7;n++){
  const date=fmt.format(Date.parse(fmt.format(now)+'T12:00Z')+86400000*n),row=days[date]
  if(row?.length!==11)throw Error('Missing date '+date)
  let last=0
  for(const [name,index] of Object.entries(slots)){
   const base=row[index]*1000,value=settings['prayer-'+date]?.[name+'Athan']
   if(value&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(value))throw Error('Invalid time')
   const at=base+(value?60000*(minute(value)-minute(clock.format(base))):0)
   if(!Number.isFinite(at)||fmt.format(at)!==date||at<=last)throw Error('Check '+date)
   last=at
   if(at>now+3000)out.push({at,name,id:100+n*12+index})
  }
 }
 return out
}
