"""Optional desktop smoke. Fetch three pinned public inputs in memory only."""
import argparse
import hashlib
import json
import math
import statistics
import subprocess
import time
import urllib.request
from baselines import PILOT_SHA, pilot, ranked

# Hari Singh, JapjiSahib.ogg (2006), CC BY-SA 3.0. Internal 16 kHz mono evaluation.
# https://commons.wikimedia.org/wiki/File:JapjiSahib.ogg
AUDIO = 'https://upload.wikimedia.org/wikipedia/commons/f/f8/JapjiSahib.ogg'
AUDIO_SHA = '0a471a0ef98d6c3e2bbea5368ebca2cb3665eb83727a34a985defd829a0ce1bb'
# Karanbir Singh's MIT IndicConformer CTC weights and vocabulary.
REV = '5fd2e89e3a43d31f47b0fb55fdce5ed50a91283f'
BASE = 'https://huggingface.co/karansea/indicconformer-stt-pa-ctc-shabad-preview/resolve/' + REV + '/'
MODEL_SHA = '5f9e41d867dee2883796e290eef85abc11cbd32fe0f10c1f763a638d824634f9'
VOCAB_SHA = '1e50a56595c6b2471b02152419d86f1e6275cfbe8ec4241cc6856730a6d00ea9'


def get(url, digest, size):
    req = urllib.request.Request(url, headers={'User-Agent': 'SoulStride/1.0 (https://github.com/ArnavSingh04/SoulStride)'})
    with urllib.request.urlopen(req, timeout=90) as stream:
        raw = stream.read(size + 1)
    if len(raw) != size or hashlib.sha256(raw).hexdigest() != digest:
        raise ValueError('Unexpected asset length or digest')
    return raw


def collapse(indices, vocab):
    tokens = [vocab[n] for i, n in enumerate(indices)
              if n != 256 and (not i or indices[i - 1] != n)]
    return ''.join(tokens).replace('\u2581', ' ').strip()


def run():
    import numpy as np
    import onnxruntime as ort
    rows = pilot()
    data = get(AUDIO, AUDIO_SHA, 7373528)
    raw = subprocess.run(
        ['ffmpeg', '-v', 'error', '-i', 'pipe:0', '-ac', '1', '-ar', '16000', '-f', 's16le', 'pipe:1'],
        input=data, capture_output=True, check=True
    ).stdout
    pcm = np.frombuffer(raw, dtype='<i2').astype(np.float32) / 32768.
    vocab = json.loads(get(BASE + 'edge-vocab.json', VOCAB_SHA, 2658))
    config = ort.SessionOptions()
    config.intra_op_num_threads = 2
    config.inter_op_num_threads = 1
    session = ort.InferenceSession(get(BASE + 'model.int8.onnx', MODEL_SHA, 184311219),
                                   sess_options=config, providers=['CPUExecutionProvider'])
    samples, timings = [], []
    for t in range(1, 31):
        audio = pcm[max(0, t - 4) * 16000:t * 16000]
        start = time.perf_counter()
        logits, length = session.run(['log_probs', 'out_len'], {
            'audio': audio[None, :], 'audio_len': np.array([len(audio)], dtype=np.int64)
        })
        cue = collapse(logits[0, :int(length[0])].argmax(-1).tolist(), vocab)
        ms = round(1000 * (time.perf_counter() - start))
        if t >= 4:
            timings.append(ms)
        # Keep the acoustic hypothesis private. No quote is built from it.
        samples.append(dict(endSec=t, cpuMs=ms, topTwo=ranked(rows, cue)[:2]))
    print(json.dumps(dict(
        audioSha256=AUDIO_SHA, modelRevision=REV, pilotSha256=PILOT_SHA,
        runtime=ort.__version__, numpy=np.__version__, fullWindows=len(timings),
        p50Ms=statistics.median(timings), p95Ms=sorted(timings)[math.ceil(.95 * len(timings)) - 1],
        samples=samples
    )))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--fetch', action='store_true', required=True,
                        help='Download approximately 192 MB of public data into RAM')
    parser.parse_args()
    run()
