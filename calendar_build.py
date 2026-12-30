"""Build Lumberton local times from Athan+ and the center's published offsets."""
import calendar, re, json, concurrent.futures
from datetime import datetime, timedelta, date
from pathlib import Path
from zoneinfo import ZoneInfo
from urllib.request import urlopen
ZONE=ZoneInfo("America/New_York")
URL="https://timing.athanplus.com/masjid/widgets/monthly?theme=1&masjid_id=x8K958Kp"
NAMES=['Fajr','Sunrise','Dhuhr','Asr','Maghrib','Isha']
def parse_month(html):
    key=re.search(r'action=next&date=(\d{4}-\d\d)-01',html.replace('&amp;','&'))[1]
    y,m=map(int,key.split('-'))
    rows=[' '.join(re.sub('<.*?>',' ',v,flags=re.S).split()) for v in re.findall('<tr.*?</tr>',html.split('id="iqamah-table"')[0],re.S)]
    hijri=rows[1].split(' ',1)[1].split('&')[0].strip()
    result={}
    for num,row in enumerate(rows[4:],1):
        cells=row.split()
        day=date(y,m,num)
        if int(cells[0])!=num or cells[-7]!=day.strftime('%a').upper(): raise ValueError(row)
        label=' '.join(cells[1:-7])
        if not label.isdigit(): hijri=label
        values=[]
        for i,clock in enumerate(cells[-6:]):
            when=datetime.combine(day,datetime.strptime(clock+('AM' if i<2 else 'PM'),'%I:%M%p').time(),ZONE)
            values.append(int(when.timestamp()))
            if i!=1:
                delay=20 if i==0 else 30 if i==5 and hijri=='RAMADAN' else 15
                values.append(values[-1]+60*delay)
        if sorted(values)!=values: raise ValueError(row)
        result[str(day)]=values
    if len(result)!=calendar.monthrange(y,m)[1]: raise ValueError(key)
    return result

def fetch(first):
    url=URL+'&action=next&date='+str((first-timedelta(days=1)).replace(day=1))
    try:
        with urlopen(url,timeout=12) as res: data=parse_month(res.read().decode())
        if str(first) not in data: raise ValueError('wrong month')
        return data
    except Exception as exc:
        print('No update for',first,exc)
        return {}

def build(site,refresh=True):
    target=site/'hub/v8'
    days=json.loads((target/'calendar.json').read_text())
    now=datetime.now(ZONE)
    if refresh:
        start=now.year*12+now.month-1
        with concurrent.futures.ThreadPoolExecutor(3) as pool:
            for data in pool.map(fetch,[date(i//12,i%12+1,1) for i in range(start-1,start+13)]):
                days.update(data)
    daily={}
    slots=[(name,kind) for name in NAMES for kind in (['sunrise'] if name=='Sunrise' else ['athan','iqamah'])]
    for e in json.loads((site/'prayer/times.json').read_text()):
        key=str(datetime.fromtimestamp(e['time'],ZONE).date())
        daily.setdefault(key,{})[e['prayer'],e['kind']]=e['time']
    for key,row in daily.items():
        if all(s in row for s in slots): days[key]=[row[s] for s in slots]
    from runpy import run_path
    days.update(run_path('rajab1448.py')['days'])
    (target/'calendar.json').write_text(json.dumps(days,sort_keys=True,separators=(',',':')))
    (target/'days.js').write_text('window.ICL_DAYS='+json.dumps(days,sort_keys=True,separators=(',',':'))+';')
    original=Path('center-template.html').read_text()
    import os
    form=os.getenv('SCHOOL_FORM_ID','').strip()
    if not re.fullmatch('[a-zA-Z0-9]{6,32}',form): form=''
    (site/'center.html').write_text(original.replace('__SCHOOL_FORM_ID__',form).replace('__ONESIGNAL_APP_ID__',''))

    import runpy
    runpy.run_path('build35.py')['write35'](site)
    runpy.run_path('build37.py')['optimize'](site)
    (site/'prayer36.json').write_text(json.dumps(days,separators=(',',':')))
    runpy.run_path('quality36/check.py')['check'](site)

def offline_week():
    """For local previews and temporary widget outages, never for push scheduling."""
    days=json.loads(Path('hub/v8/calendar.json').read_text())
    today=datetime.now(ZONE).date()
    if str(today) not in days:
        raise ValueError('No verified calendar for today')
    slots=[(name,kind) for name in NAMES for kind in (['sunrise'] if name=='Sunrise' else ['athan','iqamah'])]
    return [dict(prayer=name,kind=kind,time=t)
            for delta in range(7)
            for (name,kind),t in zip(slots,days.get(str(today+timedelta(days=delta)),[]))]
