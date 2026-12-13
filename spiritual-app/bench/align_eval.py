"""Local development check, same CTC graph and current phone matcher.

Only reads hash-pinned licensed inputs from an operator folder. Only
occurrence indices and numeric metrics leave the evaluation pipeline.
"""
import argparse,hashlib,json
from pathlib import Path
from subprocess import run,PIPE,DEVNULL
from probe import collapse,AUDIO_SHA,MODEL_SHA,VOCAB_SHA
from android_score import first_cycle

ROOT=Path(__file__).resolve().parents[1]

def checked(path,digest):
    data=path.read_bytes()
    if hashlib.sha256(data).hexdigest()!=digest:raise ValueError('Unrecognised licensed input')
    return data

def audio(folder):
    return run(['ffmpeg','-nostdin','-v','error','-i','pipe:0','-ac','1','-ar','16000','-f','s16le','pipe:1'],
               input=checked(folder/'jp.ogg',AUDIO_SHA),stdout=PIPE,stderr=DEVNULL,check=True).stdout

def challenge(pcm):
    # Held-back continuation, a pause, a return to the opening and a skip.
    segment=lambda a,b:pcm[a*32000:b*32000]
    return segment(90,180)+bytes(8*32000)+segment(0,36)+segment(0,18)+segment(58,88)+bytes(8*32000)

def infer(pcm,folder,other):
    import numpy as np
    import onnxruntime as ort
    vocab=json.loads(checked(folder/'vocab.json',VOCAB_SHA))
    config=ort.SessionOptions()
    config.intra_op_num_threads=2
    config.inter_op_num_threads=1
    config.graph_optimization_level=ort.GraphOptimizationLevel.ORT_ENABLE_BASIC
    model=ort.InferenceSession(checked(folder/'model.onnx',MODEL_SHA),sess_options=config,providers=['CPUExecutionProvider'])
    values=np.frombuffer(pcm,dtype='<i2').astype(np.float32)/32768.
    observations=[]
    for t in range(4,len(pcm)//32000+1):
        window=values[(t-4)*16000:t*16000]
        cue=''
        if np.sum(window[-16000:]**2)>=.035:
            logits,length=model.run(['log_probs','out_len'],{'audio':window[None,:],'audio_len':np.array([len(window)],dtype=np.int64)})
            cue=collapse(logits[0,:int(length[0])].argmax(-1).tolist(),vocab)
        observations.append(json.dumps([1000*t,cue],ensure_ascii=False))
    cmd=['node','--import','tsx','bench/align-eval.ts']
    if other:cmd.append('--other-prayers')
    result=run(cmd,cwd=ROOT,input=('\n'.join(observations)+'\n').encode('utf8'),stdout=PIPE,stderr=DEVNULL,check=True)
    rows=[json.loads(line) for line in result.stdout.splitlines()]
    if len(rows)!=len(observations) or not all(isinstance(r,list) and all(type(x)==int for x in r) for r in rows):
        raise ValueError('Invalid numeric metrics')
    return rows

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('folder',type=Path)
    p.add_argument('--out',type=Path,required=True)
    p.add_argument('--other-prayers',action='store_true')
    p.add_argument('--mode',choices=['development','challenge','lab'],default='development')
    args=p.parse_args()
    if args.out.resolve().is_relative_to(ROOT.parent) or args.out.exists():raise ValueError('Fresh path outside Git required')
    pcm=audio(args.folder)
    if args.mode=='development':test=pcm[:90*32000]
    else:test=challenge(pcm)
    if args.mode=='lab':
        if args.out.name!='evaluation.pcm':raise ValueError('Fixture name')
        args.out.parent.mkdir(exist_ok=True,parents=True)
        with args.out.open('xb') as f:f.write(test)
        print('Licensed development fixture, bytes',len(test),hashlib.sha256(test).hexdigest())
        return
    rows=infer(test,args.folder,args.other_prayers)
    with args.out.open('x',encoding='utf8') as f:json.dump(rows,f)
    print('Numeric windows',len(rows))
    if args.mode=='development':print(json.dumps(first_cycle([r[:6] for r in rows]),indent=2))
    if args.other_prayers:
        print('Suggestions against other selected prayers + whole family', [sum(r[i]>=0 for r in rows) for i in range(6,10)])

if __name__=='__main__':main()
