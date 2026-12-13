"""Read-only gate for signed v2 previews. Suppress all APK tool output."""
from pathlib import Path
from hashlib import sha256
from subprocess import run,PIPE
import argparse,json,os,re,zipfile
from collections import Counter

ROOT=Path(__file__).resolve().parents[1]
PRIVATE=Path(os.environ.get('LOCALAPPDATA',''))/'SoulStride'
PACKAGE='com.soulstride.spiritualapp.preview'
CERT='d559166e86694c8224e5f557aee32206aa98211cb4226d08186cb0f542d9f3da'

def require(value,reason):
    if not value:raise ValueError(reason)

def output(*args):
    p=run(args,stdout=PIPE,stderr=PIPE,timeout=90,creationflags=0x08000000 if os.name=='nt' else 0)
    require(p.returncode==0,'Failed Android tool verification')
    return p.stdout.decode('utf8',errors='replace')

def check(apk,build,lab=False):
    require(build>108 and apk.is_file(),'Missing versioned preview')
    try:
        origin=(PRIVATE/'rail'/'origin').read_text(encoding='utf-8-sig').strip()
        require(re.fullmatch(r'https://[a-z0-9]+\.execute-api\.ap-southeast-2\.amazonaws\.com',origin),'Staging origin')
        data=(ROOT/'dist/v2/manifest.json').read_bytes()
        seed=json.loads((ROOT/'dist/v2/seed.json').read_text(encoding='utf8'))
        digest=sha256(data).hexdigest()
        require(seed['digest']==digest and seed['manifest']==json.loads(data),'Inconsistent content seed')
    except Exception:
        raise ValueError('Build the pinned edition and verify the protected staging origin') from None
    sig=output('apksigner.bat','verify','--verbose','--print-certs',str(apk))
    require(re.findall(r'certificate SHA-256 digest: ([a-f0-9]{64})',sig)==[CERT],'Unexpected signer')
    badging=output('aapt.exe','dump','badging',str(apk))
    require(badging.startswith(f"package: name='{PACKAGE}' versionCode='{build}' versionName='2.0.0'"),'Package or build mismatch')
    require("sdkVersion:'24'" in badging and "targetSdkVersion:'36'" in badging,'Android range')
    manifest=output('aapt.exe','dump','xmltree',str(apk),'AndroidManifest.xml')
    require('android.permission.RECORD_AUDIO' in manifest and 'android.permission.POST_NOTIFICATIONS' in manifest,'Missing permissions')
    require(not re.search(r'android:(?:debuggable|testOnly|usesCleartextTraffic|allowBackup).*0xffffffff|android:networkSecurityConfig|android.permission.(?:SYSTEM_ALERT_WINDOW|READ_EXTERNAL_STORAGE|WRITE_EXTERNAL_STORAGE|CAMERA|FOREGROUND_SERVICE_MICROPHONE)',manifest),'Unexpected permissions or build flags')
    with zipfile.ZipFile(apk) as z:
        require(z.testzip() is None,'APK checksum')
        entries=z.infolist()
        require(len(set(z.namelist()))==len(entries),'Duplicate APK entries')
        bundle=z.read('assets/index.android.bundle')
        require(origin.encode() in bundle and digest.encode() in bundle,'Wrong origin or edition in bytecode')
        require(b'127.0.0.1:18948' not in bundle and not any('fixture_network' in n for n in z.namelist()),'Loopback client')
        require(not any(n.lower().endswith(('.ogg','.wav','.onnx','.p12','.jks','.dpapi')) for n in z.namelist()),'Unexpected payload')
        require([n for n in z.namelist() if n.endswith('.pcm')]==(['assets/evaluation.pcm'] if lab else []),'Wrong audio source')
        abis=sorted({n.split('/')[1] for n in z.namelist() if n.startswith('lib/') and n.endswith('.so')})
        require(abis in [['arm64-v8a'],['arm64-v8a','x86_64']],'Unsupported ABI')
        for abi in abis:require('lib/'+abi+'/libonnxruntime.so' in z.namelist(),'Missing offline runtime')
        for n in [n for n in z.namelist() if re.fullmatch(r'classes\d*\.dex',n)]:
            if not lab:require(b'evaluation.pcm' not in z.read(n),'Lab decoder in release build')
        if not lab:require(any(b'Landroid/media/AudioRecord;' in z.read(n) for n in z.namelist() if re.fullmatch(r'classes\d*\.dex',n)),'No Android audio input')
        groups=Counter()
        for f in entries:
            key='native' if f.filename.startswith('lib/') else 'js' if f.filename.endswith('.bundle') else 'assets' if f.filename.startswith('assets/') else 'other'
            groups[key+'_raw']+=f.file_size
            groups[key+'_stored']+=f.compress_size
    return dict(build=build,package=PACKAGE,cert=CERT,bytes=apk.stat().st_size,sha256=sha256(apk.read_bytes()).hexdigest(),
                course=seed['manifest']['version'],edition=digest,abis=abis,lab=lab,**groups)

if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('build',type=int)
    p.add_argument('--apk',type=Path)
    p.add_argument('--lab',action='store_true')
    args=p.parse_args()
    file=PRIVATE/('SoulStride-'+str(args.build)+('-LAB' if args.lab else '')+'.apk')
    print(json.dumps(check(args.apk or file,args.build,args.lab)))
