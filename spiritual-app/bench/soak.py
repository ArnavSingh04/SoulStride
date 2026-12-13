"""One-hour local cadence exercise. Lab build and explicit emulator required."""
from pathlib import Path
import argparse,runpy

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--serial',required=True)
    parser.add_argument('--avd',required=True)
    parser.add_argument('--out',type=Path,required=True)
    args=parser.parse_args()
    root=Path(__file__).resolve().parents[1]
    if args.out.resolve().is_relative_to(root.parent):raise ValueError('Keep lab output outside Git')
    if args.out.exists() and any(args.out.iterdir()):raise ValueError('Use an empty folder')
    helpers=runpy.run_path(str(root/'scripts/android-smoke.py'))
    for key in ['TestPhone','APP','time','json','re','label']:globals()[key]=helpers[key]
    p=TestPhone(args.serial,args.out,args.avd)

    def meter():
        for _ in range(5):
            values=p.shell('am','instrument','-w','app.soulstride.metrics/.Sample')
            sample=next((s.split('sample=',1)[1] for s in values.splitlines() if s.startswith('INSTRUMENTATION_RESULT: sample=')),None)
            if sample:
                measured=json.loads(sample)
                assert 'lab-summary' in measured and len(measured['lab-summary'])==5
                return measured
            time.sleep(.5)
        raise AssertionError('No lab metric sample')
    import datetime
    p.audit=True
    p.online(False)
    p.launch('continue')
    p.tap('home-live')
    p.find('lab-summary')
    assert 'Listen' in label(p.find('listen')), 'Download the pinned model on this test AVD first'
    assert p.match(p.screen(),'lab-summary') is not None, 'Lab only'
    assert not any('granted=true' in v for v in p.shell('dumpsys','package',APP).splitlines() if 'android.permission.RECORD_AUDIO:' in v)
    p.tap('listen')
    began=time.monotonic()
    print('Test only',datetime.datetime.now(datetime.timezone.utc).isoformat(),flush=True)
    frames={}
    samples=[]
    time.sleep(5)
    observedLock=False
    last=0
    previous=0
    summary=None
    schedule=[10,90,900,1800,2700,3580]
    for check in range(104):
        elapsed=time.monotonic()-began
        nodes=meter()
        summary=nodes['lab-summary']
        recent=nodes.get('lab-timing') or []
        assert isinstance(summary,list) and len(summary)==5 and all(isinstance(v,int) for v in summary)
        count,hits,total,last,peak=summary
        assert count>=previous and last<=3602000
        assert all(len(r)==6 and all(isinstance(v,(float,int)) for v in r) for r in recent)
        for frame in recent:frames[frame[0]]=frame
        pss=int((re.findall(r'TOTAL PSS:\s*(\d+)',p.shell('dumpsys','meminfo',APP)) or ['0'])[0])
        online=p.shell('settings','get','global','airplane_mode_on')
        assert online=='1'
        done='listen' in nodes
        new={'at':round(time.monotonic()-began,1),'summary':summary,'frames':len(frames),'pss':pss,'finished':done}
        samples.append(new)
        print(json.dumps(new),flush=True)
        (p.out/'soak-summary.json').write_text(json.dumps(samples),encoding='utf8')
        (p.out/'soak-timing.json').write_text(json.dumps(list(frames.values())),encoding='utf8')
        if not observedLock and 'matched-line' in nodes:
            p.capture('soak-first',False)
            observedLock=True
        if schedule and elapsed>=schedule[0]:
            p.capture('soak-'+str(schedule.pop(0)),False)
        if done:
            p.capture('soak-ended',False)
            assert any('Listening ended' in label(n) for n in p.screen())
            break
        if elapsed>3650:raise RuntimeError('One hour stop missing')
        if count==previous and elapsed>90:raise RuntimeError('Decoder appears stalled')
        previous=count
        time.sleep(5 if elapsed<12 else 17 if elapsed>3540 else 46)
    else:raise RuntimeError('No finish')
    print('Test ended',datetime.datetime.now(datetime.timezone.utc).isoformat(),flush=True)
    assert 3590000<=last<=3602000 and count>=3400 and hits>500 and observedLock
    print('Offline one hour cadence passed',flush=True)
