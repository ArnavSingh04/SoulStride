"""Offline smoke for a freshly installed SoulStride Preview on a disposable emulator."""
from pathlib import Path
import argparse, re, subprocess, time, xml.etree.ElementTree as XML

app = 'com.soulstride.spiritualapp.preview'
parser = argparse.ArgumentParser()
parser.add_argument('--serial', required=True)
parser.add_argument('--out', type=Path, default=Path('dist/android-smoke'))
parser.add_argument('--upgrade', action='store_true')
parser.add_argument('--short', action='store_true')
parser.add_argument('--keep-guest-separate',action='store_true',help='Use a fresh hosted member without importing this device’s guest data')
parser.add_argument('--prerequisites', action='store_true', help='Check both prerequisites on a new guest before the first lesson')
parser.add_argument('--onboarded', action='store_true', help='English young adult guest without a completed lesson')
parser.add_argument('--retry-checkpoint', action='store_true', help='Resume after the first retry on the approved lesson')
parser.add_argument('--family', choices=('all','reader','routine','live','guide','alarms','notify','editions','hosted','path','ahead','locales','opening'))
parser.add_argument('--packs', nargs='+')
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
    for attempt in range(16 if key in ('jump','layers','go-line','open-source','back-to-path','lesson-sodar.5','lesson-sodar.4') else 7):
        nodes=screen()
        for n in nodes:
            if n.get('resource-id','').split('/')[-1]==key or n.get('content-desc','')==key:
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
    # Older binaries list the whole course. Newer builds expose a recent shortcut.
    tap('recent-japji.28' if any(n.get('resource-id','').endswith('recent-japji.28') for n in screen()) else 'lesson-japji.28')
    snap(locale+'-'+stage)
    tap('advance')
    tap('choice-'+words)
    tap('advance')
    tap('choice-'+apply)
    tap('advance')
    tap('advance')
    tap('return-home')
    intact()

def locales():
    replay('hi','teen','mind','honest')
    replay('pa','adult','all','arrange')
    change('stage','stage-child')
    intact()
    snap('pa-child')
    change('language','lang-en')
    change('stage','stage-young')
    launch()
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

def notify():
    # Requires the granted, repeated Jaap fixture created by routine + alarms.
    tap('tab-routine')
    tap('edit-0')
    tap('routine-time')
    shell('input','keyevent','123','67','67','67','67','67')
    h,m,s=map(int,shell('date','+%H:%M:%S').split(':'))
    minute=(h*60+m+(1 if s<30 else 2))%1440
    clock='%02d:%02d'%(minute//60,minute%60)
    shell('input','text',clock)
    if 'mInputShown=true' in shell('dumpsys','input_method'):
        shell('input','keyevent','KEYCODE_BACK')
    tap('save-slot')
    visible(clock)
    visible('Quiet reminder on')
    shell('input','keyevent','KEYCODE_HOME')
    for _ in range(40):
        if any(app in n for n in shell('cmd','notification','list').splitlines()):
            break
        time.sleep(4)
    else:
        raise AssertionError('Inexact alarm not delivered during observation')
    shell('cmd','statusbar','expand-notifications')
    time.sleep(1)
    nodes=screen()
    text=next(n for n in nodes if 'Jaap Sahib' in n.get('text',''))
    x,y,x1,y1=map(int,re.findall(r'\d+',text.get('bounds')))
    shell('input','tap',(x+x1)//2,(y+y1)//2)
    time.sleep(1.5)
    visible('7–12 / 801')
    snap('reminder-open')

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
    # Android's UIAutomator needs an idle hierarchy. Verify the static companion.
    old=shell('settings','get','global','transition_animation_scale')
    try:
        shell('settings','put','global','transition_animation_scale','0')
        tap('tab-home')
        tap('guide')
        tap('topic-jp.292')
        snap('guide')
        tap('guide-open-jp.292')
        visible('jp.292')
        if find('bookmark-jp.292',True)[0].get('content-desc')!='Bookmarked':
            tap('bookmark-jp.292')
        visible('Bookmarked')
        snap('citation')
        tap('back')
        tap('back')
    finally:
        if old=='null':
            shell('settings','delete','global','transition_animation_scale')
        else:
            shell('settings','put','global','transition_animation_scale',old)

def hosted():
    # Explicit opt-in only. One metered request with a built-in synthetic question.
    import os, json
    assert os.environ.get('SS_ANDROID_HOSTED')=='metered'
    # Give each run its own revocable invite. Never accept a path or the owner's file.
    filename=os.environ.get('SS_ANDROID_FIXTURE','emulator.json')
    if not re.fullmatch(r'emulator(?:-[0-9a-f]{32})?\.json',filename):
        raise ValueError('Expected an emulator invite filename')
    secret=Path(os.environ['LOCALAPPDATA'])/'SoulStride'/'staging-secrets'/filename
    invite=json.loads(secret.read_text())['invite']
    assert re.fullmatch('[a-zA-Z0-9_-]{43}',invite)
    old=shell('settings','get','global','transition_animation_scale')
    try:
        shell('cmd','connectivity','airplane-mode','disable')
        shell('svc','wifi','enable')
        shell('svc','data','enable')
        shell('settings','put','global','transition_animation_scale','0')
        tap('tab-home')
        tap('guide')
        tap('guide-invite')
        tap('invite-code')
        script=''.join("input text '"+invite[i:i+12]+"'\nsleep 0.3\n" for i in range(0,len(invite),12))
        subprocess.run(['adb','-s',serial,'shell','sh'],input=script.encode(),stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,timeout=25,check=True)
        time.sleep(.5)
        if 'mInputShown=true' in shell('dumpsys','input_method'):
            shell('input','keyevent','KEYCODE_BACK')
        assert len(find('invite-code')[0].get('text',''))==43
        tap('guide-connect')
        time.sleep(5)
        find('tab-home')
        visible('0 XP')
        if not args.keep_guest_separate:
            tap('tab-settings')
            tap('Import guest lessons once')
            time.sleep(5)
            tap('tab-home')
            intact()
            snap('synced')
        else:
            launch()
            visible('0 XP')
            snap('separate-member')
        tap('guide')
        tap('allow-guide')
        tap('guide-example-0')
        tap('guide-ask')
        time.sleep(8)
        for _ in range(5):
            if any('Guide · an idea to try' in n.get('text','') for n in screen()):break
            shell('input','swipe',500,1700,500,960,420)
        visible('Guide · an idea to try')
        snap('hosted')
        tap('guide-open-jp.292')
        visible('jp.292')
        snap('hosted-citation')
        tap('back')
        tap('guide-signout')
        time.sleep(4)
        intact()
    finally:
        shell('settings','put','global','transition_animation_scale',old)
        shell('cmd','connectivity','airplane-mode','enable')
        shell('svc','wifi','disable')
        shell('svc','data','disable')

def editions():
    import os
    for version in args.packs or ['1.1.0','1.2.0']:
        assert re.fullmatch(r'\d+\.\d+\.\d+',version)
        link=(Path(os.environ['LOCALAPPDATA'])/'SoulStride'/('Lessons-'+version+'.txt')).read_text().strip()
        assert re.fullmatch(r'https://d6w0lpuwq0qbh\.cloudfront\.net/preview/v1/[a-f0-9]{64}\.json\?Expires=\d+&Signature=[a-zA-Z0-9_~-]+&Key-Pair-Id=[A-Z0-9]+',link)
        try:
            shell('cmd','connectivity','airplane-mode','disable')
            shell('svc','wifi','enable')
            shell('svc','data','enable')
            for _ in range(12):
                if 'Active default network: none' not in shell('dumpsys','connectivity'):
                    break
                time.sleep(1)
            tap('tab-settings')
            tap('edition')
            tap('edition-url')
            # Strictly matched characters above. No URL in shell history, subprocess arguments or stdout.
            # Pace keyboard events so Android doesn't drop input under emulator load.
            script=''.join("input text '"+link[i:i+22]+"'\nsleep 0.22\n" for i in range(0,len(link),22))
            subprocess.run(['adb','-s',serial,'shell','sh'],input=script.encode(),
                           stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,timeout=120,check=True)
            time.sleep(1)
            if 'mInputShown=true' in shell('dumpsys','input_method'):
                shell('input','keyevent','KEYCODE_BACK')
            field=find('edition-url')[0]
            print('Private input length',len(field.get('text','')),'expected',len(link),flush=True)
            assert len(field.get('text',''))==len(link),'Keyboard dropped input'
            tap('install-lessons')
            for _ in range(8):
                time.sleep(1)
                texts=[n.get('text','') for n in screen()]
                result=next((label for label in ('Lessons updated','Update unavailable','These lessons are already installed') if any(t.startswith(label) for t in texts)),None)
                if result:
                    print('Device:',result,flush=True)
                    break
        finally:
            shell('cmd','connectivity','airplane-mode','enable')
            shell('svc','wifi','disable')
            shell('svc','data','disable')
        launch()
        intact()
        tap('tab-settings')
        n,_=find('edition',True)
        assert version in n.get('content-desc',''),('Check active pack',version,n.get('content-desc'))
        print('Verified active edition',version,'offline',flush=True)
        snap('edition-'+version)
        tap('tab-home')
        snap('home-'+version)

shell('cmd','connectivity','airplane-mode','enable')
shell('svc','wifi','disable')
shell('svc','data','disable')
assert shell('settings','get','global','airplane_mode_on')=='1'
launch()
if args.family:
    intact()
    if args.family=='notify':
        notify()
    if args.family=='editions':
        editions()
    if args.family=='hosted':
        hosted()
    if args.family=='locales':
        locales()
    if args.family=='opening':
        # One completed lesson, English young-adult, no pending step.
        visible('A line on the wall')
        tap('start')
        snap('opening')
        tap('advance')
        tap('choice-one')
        tap('advance')
        tap('choice-hate')
        tap('advance')
        tap('advance')
        find('return-home',True)
        snap('opening-finished')
        launch()
        n,_=find('progress',True)
        assert '50 XP' in n.get('content-desc','') and '2 / ' in n.get('content-desc',''),n.attrib
        snap('two-lessons')
        print('PASS',serial,'two lessons, 50 XP offline',flush=True)
        raise SystemExit(0)
    if args.family=='ahead':
        # English young-adult guest with the original lesson completed.
        tap('tab-learn')
        tap('recent-japji.28')
        tap('advance')
        find('choice-mind',True)
        snap('saved-question')
        tap('back')
        tap('section-40')
        find('lesson-sodar.5',True)
        snap('full-so-dar')
        tap('lesson-sodar.5')
        visible('Read ahead')
        snap('ahead')
        find('open-source',True)
        visible('Guru Arjan Ji')
        snap('ahead-author')
        tap('open-source')
        visible('sg.10.9P2F')
        snap('ahead-source')
        tap('back')
        find('back-to-path',True)
        assert not any(n.get('resource-id','').endswith('advance') for n in screen())
        tap('back-to-path')
        tap('lesson-sodar.4')
        find('open-source',True)
        visible('Guru Ramdas Ji')
        snap('ahead-fourth')
        launch()
        intact()
        tap('start')
        find('choice-mind',True)
        snap('same-question')
        tap('choice-mind')
        tap('advance')
        tap('choice-listen')
        tap('advance')
        tap('advance')
        tap('return-home')
        intact()
    if args.family=='path':
        tap('tab-learn')
        find('recent-japji.28')
        snap('sections')
        tap('section-24')
        find('lesson-japji.28',True)
        snap('original')
        tap('tab-home')
        tap('tab-learn')
        tap('section-32')
        find('lesson-japji.salok',True)
        snap('salok')
        tap('tab-home')
        if 'So Dar' in find('progress',True)[0].get('content-desc',''):
            tap('tab-learn')
            tap('section-40')
            find('lesson-sodar.1',True)
            snap('so-dar')
            tap('tab-home')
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
    if args.onboarded:
        progress,_=find('progress',True)
        if not re.search(r'\b0 XP',progress.get('content-desc','')):
            raise SystemExit('Use --family locales for a completed sample, or --family opening to continue.')
    if not args.onboarded and not args.retry_checkpoint:
        find('lang-en')
        snap('language')
        tap('lang-en')
        for stage in ('child','teen','young','adult'):
            find('stage-'+stage,True)
        snap('stages')
        tap('stage-young')
        tap('course')
    if args.prerequisites:
        tap('tab-learn')
        tap('section-24')
        tap('lesson-japji.28.salute')
        visible('What supports a traveller?')
        visible('When your friend gets the win you wanted')
        snap('prerequisites')
        tap('back')
        tap('tab-home')
    find('start',True)
    if not args.retry_checkpoint:
        snap('en-home')
    tap('start')
    if not args.retry_checkpoint:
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
    # The save is asynchronous. Terminate only once the next question is visible.
    find('choice-listen',True)
    snap('before-stop')
    launch()
    tap('start')
    find('choice-listen',True)
    snap('after-stop')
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
        locales()
print('PASS',serial,'offline',shell('settings','get','global','airplane_mode_on'),flush=True)
