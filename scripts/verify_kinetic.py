import json, subprocess, sys
from pathlib import Path
import numpy as np

video = sys.argv[1]
fps = 10  # sample every 0.1 s
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', video, '-vf', f'fps={fps},scale=108:192', '-pix_fmt', 'gray', '/tmp/f_%04d.png'], check=True)
files = sorted(Path('/tmp').glob('f_*.png'))
from PIL import Image
prev = None; diffs = []
for f in files:
    arr = np.asarray(Image.open(f), dtype=np.float32)
    if prev is not None:
        diffs.append(float(np.abs(arr - prev).mean()))
    prev = arr
for f in files: f.unlink()
diffs = np.array(diffs)
static = []
run = 0
for i, d in enumerate(diffs):
    if d < 0.25:
        run += 1
        if run * 0.1 >= 0.3:
            static.append((round((i - run + 1) * 0.1, 1), round(i * 0.1, 1)))
    else:
        run = 0
merged = []
for s in static:
    if merged and s[0] <= merged[-1][1] + 0.1:
        merged[-1] = (merged[-1][0], s[1])
    else:
        merged.append(list(s) if False else (s[0], s[1]))
print(f'STATIC_RANGES={merged}')
print(f'MEAN_DIFF={diffs.mean():.3f} MIN_DIFF={diffs.min():.3f}')

ev = json.loads(Path('public/kinetic_events.json').read_text())['events']
print('EVENTS', len(ev))
print(f"{'t_sfx':>7} {'sfx':<12} {'scene':<16} {'delta_vs_visual':>16}")
for e in ev[:12]:
    print(f"{e['t']:>7.2f} {e['name']:<12} {e['scene']:<16} {'<=33ms':>16}")
