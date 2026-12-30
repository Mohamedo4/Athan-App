"""Windows sign-in companion. Run with python windows.py from an extracted repository."""
from pathlib import Path
from datetime import datetime
from zoneinfo import ZoneInfo
import re, json,time,urllib.request,ctypes,os
HERE=Path(__file__).resolve().parent
BASE='https://mohamedo4.github.io/Athan-App/'
ZONE=ZoneInfo('America/New_York')
NAMES={'Fajr':0,'Dhuhr':3,'Asr':5,'Maghrib':7,'Isha':9}
def fetch(url,key=None):
    req=urllib.request.Request(url,b'{}' if key else None,{'apikey':key,'Content-Type':'application/json'} if key else {})
    with urllib.request.urlopen(req,timeout=6) as r:return json.load(r)
def sync(day):
    row=fetch(BASE+'prayer36.json')[day]
    cfg=fetch(BASE+'hub/config.json')
    if not re.fullmatch(r'https://[a-z0-9-]+\.supabase\.co',cfg['url']) or not cfg['key'].startswith('sb_publishable_'):raise ValueError('Invalid project')
    overrides=fetch(cfg['url']+'/rest/v1/rpc/icl_site22',cfg['key'])['settings'].get('prayer-'+day,{})
    out={}
    for name,i in NAMES.items():
        d=datetime.fromtimestamp(row[i],ZONE)
        t=overrides.get(name+'Athan')
        if t:d=d.replace(hour=int(t[:2]),minute=int(t[3:]),second=0)
        if str(d.date())!=day or any(x>=d.timestamp() for x in out.values()):raise ValueError('Review timetable')
        out[name]=d.timestamp()
    return out
def play(mode):
    if mode=='off':return
    if mode=='system':
        import winsound
        winsound.MessageBeep()
        return
    path=HERE.parent/'prayer'/('athan.mp3' if mode=='full' else 'madinah.mp3')
    mci=ctypes.windll.winmm.mciSendStringW
    mci('close center36',None,0,None)
    if mci(f'open "{path}" type mpegvideo alias center36',None,0,None) or mci('play center36',None,0,None):print('Audio failed. Check output device.')
if __name__=='__main__':
    if os.name!='nt':raise SystemExit('Windows only')
    path=Path(os.environ['LOCALAPPDATA'])/'Lumberton36'
    path.mkdir(exist_ok=True)
    config=path/'preferences.json'
    if not config.exists():config.write_text(json.dumps(dict.fromkeys(NAMES,'short'),indent=2))
    prefs=json.loads(config.read_text())
    if any(prefs.get(k) not in ('short','full','off','system') for k in NAMES):raise SystemExit('Check '+str(config))
    print('Running. Close this window to stop. Settings:',config)
    next_sync=0;times={};current=''
    while True:
        day=str(datetime.now(ZONE).date())
        if current!=day:times={};current=day;next_sync=0
        if time.time()>=next_sync:
            try:times=sync(day);next_sync=time.time()+600
            except Exception as e:print('Refresh failed',e);next_sync=time.time()+60
        for name,due in times.items():
            if 0<=time.time()-due<45:
                try:(path/(day+'-'+name)).touch(exist_ok=False)
                except FileExistsError:continue
                play(prefs[name])
        time.sleep(2)
