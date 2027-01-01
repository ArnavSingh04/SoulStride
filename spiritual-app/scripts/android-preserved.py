"""Guest-only navigation checks after android-ang473.py returns Home.
Does not open account setup, send a question, start audio, set a reminder
or change any preference. Use --launch if starting from a different tab.
"""
from pathlib import Path
import argparse
import hashlib
import importlib.util
import json
import re
import time

HERE=Path(__file__).resolve().parent
spec=importlib.util.spec_from_file_location('smoke',HERE/'android-smoke.py')
smoke=importlib.util.module_from_spec(spec)
spec.loader.exec_module(smoke)
name, label, APP=smoke.name,smoke.label,smoke.APP


class Preview(smoke.TestPhone):
    def __init__(self,args):
        super().__init__('emulator-5580',args.out,'SSUpgrade120')
        pkg=self.shell('dumpsys','package',APP)
        assert re.search(rf'\bversionCode={args.build}\b',pkg)
        self.allowed={'tab-home','tab-guide','tab-routine','add-slot','cancel-slot','home-live','correct-live'}
        self.report={'versionCode':args.build,'captures':{},'presses':[],'recordAudioBefore':self.mic()}
        self.last=[]
    def mic(self):
        return self.shell('cmd','appops','get',APP,'RECORD_AUDIO')
    def check(self,*required,scroll=False):
        for i in range(8):
            nodes=self.screen()
            assert not any(n.get('password')=='true' or name(n)=='clear-chat' or
                n.get('package','').endswith('permissioncontroller') for n in nodes)
            self.last=[n for n in nodes if n.get('package')==APP]
            if all(self.match(self.last,key) is not None for key in required):
                return
            if scroll and i>0 and self.last:
                self.swipe(scale=.21)
            else:time.sleep(.35)
        raise AssertionError(('Missing',required,[name(n) for n in self.last if name(n)]))
    def press(self,key):
        assert key in self.allowed
        n=self.match(self.last,key)
        if n is None:
            self.check(key,scroll=key in {'home-live','correct-live'})
            n=self.match(self.last,key)
        assert n.get('enabled')!='false'
        print('Tap',key,flush=True)
        self.report['presses'].append(key)
        self.tapnode(n)
        self.last=[]
    def record(self,key):
        self.capture(key,False)
        self.report['captures'][key]={'screenSha256':hashlib.sha256((self.out/(key+'.png')).read_bytes()).hexdigest(),
            'ids':sorted(set(name(n) for n in self.last if name(n)))}
        self.persist()
    def persist(self):
        (self.out/'preserved.json').write_text(json.dumps(self.report,indent=2,ensure_ascii=False)+'\n','utf-8')
    def run(self,launch):
        if launch:self.launch('tab-home')
        self.check('tab-home','tab-guide','keep-reading')
        bookmark=label(self.match(self.last,'keep-reading'))
        self.press('tab-guide')
        self.check('guide-settings','allow-cloud','guide-read')
        assert self.match(self.last,'tab-guide').get('selected')=='true'
        self.record('guide-offline')
        self.press('tab-routine')
        self.check('tab-routine','add-slot')
        assert self.match(self.last,'tab-routine').get('selected')=='true'
        slots=lambda:[(name(n),label(n)) for n in self.last if re.fullmatch(r'(?:slot|done)-\d+|first-paath',name(n))]
        before=slots()
        self.record('routine')
        self.press('add-slot')
        self.check('choose-paath','routine-time','cancel-slot','save-slot')
        self.record('routine-editor')
        self.press('cancel-slot')
        self.check('tab-routine','add-slot')
        assert slots()==before
        self.report['routineUnchanged']=True
        self.press('tab-home')
        self.check('home-live',scroll=True)
        self.press('home-live')
        self.check('listen','correct-live',scroll=True)
        assert self.match(self.last,'stop-live') is None
        assert 'Find a line by hand' in label(self.match(self.last,'correct-live'))
        self.record('follow-live-idle')
        self.press('correct-live')
        self.check('search-field','search','initials')
        self.record('follow-live-manual')
        self.key('BACK')
        self.check('correct-live','listen')
        self.key('BACK')
        self.check('tab-home','keep-reading')
        assert bookmark==label(self.match(self.last,'keep-reading'))
        self.report['recordAudioAfter']=self.mic()
        assert self.report['recordAudioAfter']==self.report['recordAudioBefore']
        self.report['homeRestored']=True
        self.persist()
        print('Verified offline Guide, Routine editor cancel, Follow Live manual lookup, Home and unchanged audio operation.',flush=True)

if __name__=='__main__':
    args=argparse.ArgumentParser()
    args.add_argument('--build',type=int,required=True)
    args.add_argument('--out',type=Path,required=True)
    args.add_argument('--launch',action='store_true')
    opts=args.parse_args()
    Preview(opts).run(opts.launch)
