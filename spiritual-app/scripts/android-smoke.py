"""Offline smoke for a freshly installed SoulStride Preview on a disposable emulator."""
from pathlib import Path
import argparse, re, subprocess, time, xml.etree.ElementTree as XML

app = 'com.soulstride.spiritualapp.preview'
parser = argparse.ArgumentParser()
parser.add_argument('--serial', required=True)
parser.add_argument('--out', type=Path, default=Path('dist/android-smoke'))
parser.add_argument('--upgrade', action='store_true')
parser.add_argument('--short', action='store_true')
args = parser.parse_args()
if not re.fullmatch(r'emulator-\d+',args.serial):
    raise SystemExit('Requires a disposable Android emulator')
args.out.mkdir(parents=True,exist_ok=True)
def adb(*args):
    return subprocess.check_output(['adb','-s',serial,*map(str,args)],timeout=35)
serial = args.serial
def shell(*args):
    return adb('shell',*args).decode('utf-8',errors='replace').strip()
def snap(name):
    (args.out/(name+'.png')).write_bytes(adb('exec-out','screencap','-p'))
    print('Captured',name,flush=True)
def screen():
    for _ in range(5):
        data=adb('exec-out','uiautomator','dump','/dev/tty')
        if b'</hierarchy>' in data:
            tree=XML.fromstring(data[:data.index(b'</hierarchy>')+12])
            return list(tree.iter('node'))
        time.sleep(.6)
    raise RuntimeError('No Android view hierarchy')
def find(key, scroll=False):
    for attempt in range(7):
        nodes=screen()
        for n in nodes:
            if n.get('resource-id','').split('/')[-1]==key:
                x,y,x1,y1=map(int,re.findall(r'\d+',n.get('bounds')))
                if y1-y>25 and x1-x>30:
                    return n,(int((x+x1)/2),int((y+y1)/2))
        if scroll and attempt>0:
            w,h=map(int,re.findall(r'\d+',shell('wm','size'))[-2:])
            shell('input','swipe',w//2,int(.78*h),w//2,int(.28*h),390)
        time.sleep(.45)
    snap('failed-'+key)
    raise AssertionError((key,[(n.get('resource-id'),n.get('text','')[:30]) for n in nodes if n.get('resource-id') or n.get('text')]))
def tap(key):
    _,xy=find(key,True)
    print('Tap',key,flush=True)
    shell('input','tap',*xy)
    time.sleep(.4)
def launch():
    shell('am','force-stop',app)
    print(shell('am','start','-W','-n',app+'/.MainActivity'),flush=True)
    time.sleep(2)
def intact():
    n,_=find('progress',True)
    assert re.search(r'\b25 XP',n.get('content-desc','')), n.attrib
def change(kind,value):
    tap('tab-settings')
    tap(kind)
    tap(value)
    tap('tab-home')
def replay(locale,stage,words,apply):
    change('language','lang-'+locale)
    change('stage','stage-'+stage)
    intact()
    tap('tab-learn')
    tap('lesson-japji.28')
    snap(locale+'-'+stage)
    tap('advance')
    tap('choice-'+words)
    tap('advance')
    tap('choice-'+apply)
    tap('advance')
    tap('advance')
    tap('return-home')
    intact()

shell('cmd','connectivity','airplane-mode','enable')
shell('svc','wifi','disable')
shell('svc','data','disable')
assert shell('settings','get','global','airplane_mode_on')=='1'
launch()
if args.upgrade:
    intact()
    snap('upgrade')
else:
    find('lang-en')
    snap('language')
    tap('lang-en')
    for stage in ('child','teen','young','adult'):
        find('stage-'+stage,True)
    snap('stages')
    tap('stage-young')
    tap('course')
    find('start')
    snap('en-home')
    tap('start')
    snap('en-story')
    tap('open-source')
    snap('ang-6')
    tap('back')
    tap('advance')
    tap('choice-all')
    find('retry',True)
    snap('wrong')
    tap('retry')
    tap('choice-mind')
    tap('advance')
    launch()
    tap('start')
    tap('choice-listen')
    find('advance',True)
    snap('feedback')
    tap('advance')
    tap('advance')
    find('return-home',True)
    snap('complete')
    launch()
    intact()
    snap('offline-reopen')
    if not args.short:
        replay('hi','teen','mind','honest')
        replay('pa','adult','all','arrange')
        change('stage','stage-child')
        intact()
        snap('pa-child')
        change('language','lang-en')
        change('stage','stage-young')
        launch()
        intact()
print('PASS',serial,'offline',shell('settings','get','global','airplane_mode_on'),flush=True)
