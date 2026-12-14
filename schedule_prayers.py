"""Queue upcoming athan and iqamah alerts using the same feed as the website."""
import json
import os
import time
import uuid
from urllib.request import Request, urlopen
from datetime import datetime, timezone
from prayer.events import load

app = os.environ.get('ONESIGNAL_APP_ID', '').strip()
secret = os.environ.get('ONESIGNAL_REST_API_KEY', '').strip()
if not app or not secret:
    raise SystemExit('Set ONESIGNAL_APP_ID and ONESIGNAL_REST_API_KEY to enable background alerts.')
now = time.time()
for event in load():
    stamp = event['time']
    if event['kind'] not in ('athan','iqamah') or not now + 30 < stamp <= now + 36*3600:
        continue
    name = event['prayer']
    iqamah = event['kind'] == 'iqamah'
    kind = 'Iqamah' if iqamah else 'Athan'
    choice = dict(field='tag', key='want_iqamah', relation='=', value='yes') if iqamah else dict(field='tag', key='mute_athan', relation='not_exists')
    key = str(uuid.uuid3(uuid.NAMESPACE_URL, f'{app}/lumberton/{name}/{stamp}'))
    payload = dict(app_id=app, target_channel='push', filters=[dict(field='tag',key='mute_'+name,relation='not_exists'), choice],
                   headings={'en':f'{name} · {kind}', 'ar':'حان وقت الإقامة' if iqamah else 'حان وقت الأذان'},
                   contents={'en':f'{name} {kind} at the Islamic Center of Lumberton.',
                             'ar':'حان وقت الصلاة في لومبرتون.'},
                   send_after=datetime.fromtimestamp(stamp, timezone.utc).isoformat(),
                   ttl=180, idempotency_key=key,
                   url='https://mohamedo4.github.io/Athan-App/#prayers')
    req = Request('https://api.onesignal.com/notifications', data=json.dumps(payload).encode(),
                  headers={'Authorization':'Key '+secret, 'Content-Type':'application/json'})
    with urlopen(req, timeout=20) as res:
        result=json.load(res)
    if not result.get('id'):
        print(f'{name}: provider accepted no recipients; check for opted-in devices.')
    else:
        print(f'{name}: queued or already scheduled.')
