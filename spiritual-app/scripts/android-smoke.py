"""Offline smoke for a freshly installed SoulStride Preview on a disposable emulator."""
from pathlib import Path
import argparse, re, subprocess, time, xml.etree.ElementTree as XML

app = 'com.soulstride.spiritualapp.preview'
parser = argparse.ArgumentParser()
parser.add_argument('--serial', required=True)
parser.add_argument('--out', type=Path, default=Path('dist/android-smoke'))
parser.add_argument('--upgrade', action='store_true')
parser.add_argument('--short', action='store_true')
parser.add_argument('--family', choices=('all','reader','routine','live','guide','alarms'))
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
    for attempt in range(11 if key in ('jump','layers','go-line') else 7):
        nodes=screen()
        for n in nodes:
            if n.get('resource-id','').split('/')[-1]==key:
                x,y,x1,y1=map(int,re.findall(r'\d+',n.get('bounds')))
                if y1-y>25 and x1-x>30:
                    return n,(int((x+x1)/2),int((y+y1)/2))
        if scroll and attempt>0:
            w,h=map(int,re.findall(r'\d+',shell('wm','size'))[-2:])
            shell('input','swipe',w//2,int(.78*h),w//2,int(.28*h),310)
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

def visible(text):
    for _ in range(3):
        labels=' '.join((n.get('text','')+' '+n.get('content-desc','')) for n in screen())
        if text in labels:
            print('Verified',text,flush=True)
            return
        time.sleep(.3)
    snap('missing-text')
    raise AssertionError((text,labels[:500]))

def enter(key,value,submit=True):
    tap(key)
    shell('input','text',value)
    time.sleep(.3)
    if submit:
        shell('input','keyevent','KEYCODE_ENTER')
    elif 'mInputShown=true' in shell('dumpsys','input_method'):
        shell('input','keyevent','KEYCODE_BACK')
    time.sleep(.6)

def reader():
    tap('tab-reader')
    snap('library')
    for prayer,count in [('japji-sahib',385),('jaap-sahib',801),('rehraas-sahib',339),('sukhmani-sahib',2027)]:
        tap(prayer)
        visible(' / '+str(count))
        snap(prayer)
        if count==2027:
            enter('jump','2023',False)
            tap('go-line')
            visible('2023–2027')
            launch()
            tap('tab-reader')
            tap('resume-reading')
            visible('2023–2027')
            snap('sukhmani-resumed')
        tap('back')
    enter('search-field','1430')
    visible('Ang 1430')
    snap('ang-1430')
    shell('input','keyevent','KEYCODE_BACK')
    find('tab-home')

def routine():
    tap('tab-routine')
    tap('add-slot')
    tap('use-jaap-sahib')
    tap('remind')
    tap('save-slot')
    tap('permission_deny_button')
    visible('Your routine is saved')
    snap('denied')
    tap('add-slot')
    tap('use-jaap-sahib')
    tap('save-slot')
    tap('slot-0')
    tap('next-line')
    visible('7–12 / 801')
    tap('back')
    tap('slot-1')
    visible('1–6 / 801')
    tap('back')
    tap('done-1')
    launch()
    tap('tab-routine')
    assert 'Mark complete' in find('done-0',True)[0].get('content-desc','')
    assert 'Done today' in find('done-1',True)[0].get('content-desc','')
    snap('repeats')
    tap('slot-0')
    visible('7–12 / 801')
    tap('back')

def alarms():
    # Disposable emulator only. Exercise a granted reminder separately from denial.
    shell('pm','grant',app,'android.permission.POST_NOTIFICATIONS')
    tap('tab-routine')
    tap('edit-0')
    tap('remind')
    tap('save-slot')
    visible('Quiet reminder on')
    snap('allowed')
    launch()
    tap('tab-routine')
    visible('Quiet reminder on')
    assert app in shell('dumpsys','alarm')

def live():
    tap('tab-home')
    tap('live')
    tap('initials')
    enter('search-field','apsjmjjj')
    find('hit-jp.292',True)
    snap('candidates')
    tap('hit-jp.292')
    visible('jp.292')
    snap('pinned')
    tap('next-line')
    visible('jp.293')
    tap('previous-line')
    visible('jp.292')
    tap('back')
    tap('back')

def guide():
    tap('tab-home')
    tap('guide')
    tap('topic-jp.292')
    snap('guide')
    tap('guide-open-jp.292')
    visible('jp.292')
    tap('bookmark-jp.292')
    visible('Bookmarked')
    snap('citation')
    tap('back')
    tap('back')

shell('cmd','connectivity','airplane-mode','enable')
shell('svc','wifi','disable')
shell('svc','data','disable')
assert shell('settings','get','global','airplane_mode_on')=='1'
launch()
if args.family:
    intact()
    for check in (reader,routine,alarms,live,guide):
        if args.family in ('all',check.__name__):
            check()
    launch()
    intact()
elif args.upgrade:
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
