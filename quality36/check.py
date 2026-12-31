"""Build checks. Never request remote data or publish anything."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit,unquote
from datetime import date,datetime,timedelta
from zoneinfo import ZoneInfo
import json,re,subprocess,shutil
class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs=[]
        self.content=[]
    def handle_starttag(self,tag,attrs):
        for key,value in attrs:
            if key in ('href','src') and value:self.refs.append(value)
    def handle_data(self,text):self.content.append(text.strip())
def check(site=None):
    root=Path.cwd()
    site=Path(site or root)
    errors=[]
    def locate(name):
        p=site/name
        return p if p.is_file() else root/name
    def link(name):
        if name=='hub/v8/days.js' and site==root:return
        p=locate(name)
        if not p.is_file() or not p.stat().st_size:errors.append(name)
    pages=['index.html','hub/v8/owner.html']
    if site!=root:pages+=['visit.html','services.html','prayers.html','events.html','quran.html','school.html']
    for page in pages:
        doc=Links()
        doc.feed(locate(page).read_text())
        if not ''.join(doc.content):errors.append('Empty '+page)
        for href in doc.refs:
            part=urlsplit(href)
            if part.scheme or part.netloc or not part.path or part.path.endswith('/'):continue
            dest=Path(page).parent/unquote(part.path)
            if site==root and dest.suffix=='.html' and dest.name in ['visit.html','services.html','prayers.html','events.html','quran.html','school.html','center.html']:continue
            link(str(dest))
    worker=(root/'sw.js').read_text()
    resources=json.loads(re.search(r'const resources16\s*=\s*(\[.*?\])\.map\(',worker,re.S)[1])
    for r in resources:link(urlsplit(r).path)
    for ref in re.findall(r'src="((?:hub|prayer)/[^"]+\.js\?v=41)"',(root/'index.html').read_text()):
        if ref not in resources:errors.append('Cache mismatch '+ref)
    if errors:raise ValueError('Missing links or resources '+', '.join(errors))
    layout=json.loads(locate('hub/reader16/layout.json').read_text())
    if len(layout['pages'])!=604 or len(layout['lines'])!=9060:raise ValueError('Check Mushaf layout')
    if len(re.findall(r'^\d+\|\d+\|',locate('hub/reader16/quran.txt').read_text(),re.M))!=6236:raise ValueError('Check verse count')
    if site!=root:
        data=json.loads((site/'hub/v8/days.js').read_text().split('=',1)[1].strip().rstrip(';'))
        tz=ZoneInfo('America/New_York')
        day=datetime.now(tz).date()
        for offset in range(15):
            d=day+timedelta(days=offset)
            row=data.get(str(d),[])
            if len(row)!=11:
                print('::warning::Missing schedule for '+str(d))
                break
            if sorted(set(row))!=row or any(datetime.fromtimestamp(t,tz).date()!=d for t in row):
                raise ValueError('Verify time order and date '+str(d))
    print('Local link, cache and Quran checks passed.')
if __name__=='__main__':check()
