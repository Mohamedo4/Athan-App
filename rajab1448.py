"""Islamic Center of Lumberton, printed Rajab 1448 sheet. Local 24-hour time."""
from datetime import datetime, timedelta, date
from zoneinfo import ZoneInfo
ET = ZoneInfo('America/New_York')
# Fajr Sunrise Dhuhr Asr Maghrib Isha
rows = """0558 0711 1210 1448 1707 1820
0559 0712 1211 1448 1707 1821
0559 0713 1211 1448 1707 1821
0600 0714 1212 1448 1708 1821
0601 0714 1212 1449 1708 1822
0601 0715 1213 1449 1708 1822
0602 0716 1213 1450 1709 1822
0602 0716 1214 1450 1709 1823
0603 0717 1214 1450 1709 1823
0604 0717 1215 1451 1710 1824
0604 0718 1215 1451 1710 1824
0605 0718 1216 1452 1711 1825
0605 0719 1216 1452 1711 1825
0605 0719 1217 1453 1712 1826
0606 0720 1217 1453 1712 1826
0606 0720 1218 1454 1713 1827
0607 0721 1218 1455 1713 1827
0607 0721 1219 1455 1714 1828
0607 0721 1219 1456 1715 1829
0608 0722 1219 1456 1715 1829
0608 0722 1220 1457 1716 1830
0608 0722 1220 1458 1717 1831
0609 0722 1221 1459 1718 1831
0609 0723 1221 1459 1718 1832
0609 0723 1222 1500 1719 1833
0609 0723 1222 1501 1720 1833
0609 0723 1223 1502 1721 1834
0609 0723 1223 1502 1722 1835
0610 0723 1224 1503 1723 1836
0610 0723 1224 1504 1723 1837""".splitlines()
names = ['Fajr','Sunrise','Dhuhr','Asr','Maghrib','Isha']
printed = {}
for i, row in enumerate(rows):
    day = str(date(2026,12,10)+timedelta(days=i))
    events = printed[day] = []
    for name, clock in zip(names,row.split(),strict=True):
        t = int(datetime.strptime(day+clock,'%Y-%m-%d%H%M').replace(tzinfo=ET).timestamp())
        events.append(dict(prayer=name,kind='sunrise' if name=='Sunrise' else 'athan',time=t))
        if name!='Sunrise':
            events.append(dict(prayer=name,kind='iqamah',time=t+(1200 if name=='Fajr' else 900)))
days = {d:[e['time'] for e in events] for d,events in printed.items()}
def key(e):
    return str(datetime.fromtimestamp(e['time'],ET).date())
def correct(events,extra=()):
    dates = {key(e) for e in events}.union(extra)
    out = [e for e in events if key(e) not in printed]
    for d in dates.intersection(printed):
        out.extend(printed[d])
    return sorted(out,key=lambda e:e['time'])
