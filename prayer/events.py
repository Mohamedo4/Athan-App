"""Read the center's dated daily widget and produce UTC instants for each prayer."""
import calendar
import csv
import json
from datetime import date
import re
from datetime import datetime, timedelta
from html.parser import HTMLParser
from urllib.request import urlopen
from zoneinfo import ZoneInfo

URL = 'https://timing.athanplus.com/masjid/widgets/embed?theme=1&masjid_id=x8K958Kp'
ZONE = ZoneInfo('America/New_York')
NAMES = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha']


class Widget(HTMLParser):
    def __init__(self):
        super().__init__()
        self.headings, self.rows, self.sunrises = [], [], []
        self.cell, self.row = None, []

    def handle_starttag(self, tag, attrs):
        if tag == 'tr':
            self.row = []
        if tag in ('h2', 'td'):
            self.cell, self.parts = tag, []

    def handle_data(self, data):
        if self.cell:
            self.parts.append(data)

    def handle_endtag(self, tag):
        if tag == self.cell:
            text = ' '.join(' '.join(self.parts).split())
            (self.headings if tag == 'h2' else self.row).append(text)
            self.cell = None
        if tag == 'tr' and self.row and self.row[0] == 'Sunrise':
            self.sunrises.append(self.row[1])
            self.row = []
        if tag == 'tr' and self.row and self.row[0] in NAMES:
            self.rows.append(self.row)
            self.row = []


def parse(source):
    widget = Widget()
    widget.feed(source)
    dates = [datetime.strptime(x, '%A, %b %d, %Y').date() for x in widget.headings
             if re.fullmatch(r'\w+, \w+ \d{1,2}, \d{4}', x)]
    if not dates or len(widget.rows) != 5 * len(dates):
        raise ValueError('Incomplete official timetable')
    events = []
    for i, day in enumerate(dates):
        rows = widget.rows[i*5:i*5+5]
        if [r[0] for r in rows] != NAMES:
            raise ValueError('Unexpected prayer order')
        for name, start, iqamah in rows:
            for kind, clock in [('athan', start), ('iqamah', iqamah)]:
                t = datetime.combine(day, datetime.strptime(clock, '%I:%M %p').time(), ZONE)
                events.append(dict(prayer=name, kind=kind, time=int(t.timestamp())))
        if len(widget.sunrises) == len(dates):
            sunrise = datetime.combine(day, datetime.strptime(widget.sunrises[i], '%I:%M %p').time(), ZONE)
            events.insert(len(events)-8, dict(prayer='Sunrise',kind='sunrise',time=int(sunrise.timestamp())))
    if any(b['time'] < a['time'] for a, b in zip(events, events[1:])):
        raise ValueError('Unexpected prayer order or time')
    return events


import runpy
from pathlib import Path
sheet = runpy.run_path(str(Path(__file__).resolve().parents[1]/'rajab1448.py'))

def load():
    today = datetime.now(ZONE).date()
    upcoming = [str(today+timedelta(days=i)) for i in range(3)]
    try:
        source = widget_events()
    except (OSError, ValueError):
        if not all(d in sheet['days'] for d in upcoming):
            raise
        source = []
    return sheet['correct'](source,upcoming)

def widget_events():
    with urlopen(URL, timeout=30) as response:
        return parse(response.read().decode())


def export_month(html,dest):
    month=re.search(r'action=next&date=(\d{4}-\d\d)-01',html.replace('&amp;','&')).group(1)
    year,m=map(int,month.split('-'))
    rows=[]
    for tr in re.findall(r'<tr[^>]*>(.*?)</tr>',html.split('id="iqamah-table"')[0],re.S):
        cells=[re.sub('<[^>]+>','',c).strip() for c in re.findall(r'<td[^>]*class="regCell[^"]*"[^>]*>(.*?)</td>',tr,re.S)]
        if len(cells)!=9:continue
        d=date(year,m,int(cells[0]))
        times=cells[3:]
        if str(d) in sheet['days']:
            times=[datetime.fromtimestamp(e['time'],ZONE).strftime('%I:%M') for e in sheet['printed'][str(d)] if e['kind']!='iqamah']
        if d.day!=len(rows)+1 or not all(re.fullmatch(r'\d{1,2}:[0-5]\d',x) for x in times):raise ValueError()
        rows.append([str(d)]+[x+(' AM' if i<2 else ' PM') for i,x in enumerate(times)])
    if len(rows)!=calendar.monthrange(year,m)[1]:raise ValueError()
    with (dest/(month+'.csv')).open('w',newline='') as out:
        writer=csv.writer(out)
        writer.writerow(['Lumberton ET','Fajr','Sunrise','Dhuhr','Asr','Maghrib','Isha'])
        writer.writerows(rows)
    (dest/'month.json').write_text(json.dumps(dict(month=month)))

if __name__ == '__main__':
    import sys
    from pathlib import Path
    try:
        current = load()
    except (OSError, ValueError) as error:
        print('Daily widget unavailable. Using saved timetable.',error)
        import runpy
        current=runpy.run_path('calendar_build.py')['offline_week']()
    Path(sys.argv[1]).write_text(json.dumps(current))

    dest = Path(sys.argv[1]).parent.parent / 'hub'
    if dest.is_dir():
        try:
            with urlopen(URL.replace('/embed?', '/monthly?'), timeout=15) as response:
                export_month(response.read().decode(), dest)
        except (OSError, ValueError, AttributeError):
            print('Monthly export unavailable. Keeping the official calendar.')

# Add the multi-month calendar to the existing GitHub Pages build only.
if __name__ == '__main__' and Path(sys.argv[1]).parent.parent.name == '_site':
    import runpy
    runpy.run_path('calendar_build.py')['build'](Path(sys.argv[1]).parent.parent)
