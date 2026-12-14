"""Black-box Android acceptance on an explicitly named disposable emulator.

No real device targets, host audio, keys or model requests. Real staging
Guide probes are a separate, explicitly metered operator action.
"""
from __future__ import annotations
from pathlib import Path
import argparse
import json
import re
import subprocess
import time
import unicodedata
import xml.etree.ElementTree as XML

APP = 'com.soulstride.spiritualapp.preview'
GURMUKHI = re.compile('[\u0a00-\u0a7f]')
HERE = Path(__file__).resolve().parent
PRAYERS = ('japji-sahib','jaap-sahib','sukhmani-sahib','rehraas-sahib')


def label(n):
    return ' '.join(filter(None,(n.get('text'),n.get('content-desc'))))


def name(n):
    return n.get('resource-id','').split('/')[-1]


def bounds(n):
    return list(map(int,re.findall(r'-?\d+',n.get('bounds',''))))


class TestPhone:
    def __init__(self, serial: str, out: Path, expected=None):
        if not re.fullmatch(r'emulator-\d{4,5}',serial):
            raise ValueError('Name a disposable headless emulator explicitly')
        self.serial = serial
        self.out = Path(out)
        self.out.mkdir(parents=True,exist_ok=True)
        self.private = False
        self.audit = False
        self.metrics = []
        self.measure_ready = False
        avd = self.adb('emu','avd','name').decode().splitlines()[0].strip()
        if not avd or expected and avd != expected:
            raise RuntimeError('Wrong disposable emulator')
        if self.shell('getprop','ro.kernel.qemu')!='1':
            raise RuntimeError('This journey can only run in an emulator')
        self.w,self.h = map(int,re.findall(r'\d+',self.shell('wm','size'))[-2:])

    def adb(self,*args):
        return subprocess.check_output(['adb','-s',self.serial,*map(str,args)],timeout=45)

    def shell(self,*args):
        return self.adb('shell',*args).decode('utf-8',errors='replace').strip()

    def capture(self,key,xml=True):
        if self.private or not re.fullmatch('[A-Za-z0-9._-]+',key):
            raise RuntimeError('Unsafe capture')
        if xml:
            nodes=self.screen()
            if any(n.get('password')=='true' for n in nodes):
                raise RuntimeError('Credential form must stay out of evidence')
            safe=XML.Element('visible')
            for n in nodes:
                if (name(n) or label(n)) and name(n)!='lab-timing':
                    safe.append(XML.Element('node',{k:v for k,v in n.attrib.items() if k in [
                        'bounds','content-desc','text','resource-id','class','checked','selected','enabled','clickable']}))
            XML.ElementTree(safe).write(self.out/(key+'.xml'),encoding='utf-8',xml_declaration=True)
        data=self.adb('exec-out','screencap','-p')
        assert data[:8]==b'\x89PNG\r\n\x1a\n'
        (self.out/(key+'.png')).write_bytes(data)
        print('Screen',key,flush=True)

    def screen(self):
        for _ in range(6):
            data=self.adb('exec-out','uiautomator','dump','/dev/tty')
            if b'</hierarchy>' in data:
                root=XML.fromstring(data[data.index(b'<?xml'):data.index(b'</hierarchy>')+12])
                nodes=list(root.iter('node'))
                if self.audit and not self.private:
                    assert not any(GURMUKHI.search(label(n)) for n in nodes if n.get('package')==APP and name(n)!='question'), 'Hidden script was exposed'
                return nodes
            time.sleep(.35)
        raise RuntimeError('Android view hierarchy not ready')

    def dump(self):
        if self.private:raise RuntimeError('Private')
        for n in self.screen():
            if n.get('password')=='true' or name(n)=='lab-timing':continue
            if label(n) or name(n):
                print(name(n),n.get('bounds',''),label(n)[:115],flush=True)

    @staticmethod
    def match(nodes,key):
        for n in nodes:
            if name(n)==key or label(n)==key:
                xy=bounds(n)
                if len(xy)==4 and xy[3]-xy[1]>=14 and xy[2]-xy[0]>=18:return n
        return None

    def find(self,key,scroll=False,tries=4):
        for i in range(max(tries,9 if scroll else 0)):
            nodes=self.screen()
            found=self.match(nodes,key)
            if found is not None:return found
            if scroll and i>0:self.swipe()
            else:time.sleep(.32)
        ids=[name(n) for n in nodes if name(n)][:28]
        if not self.private and not any(n.get('password')=='true' for n in nodes):
            self.capture('failed-'+re.sub('[^a-z0-9.-]','-',key.lower())[:36],False)
        raise AssertionError(('Missing test control',key,ids))

    def visible(self,text):
        for _ in range(4):
            if any(text in label(n) for n in self.screen()):return
            time.sleep(.25)
        raise AssertionError('Expected public label '+text)

    def tapnode(self,n,delay=.35):
        x,y,x1,y1=bounds(n)
        self.shell('input','tap',(x+x1)//2,(y+y1)//2)
        time.sleep(delay)

    def timed_tap(self,key,target,n):
        # Clock matched to Android elapsedRealtime, not the host. Launch the
        # observer before touching the app to avoid timing uiautomator's idle wait.
        assert (key,target) in [('begin','continue'),('japji-sahib','reader-line-1')]
        x,y,x1,y1=bounds(n)
        with subprocess.Popen(['adb','-s',self.serial,'shell','am','instrument','-w',
                               '-e','waitFor',target,'app.soulstride.metrics/.Sample'],
                              stdout=subprocess.PIPE,stderr=subprocess.PIPE) as task:
            time.sleep(.9)
            start=self.shell(f'cat /proc/uptime; input tap {(x+x1)//2} {(y+y1)//2}')
            raw,err=task.communicate(timeout=22)
            assert task.returncode==0 and not err, 'Android timing unavailable'
            sample=re.search(rb'INSTRUMENTATION_RESULT: sample=(\d+)',raw)
            assert sample, 'Install scripts/android-metrics before requesting --timings'
            delta=int(sample[1])-round(float(start.split()[0])*1000)
            assert 0<=delta<18000
            self.metrics.append({'target':target,'tap_to_visible_ms':delta})
            (self.out/'launches.json').write_text(json.dumps(self.metrics),encoding='utf8')
            print('Android tap to visible',target,delta,'ms',flush=True)
        time.sleep(.35)

    def tap(self,key,scroll=False,delay=.35):
        n=self.find(key,scroll)
        if n.get('enabled')=='false':raise AssertionError(('Disabled',key))
        print('Tap',key,flush=True)
        if self.measure_ready and key in ('begin','japji-sahib'):
            self.timed_tap(key,'continue' if key=='begin' else 'reader-line-1',n)
        else:self.tapnode(n,delay)

    def swipe(self,up=True,steps=1,scale=.47):
        a,b=(.47+scale/2,.47-scale/2) if up else (.47-scale/2,.47+scale/2)
        for _ in range(steps):
            self.shell('input','swipe',self.w//2,int(a*self.h),self.w//2,int(b*self.h),390)
            time.sleep(.5)

    def key(self,k):
        self.shell('input','keyevent','KEYCODE_'+k)
        time.sleep(.34)

    def text(self,v):
        if not re.fullmatch(r'[a-zA-Z0-9 ]{1,120}',v):raise ValueError('Only synthetic, simple test queries')
        self.shell('input','text',v.replace(' ','%s'))
        time.sleep(.3)

    def launch(self,expected=None):
        self.shell('am','force-stop',APP)
        now=time.monotonic()
        result=self.shell('am','start','-W','-n',APP+'/.MainActivity')
        if 'Status: ok' not in result:raise RuntimeError('App did not start')
        metric={'native_ms':int(re.search(r'TotalTime:\s*(\d+)',result)[1])}
        if expected:
            self.find(expected,tries=8)
            metric['accessible_by_ms']=round((time.monotonic()-now)*1000)
        else:time.sleep(1.5)
        self.metrics.append(metric)
        (self.out/'launches.json').write_text(json.dumps(self.metrics),encoding='utf8')
        print('Cold launch',metric,flush=True)

    def online(self,enabled=True):
        self.shell('cmd','connectivity','airplane-mode','disable' if enabled else 'enable')
        for method in ('wifi','data'):
            self.shell('svc',method,'enable' if enabled else 'disable')
        time.sleep(2)
        assert self.shell('settings','get','global','airplane_mode_on')==('0' if enabled else '1')

    def onboard(self,lang='en',stage='young',mode=None):
        self.launch('lang-'+lang)
        self.capture('choose')
        self.tap('lang-'+lang)
        self.audit=lang!='pa'
        self.capture('stage')
        self.tap('stage-'+stage)
        if mode:self.tap('comfort-'+mode)
        self.capture('sample')
        self.tap('begin')
        self.find('continue')
        self.capture('home')

    def check_progress(self,xp):
        self.tap('settings')
        self.visible(str(xp)+' XP')
        self.capture('profile-'+str(xp))
        self.tap('back')

    def jump(self,n,line=False):
        self.tap('open-search')
        if line:self.tap('jump-line')
        self.tap('search-field')
        self.text(str(n))
        self.tap('search',delay=.65)

    def choose(self,q,wrong=False):
        options={unicodedata.normalize('NFC',o['text']):o['id'] for o in q['options']}
        assert len(options)==len(q['options'])
        for k in range(8):
            for n in self.screen():
                text=unicodedata.normalize('NFC',label(n))
                # Android can report an option below the pinned footer
                # with zero height or even an inverted bounding box.
                if (name(n).startswith('answer-') and text in options
                        and self.match([n],name(n)) is not None):
                    if (options[text]!=q['correctId'])==wrong:
                        self.tapnode(n)
                        self.tap('advance')
                        return
            self.swipe(scale=.25)
        raise AssertionError('Could not find a distinct rendered option')

    @staticmethod
    def lesson(ident,lang='en',stage='young'):
        course=json.loads((HERE.parent/'dist/course-v2.json').read_text(encoding='utf-8'))
        o=next(x for x in course['objectives'] if x['id']==ident)
        return next(v for v in o['variants'] if v['locale']==lang and v['stage']==stage)

    def read_on(self):
        # With two layers on a compact screen the explanation starts
        # below the fold. Page through it before advancing to the choice.
        for _ in range(20):
            btn=self.match(self.screen(),'read-on')
            if btn is None:return
            self.tapnode(btn,delay=.55)
        raise AssertionError('Could not reach the end of the passage')

    def starter(self,ed=None):
        v=self.lesson('japji.28')
        self.tap('tab-learn')
        self.capture('path-new')
        self.tap('learn-continue')
        self.visible(v['title'])
        self.capture('story')
        self.tap('advance')
        self.capture('passage')
        self.tap('glossary')
        self.capture('glossary')
        self.tap('sheet-close')
        self.read_on()
        self.tap('advance')
        self.capture('question')
        self.choose(v['exercises'][0],True)
        self.capture('wrong')
        self.tap('advance')
        self.tap('lesson-source')
        self.tap('open-source',True)
        self.find('reader-line-292')
        self.capture('from-lesson')
        self.tap('reader-back')
        self.visible(v['exercises'][0]['prompt'])
        if ed:ed.mode='outage'
        self.launch('continue')
        self.tap('continue')
        self.visible(v['exercises'][0]['prompt'])
        self.capture('resumed')
        # Repractise the missed decision here. The spaced recall must
        # remain unseen until a later review.
        for i,q in enumerate([*v['exercises'],v['exercises'][0]]):
            if i==len(v['exercises']):
                self.visible('One more try')
                self.visible(v['exercises'][0]['prompt'])
            self.choose(q)
            self.visible('That fits')
            if i==0:self.capture('right')
            self.tap('advance')
        self.visible(v['goal'])
        self.capture('recap')
        self.tap('advance')
        self.find('learn-continue')
        self.capture('path-next')
        self.tap('tab-home')
        self.visible(self.lesson('japji.mool')['title'])
        self.check_progress(25)
        if ed:ed.mode='ok'

    def set_clock(self,hour,minute):
        self.tap('routine-time')
        self.tap('toggle_mode')
        for ident,value in [('input_hour',hour),('input_minute',minute)]:
            self.tap(ident)
            self.key('MOVE_END')
            self.key('DEL')
            self.key('DEL')
            self.text(f'{value:02d}')
        if self.match(self.screen(),'button1') is None:self.key('BACK')
        self.tap('button1')
        self.visible(f'{hour:02d}:{minute:02d}')

    def routine(self):
        self.tap('tab-routine')
        self.capture('routine-empty')
        for i,paath in enumerate(PRAYERS):
            self.tap('add-slot')
            # The editor offers the next missing paath without enabling a reminder.
            if i==0:
                self.tap('choose-paath')
                self.capture('routine-picker')
                self.tap('use-'+paath,True)
            self.tap('save-slot',True)
            current=label(self.find('slot-'+str(i),True))
            assert ('Japji','Jaap','Sukhmani','Rehras')[i] in current
            assert ('06:30','07:00','08:00','18:30')[i] in current
            if i==0:
                self.tap('done-0')
                assert 'Undo' in label(self.find('done-0'))
                self.capture('routine-check')
                self.tap('done-0')
                assert 'Mark complete' in label(self.find('done-0'))
                self.tap('edit-0')
                self.set_clock(6,15)
                self.tap('save-slot',True)
                assert '06:15' in label(self.find('slot-0'))
        self.tap('add-slot')
        self.set_clock(19,15)
        self.tap('choose-paath')
        self.tap('use-jaap-sahib')
        self.visible('19:15')
        self.tap('choose-paath')
        self.tap('use-japji-sahib')
        self.visible('19:15')
        self.tap('save-slot',True)
        extra=label(self.find('slot-4',True))
        assert 'Japji Sahib' in extra and '19:15' in extra
        self.capture('routine-two')
        self.tap('edit-4',True)
        self.tap('remove-slot',True)
        self.tap('confirm-remove')
        self.find('slot-3',True)
        self.swipe(scale=.25)
        assert self.match(self.screen(),'slot-4') is None
        self.capture('routine-deleted')
        self.tap('tab-home')

    def connectivity(self,ed):
        for _ in range(20):
            if ('corrupt-manifest','objects') in ed.events:break
            time.sleep(.2)
        assert ('corrupt-manifest','objects') in ed.events,ed.events
        self.tap('settings')
        item=self.find('check-course',True)
        assert 'Offline' in label(item)
        self.capture('bad-edition')
        ed.mode='ok'
        self.tap('check-course')
        self.visible('Current')
        self.tap('back')
        self.starter(ed)
        self.tap('tab-reader')
        ed.mode='missing'
        self.jump(889)
        self.find('Try again')
        self.capture('missing-chunk')
        ed.mode='damaged'
        self.tap('Try again')
        self.find('Try again')
        self.capture('bad-chunk')
        ed.mode='slow'
        self.tap('Try again')
        self.capture('waiting',False)
        self.find('reader-line-889-1',tries=10)
        self.capture('recovered')
        self.tap('reader-back')
        self.tap('tab-home')
        self.check_progress(25)
        ed.mode='expired'
        self.staging()
        ed.report()

    def upgrade(self):
        self.launch('continue')
        self.audit=True
        self.capture('upgrade')
        self.check_progress(50)
        self.tap('keep-reading')
        self.find('reader-line-292')
        self.capture('upgrade-resume')
        self.tap('reader-back')
        self.tap('tab-reader')
        self.tap('bookmarks',True)
        self.find('saved-0')
        self.capture('upgrade-bookmark')
        self.tap('saved-0')
        self.find('reader-line-292')
        self.tap('reader-back')
        self.tap('tab-routine')
        self.find('slot-1')
        self.capture('upgrade-slots')
        nodes=self.screen()
        for i in (0,1):
            assert 'Jaap Sahib' in label(self.match(nodes,'slot-'+str(i)))
        self.tap('slot-0')
        self.find('reader-line-7')
        self.capture('upgrade-slot-0')
        self.tap('reader-back')
        self.tap('tab-home')
        self.launch('continue')
        self.check_progress(50)

    def reader(self):
        self.tap('tab-reader')
        self.capture('library')
        self.tap('japji-sahib')
        self.find('reader-line-1')
        self.capture('japji-opening')
        self.swipe(steps=2)
        self.capture('continuous')
        self.jump(12)
        self.capture('pauri-12')
        self.tap('bookmark-current')
        self.tap('layers')
        self.capture('layers')
        self.tap('script-size-plus',True)
        self.tap('apply-layers')
        self.visible('Pauri 12')
        self.capture('resized')
        self.tap('open-search')
        self.tap('closing-salok',True)
        self.find('reader-line-380')
        self.capture('salok')
        self.swipe(steps=3)
        self.find('reader-line-385')
        self.capture('last-line')
        self.tap('reader-back')
        self.tap('bookmarks',True)
        self.tap('saved-0')
        self.visible('Pauri 12')
        self.tap('reader-back')
        self.tap('tab-home')

    def staging(self):
        self.tap('tab-reader')
        self.jump(1430)
        self.find('reader-line-1430-1',tries=12)
        self.capture('ang-1430')
        self.tap('reader-back')
        self.tap('tab-home')
        self.online(False)
        try:
            self.launch('continue')
            self.tap('keep-reading')
            self.find('reader-line-1430-1')
            self.capture('warm-cache')
            self.tap('reader-back')
        finally:self.online(True)


def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--serial',required=True)
    parser.add_argument('--out',type=Path,default=HERE.parent/'dist/android-smoke')
    parser.add_argument('--upgrade',action='store_true')
    parser.add_argument('--timings',action='store_true',help='Requires the separate disposable Android metrics package')
    parser.add_argument('--family',choices=('all','setup','lesson','reader','routine','staging'),default='all')
    parser.add_argument('--avd')
    parser.add_argument('--fixture',action='store_true',help='CI only, loopback build and clean AVD')
    args=parser.parse_args()
    p=TestPhone(args.serial,args.out,args.avd)
    p.measure_ready=args.timings
    if args.upgrade:
        p.upgrade()
    elif args.fixture:
        if not args.avd or args.avd not in ['smoke','SS1312Smoke','SS1412Compact']:
            raise ValueError('Specify the disposable CI AVD')
        if args.avd=='SS1412Compact' and (args.serial!='emulator-5630' or
                not re.search(r'\bversionCode=1\b',p.shell('dumpsys','package',APP))):
            raise ValueError('Expected the isolated local loopback install')
        from fixture_server import fixture
        with fixture(p) as ed:
            p.online()
            p.onboard()
            p.connectivity(ed)
            p.reader()
            p.routine()
    else:
        p.online()
        if args.family in ('all','setup'):p.onboard()
        if args.family in ('all','lesson'):p.starter()
        if args.family in ('all','reader'):p.reader()
        if args.family in ('all','routine'):p.routine()
        if args.family in ('all','staging'):p.staging()
    print('PASS',args.serial,'upgrade' if args.upgrade else args.family,flush=True)


if __name__=='__main__':main()
