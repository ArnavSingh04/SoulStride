"""Same CTC graph and window cadence as the Android listener, desktop CPU.

Reads only the hash-pinned licensed inputs from an operator folder and writes
[endMs, cue, cpuMs] lines to stdout for a pipe. The caller reduces each cue to
a matching skeleton in memory. Nothing is written to disk here.
"""
import argparse, json, sys, time
from pathlib import Path
from align_eval import audio, checked
from probe import collapse, MODEL_SHA, VOCAB_SHA


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('folder', type=Path)
    p.add_argument('--window', type=int, default=4)
    p.add_argument('--hop', type=int, default=1)
    p.add_argument('--reverse', action='store_true', help='Derived negative: the recording reversed in time')
    args = p.parse_args()
    import numpy as np
    import onnxruntime as ort
    pcm = audio(args.folder)
    vocab = json.loads(checked(args.folder / 'vocab.json', VOCAB_SHA))
    config = ort.SessionOptions()
    config.intra_op_num_threads = 2
    config.inter_op_num_threads = 1
    config.graph_optimization_level = ort.GraphOptimizationLevel.ORT_ENABLE_BASIC
    model = ort.InferenceSession(checked(args.folder / 'model.onnx', MODEL_SHA), sess_options=config,
                                 providers=['CPUExecutionProvider'])
    values = np.frombuffer(pcm, dtype='<i2').astype(np.float32) / 32768.
    if args.reverse:
        values = values[::-1].copy()
    out = sys.stdout
    for t in range(args.window, len(values) // 16000 + 1, args.hop):
        window = values[(t - args.window) * 16000:t * 16000]
        cue, ms = '', 0
        # Same energy gate as Recognizer.kt over the final second.
        if np.sum(window[-16000:] ** 2) >= .035:
            start = time.perf_counter()
            logits, length = model.run(['log_probs', 'out_len'], {
                'audio': window[None, :], 'audio_len': np.array([len(window)], dtype=np.int64)})
            cue = collapse(logits[0, :int(length[0])].argmax(-1).tolist(), vocab)
            ms = round(1000 * (time.perf_counter() - start))
        out.write(json.dumps([1000 * t, cue, ms], ensure_ascii=False) + '\n')
        out.flush()


if __name__ == '__main__':
    main()
