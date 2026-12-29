"""Build the public, bilingual discovery pages after timetable generation."""
from html import escape
ROOT='https://mohamedo4.github.io/Athan-App/'
PAGES={
 'prayers':('Prayer times','مواقيت الصلاة','See daily athan, iqamah and the monthly timetable in Lumberton, North Carolina. Always check the date and Eastern time.','راجع تاريخ اليوم ومواقيت الأذان والإقامة بتوقيت لومبرتون المحلي.'),
 'visit':('Visit the center','زيارة المركز','104 S Chestnut St, Lumberton, NC 28358. Call (910) 802-3212 for directions or assistance.','للمساعدة أو معرفة الطريق تواصل معنا عبر الهاتف.'),
 'school':('Weekend school','مدرسة نهاية الأسبوع','Regular classes run Saturday and Sunday from 10 AM until Dhuhr. Check announcements for changes.','الدراسة يومي السبت والأحد من العاشرة صباحاً حتى الظهر. راجع الإعلانات للتغييرات.'),
 'events':('Community events','فعاليات المجتمع','Open the latest public announcements and events from the center.','تابع آخر إعلانات المركز وفعالياته.'),
 'services':('Center services','خدمات المركز','Find information on worship, guidance, recreation and family services.','تعرّف على خدمات العبادة والإرشاد والترفيه والأسرة.'),
 'quran':('Quran reader','القرآن الكريم','Read the Quran, listen to recitation or return to a saved ayah.','اقرأ القرآن واستمع إلى التلاوة أو عُد إلى آية محفوظة.')}
def write35(site):
    urls=[ROOT]
    lines=['# Islamic Center of Lumberton','','> Mosque and community center in Lumberton, North Carolina. Prayer times vary by date. Use the center’s dated Eastern time schedule. Never infer current prayer times from this file.','','## Public information','',f'- [Center homepage]({ROOT})']
    for slug,(title,ar,desc,arabic) in PAGES.items():
        link=ROOT+slug+'.html'
        urls.append(link)
        lines.append(f'- [{title}]({link}): {desc}')
        (site/(slug+'.html')).write_text(f"""<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} | Islamic Center of Lumberton</title><link rel="canonical" href="{link}">
<meta name="description" content="{escape(desc)}"><meta property="og:title" content="{title} | Islamic Center of Lumberton">
<meta property="og:image" content="{ROOT}hub/v8/assets/wide-hall.webp">
<style>body{{background:#faf8f1;color:#0c3b32;max-width:38rem;margin:8vh auto;padding:1.3rem;font:1.2rem/1.7 system-ui}}h1{{font:2.5rem Georgia}}a{{color:inherit}}main a{{display:block;padding:1rem;background:#085445;color:white;border-radius:1rem;text-align:center}}</style>
<a href="./">Islamic Center of Lumberton</a><main><h1>{title}</h1><p>{desc}</p>
<section dir="rtl" lang="ar"><h2>{ar}</h2><p>{arabic}</p></section>
<a href="./?go={slug}">Open {title} · <span lang="ar">{ar}</span></a></main></html>""",encoding='utf8')
    (site/'llms.txt').write_text('\n'.join(lines)+'\n',encoding='utf8')
    (site/'sitemap.xml').write_text('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join('<url><loc>'+escape(u)+'</loc></url>' for u in urls)+'</urlset>')
