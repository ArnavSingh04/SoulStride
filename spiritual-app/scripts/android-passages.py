"""Headless acceptance on the disposable Preview 125 upgrade AVD only.
py -3.12 -B scripts/android-passages.py before|upgrade|journey|restart|dump OUT BUILD
Does not install, uninstall, clear storage, enter credentials or access members.
"""
from pathlib import Path
import importlib.util,sys,time,json,re
spec=importlib.util.spec_from_file_location('smoke',Path(__file__).with_name('android-smoke.py'))
smoke=importlib.util.module_from_spec(spec)
spec.loader.exec_module(smoke)
APP,name,label,bounds=smoke.APP,smoke.name,smoke.label,smoke.bounds

class Upgrade(smoke.TestPhone):
    def __init__(self,out,build):
        super().__init__('emulator-5580',out,'SSUpgrade120')
        package=self.shell('dumpsys','package',APP)
        assert re.search(r'\bversionCode='+build+r'\b',package)
        self.meta=self.out/'proof.json'
        self.proof=json.loads(self.meta.read_text('utf8')) if self.meta.exists() else {}
        self.build=build
    cached = None
    def shell(self,*args):
        if args[0] in ('input','am'):self.cached=None
        return super().shell(*args)
    def screen(self):
        if self.cached and time.monotonic()-self.cached[0] < 1.8:
            return self.cached[1]
        nodes=super().screen()
        self.cached=(time.monotonic(),nodes)
        return nodes
    def save(self):
        self.meta.write_text(json.dumps(self.proof,indent=2,ensure_ascii=False),'utf8')
    def shot(self,key,expect):
        self.find(expect,tries=8)
        self.capture(key)
    def main(self):
        self.launch('continue')
        self.shot('home-'+self.build,'keep-reading')
        nodes=self.screen()
        keys=['continue','keep-reading','today']
        return [label(self.match(nodes,k)) for k in keys]
    def before(self):
        assert self.build=='125'
        self.proof['home']=self.main()
        self.tap('settings')
        self.shot('125-settings','reading-settings')
        self.proof['xp']=next(re.search(r'(\d+)(?: Story)? XP',label(n))[1] for n in self.screen() if re.search(r'(\d+)(?: Story)? XP',label(n)))
        self.tap('back')
        self.tap('keep-reading')
        mark=self.find('bookmark-current')
        if 'Remove' not in label(mark):
            self.tapnode(mark)
        assert 'Remove' in label(self.find('bookmark-current'))
        self.shot('125-bookmark','bookmark-current')
        self.tap('layers')
        self.tap('pronounce-roman',True)
        for key,want in [('meaning',True),('translation',False)]:
            node=self.find(key,True)
            assert node.get('checkable')=='true'
            if (node.get('checked')=='true')!=want:self.tapnode(node)
            assert (self.find(key).get('checked')=='true')==want
        self.tap('apply-layers',True)
        self.shot('125-roman','bookmark-current')
        self.cached=None
        self.tap('reader-back')
        self.tap('tab-learn')
        self.shot('125-list','learn-continue')
        assert any('3 of 301' in label(n) for n in self.screen())
        self.proof['story']=label(self.find('learn-continue'))
        self.tap('tab-home')
        self.save()
    def upgrade(self):
        assert self.main()==self.proof['home'],'Changed Home'
        self.tap('tab-learn')
        self.shot('upgrade-list','learn-view')
        assert 'List' in label(self.find('learn-view'))
        assert '3 / 301' in label(self.find('learn-continue'))
        self.tap('mode-passages')
        self.shot('passages-list','surprise')
        assert 'List' in label(self.find('learn-view'))
        self.tap('learn-view')
        self.tap('view-tree')
        self.shot('passages-tree','journey')
    def journey(self):
        self.tap('choose-study')
        self.tap('path-search')
        self.text('Pauri 8')
        self.shot('suniai-search','found-0')
        assert 'Suniai' in label(self.find('found-0'))
        self.tap('found-0')
        self.shot('suniai-start','passage-reader')
        for i in range(15):
            rows=[n for n in self.screen() if name(n).startswith('reader-line-')]
            assert not any(smoke.GURMUKHI.search(label(n)) for n in rows)
            assert not any(re.search(r'[अ-ह]',label(n)) or 'Translation. ' in label(n) for n in rows)
            assert any('Meaning. ' in label(n) for n in rows)
            if rows and name(rows[0]).startswith('reader-line-3-'):break
            self.swipe(scale=.45)
        assert rows and name(rows[0]).startswith('reader-line-3-')
        self.proof['suniai']=name(rows[0])
        self.save()
        self.shot('suniai-ang3','passage-back')
        self.tap('passage-reader')
        self.shot('suniai-context','reader-back')
        self.tap('reader-back')
        self.tap('passage-back')
        self.find('found-0')
        self.tap('sheet-close')
        self.tap('learn-view')
        self.tap('view-path')
        self.shot('passages-path','learn-continue')
        self.tap('learn-continue')
        self.shot('suniai-resumed','passage-back')
        self.find(self.proof['suniai'])
        self.tap('passage-back')
        self.tap('surprise')
        self.shot('random','passage-back')
        for i in range(22):
            n=self.match(self.screen(),'passage-complete')
            if n is not None and bounds(n)[3]-bounds(n)[1]>70:break
            self.swipe(scale=.53)
        self.tap('passage-complete')
        self.shot('random-read','passage-return')
        self.tap('passage-return')
        self.proof['read']=label(self.find('learn-continue'))
        assert '1 / 5471' in self.proof['read'],self.proof['read']
        self.save()
    def restart(self):
        self.launch('continue')
        self.shot('home-restart','keep-reading')
        assert label(self.find('keep-reading'))==self.proof['home'][1]
        assert label(self.find('today'))==self.proof['home'][2]
        self.tap('tab-learn')
        assert label(self.find('learn-continue'))==self.proof['read']
        assert 'Path' in label(self.find('learn-view'))
        self.tap('learn-continue')
        self.shot('restart-suniai',self.proof['suniai'])
        self.tap('passage-back')
        self.tap('mode-stories')
        self.shot('return-stories','learn-continue')
        assert '3 / 301' in label(self.find('learn-continue'))
        self.tap('tab-home')
        assert self.main()==self.proof['home']
        self.tap('keep-reading')
        assert 'Remove' in label(self.find('bookmark-current'))
        self.tap('reader-back')
        self.tap('settings')
        self.shot('settings-progress','reading-settings')
        assert any(self.proof['xp']+' Story XP' in label(n) for n in self.screen())
        self.tap('back')
        self.save()

if __name__=='__main__':
    phase,out,build=sys.argv[1:]
    assert phase in ['before','upgrade','journey','restart','dump']
    phone=Upgrade(Path(out),build)
    getattr(phone,phase)()
    print(phase,'passed',flush=True)
