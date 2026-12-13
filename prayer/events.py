"""Read the center's dated daily widget and produce UTC instants for each prayer."""
import json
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


def load():
    with urlopen(URL, timeout=30) as response:
        return parse(response.read().decode())


if __name__ == '__main__':
    import sys
    from pathlib import Path
    Path(sys.argv[1]).write_text(json.dumps(load()))
