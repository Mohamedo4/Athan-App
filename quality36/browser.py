"""Run from the repository root with Python Playwright and Chromium installed."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright
from pathlib import Path
import tempfile,shutil,threading,json,functools,runpy,sys
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
with tempfile.TemporaryDirectory() as tmp, sync_playwright() as engine:
    site=Path(tmp)
    for name in ['hub','prayer']:shutil.copytree(name,site/name)
    for name in ['index.html','sw.js','manifest.json','icon.svg']:shutil.copy(name,site/name)
    (site/'hub/config.json').write_text('{}')
    (site/'prayer/times.json').write_text(json.dumps(runpy.run_path('calendar_build.py')['offline_week']()))
    (site/'hub/v8/days.js').write_text('window.ICL_DAYS='+(site/'hub/v8/calendar.json').read_text()+';')
    shutil.copy("center-template.html",site/"center.html")
    runpy.run_path('build35.py')['write35'](site)
    runpy.run_path('build37.py')['optimize'](site)
    server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(site)))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    url='http://127.0.0.1:'+str(server.server_port)+'/'
    browser=getattr(engine,sys.argv[1] if len(sys.argv)>1 else 'chromium').launch()
    for width,height in [(320,640),(390,844),(430,932),(844,390),(1440,900)]:
        for dark in [False,True]:
            p=browser.new_page(viewport=dict(width=width,height=height),color_scheme='dark' if dark else 'light',service_workers='block')
            p.set_default_timeout(7000)
            errors=[]
            p.on('pageerror',lambda err:errors.append(str(err)))
            p.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) else r.abort())
            p.goto(url)
            p.wait_for_function('typeof window.goto19==="function"')
            p.evaluate('()=>document.querySelectorAll("dialog[open]").forEach(d=>d.close())')
            if p.locator('.root.night').count()!=int(dark):
                p.locator('button[aria-label="Change theme"]').first.evaluate('b=>b.click()')
                p.wait_for_timeout(250)
            assert bool(p.locator('.root.night').count())==dark
            p.locator('#prayers .tile').first.wait_for()
            assert p.locator('#prayers .tile').count()>=6
            for route in ['99 Names of Allah','New Muslim guide','School registration','Events','Contact','Quran']:
                p.evaluate('route=>window.goto19(route)',route)
                p.wait_for_timeout(850)
                assert p.evaluate('document.querySelector("main")?.innerText.trim().length>0'),route
                if p.locator("main iframe.iclTool").count():
                    p.locator("iframe.iclTool[data-ready]").wait_for()
                    assert p.frame_locator("iframe.iclTool").locator("dialog[open],main>section:visible,main>div:visible").first.inner_text().strip(),route
                else:
                    assert p.evaluate("""()=>[...document.querySelectorAll('main :is(article,form,button,p,input,li,details,.r16,a,.item)')].some(x=>{
                const b=x.getBoundingClientRect();if(!b.width||!b.height||x.closest('header,nav,footer,h1,.banner'))return false;
                for(let n=x;n;n=n.parentElement){const s=getComputedStyle(n);if(+s.opacity===0||s.visibility==='hidden')return false}return true})"""),route
                assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+3'),(route,width)
            p.evaluate("""dark=>{localStorage.setItem('icl.q16.bookTheme',JSON.stringify(dark?'night':'paper'));window.resume19=true;window.goto19('Home')}""",dark)
            p.wait_for_timeout(600)
            p.evaluate("window.goto19('Quran')")
            p.locator('dialog.desk17[open]').wait_for()
            if width<850:
                p.locator('.dock36 .quiet24').click()
                assert p.locator('.tools36').is_visible()
                assert p.evaluate("document.querySelector('.tools36').scrollWidth<=document.querySelector('.tools36').clientWidth+2")
                p.locator('.dock36 .quiet24').click()
                p.mouse.click(width/2,height/2)
                p.locator('.immersive36').wait_for()
            else:assert p.locator('.leaf17').count()==2
            assert not errors,errors
            p.goto(url+'hub/v8/owner.html')
            p.locator('#login').wait_for()
            assert not errors,errors
            print('Passed',width,height,'night' if dark else 'day')
            p.close()
    browser.close()
    server.shutdown()
