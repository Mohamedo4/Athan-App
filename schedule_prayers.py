"""Schedule Lumberton notifications. The same event keeps its ID across overlapping runs."""
import json,os,time,uuid
from datetime import datetime,timedelta,timezone
from urllib.request import Request,urlopen
from urllib.error import HTTPError
from prayer.events import load,NAMES,ZONE

SITE='https://mohamedo4.github.io/Athan-App/'
AR=['الفجر','الظهر','العصر','المغرب','العشاء']
DAILY=[
 ('Make time to read a few verses of the Quran.','خصص وقتًا لقراءة آيات من القرآن.'),
 ('Remember Allah on your way to work or school.','اذكر الله في طريقك إلى العمل أو المدرسة.'),
 ('Check in on a relative today.','تواصل اليوم مع أحد أقاربك.'),
 ('Take a moment to thank Allah for a blessing.','اشكر الله اليوم على نعمة من نعمه.'),
 ('Make dua for someone who needs it.','ادع لمن يحتاج إلى دعائك.'),
 ('Look for an opportunity to give charity.','ابحث اليوم عن فرصة للصدقة.'),
 ('Offer a helping hand to a neighbor.','قدّم يد العون لجارك.')]
def tag(k,v=None):
    return dict(field='tag',key=k,relation='not_exists' if v is None else '=',**({} if v is None else {'value':str(v)}))
def audience(kind,name=None):
    if name:
        key='iclPrayer'
        bit=1<<NAMES.index(name) | {'athan':32,'iqamah':64,'early':128}[kind]
        total=256
    else:
        key='iclNews'
        bit={'friday':1,'daily':8}[kind]
        total=64
    out=[]
    if kind in ('athan','iqamah'):
        # Continue honoring subscriptions created before preference groups existed.
        out=[tag(key),tag('mute_'+name),tag('mute_athan') if kind=='athan' else tag('want_iqamah','yes')]
    for v in range(total):
        if v&bit==bit:
            if out:out.append({'operator':'OR'})
            out.append(tag(key,v))
    return out

def overrides22():
    import re
    try:
        with urlopen(SITE+'hub/config.json',timeout=10) as f:
            config=json.load(f)
        url,key=config['url'],config['key']
        if not re.fullmatch(r'https://[a-z0-9-]+[.]supabase[.]co',url) or not key.startswith('sb_publishable_'):
            raise ValueError()
        req=Request(url+'/rest/v1/rpc/icl_site22',data=b'{}',headers={'apikey':key,'Content-Type':'application/json'})
        with urlopen(req,timeout=10) as f:
            return json.load(f)['settings']
    except (ValueError,KeyError,OSError,TypeError):
        print('::warning::Could not load time changes. Using the published timetable.')
        return {}

def messages(events,now,app,settings=None):
    settings=settings or {}
    def make(stamp,kind,name,title,body):
        ident=f'{app}/lumberton/{name or kind}/{stamp}'
        if kind=='early':ident+='/early'
        return dict(app_id=app,target_channel='push',filters=audience(kind,name),
            headings=dict(zip(('en','ar'),title)),contents=dict(zip(('en','ar'),body)),
            send_after=datetime.fromtimestamp(stamp,timezone.utc).isoformat(),
            ttl=180 if name else 900,idempotency_key=str(uuid.uuid3(uuid.NAMESPACE_URL,ident)),
            url=SITE+('?listen=1' if kind=='athan' else ''))
    due=lambda ts: now+30<ts<=now+36*3600
    for event in events:
        name=event['prayer']
        if name not in NAMES:continue
        a=AR[NAMES.index(name)]
        k=event['kind']
        ts=event['time']
        if k in ('athan','iqamah'):
            local=datetime.fromtimestamp(ts,ZONE)
            custom=settings.get('prayer-'+local.date().isoformat(),{}).get(name+'Athan' if k=='athan' else name)
            if custom and __import__('re').fullmatch('([01][0-9]|2[0-3]):[0-5][0-9]',str(custom)):
                hour,minute=map(int,custom.split(':'))
                ts=int(local.replace(hour=hour,minute=minute).timestamp())
        if k=='athan' and due(ts-600):
            yield make(ts-600,'early',name,(name+' in 10 minutes','بقيت عشر دقائق على أذان '+a),('Islamic Center of Lumberton','المركز الإسلامي في لومبرتون'))
        if not due(ts):continue
        if k=='athan':
            yield make(ts,k,name,(name+' · Athan','أذان '+a),('Open to play the four takbirs.','افتح للاستماع إلى التكبيرات الأربع.'))
        elif k=='iqamah':
            yield make(ts,k,name,(name+' · Iqamah','إقامة '+a),('Iqamah now at the Islamic Center of Lumberton.','حان وقت الإقامة في مسجد لومبرتون.'))
    for i in range(3):
        day=datetime.fromtimestamp(now,ZONE).date()+timedelta(days=i)
        for kind,h,m in [('daily',8,0),('friday',12,30)]:
            if kind=='friday':
                h,m=map(int,(settings.get('prayer-'+day.isoformat(),{}).get('Friday') or '13:00').split(':'))
            ts=int(datetime(day.year,day.month,day.day,h,m,tzinfo=ZONE).timestamp())-(1800 if kind=='friday' else 0)
            if not due(ts):continue
            if kind=='daily':
                yield make(ts,kind,None,('Daily reminder','تذكير اليوم'),DAILY[day.toordinal()%len(DAILY)])
            elif day.weekday()==4:
                yield make(ts,kind,None,('Jumu’ah · Lumberton','صلاة الجمعة'),('Khutbah begins in 30 minutes.','تبدأ الخطبة بعد ٣٠ دقيقة.'))

def main():
    app=os.environ['ONESIGNAL_APP_ID'].strip()
    secret=os.environ['ONESIGNAL_REST_API_KEY'].strip()
    if not app or not secret:raise SystemExit('Missing OneSignal configuration')
    for msg in messages(load(),time.time(),app,overrides22()):
        req=Request('https://api.onesignal.com/notifications',data=json.dumps(msg).encode(),
            headers={'Authorization':'Key '+secret,'Content-Type':'application/json'})
        try:
            with urlopen(req,timeout=20) as res:result=json.load(res)
        except HTTPError as err:
            raise SystemExit(f'OneSignal returned HTTP {err.code}. Check credentials, plan and filters.')
        print(msg['headings']['en'],msg['send_after'],'queued or already scheduled' if result.get('id') else 'no eligible recipients')
if __name__=='__main__':main()
