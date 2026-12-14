"""Procedural sound design for the kinetic explainer: ambient bed + SFX library + ducked mix."""
import json, subprocess, wave, sys
from pathlib import Path
import numpy as np

SR = 48000
ROOT = Path(__file__).resolve().parent.parent
PUB = ROOT / 'public'
SFX = PUB / 'sfx_kinetic'
SFX.mkdir(exist_ok=True)
rng = np.random.default_rng(7)


def write(name, data):
    d = np.clip(data, -1, 1)
    if d.ndim == 1:
        d = np.stack([d, d], 1)
    pcm = (d * 32767).astype(np.int16)
    with wave.open(str(SFX / f'{name}.wav'), 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(pcm.tobytes())


def env(n, a=0.01, d=0.2, curve=3.0):
    t = np.arange(n) / SR
    att = np.clip(t / max(a, 1e-4), 0, 1)
    dec = np.exp(-t / max(d, 1e-4) * curve)
    return att * dec


def lowpass(x, cutoff):
    a = np.exp(-2 * np.pi * cutoff / SR)
    y = np.empty_like(x); acc = 0.0
    for i, v in enumerate(x):
        acc = (1 - a) * v + a * acc
        y[i] = acc
    return y


def highpass(x, cutoff):
    return x - lowpass(x, cutoff)


def noise(n):
    return rng.normal(0, 1, n)


def make_sfx():
    # whoosh: band-passed noise with moving amplitude
    for i, dur in enumerate([0.18, 0.22, 0.26]):
        n = int(SR * dur); x = noise(n)
        sweep = np.linspace(0.04, 0.3, n)
        y = np.array([0.0] * n)
        acc = 0.0
        for k in range(n):
            a = np.exp(-2 * np.pi * (300 + 2600 * (k / n)) / SR)
            acc = (1 - a) * x[k] + a * acc
            y[k] = x[k] - acc
        write(f'whoosh_{i+1:02d}', y * env(n, 0.02, dur * 0.5) * 0.5)

    # pop: soft sine blip
    for i, f0 in enumerate([190, 220, 165]):
        n = int(SR * 0.16); t = np.arange(n) / SR
        y = np.sin(2 * np.pi * f0 * t) * env(n, 0.004, 0.05) + 0.2 * noise(n) * env(n, 0.002, 0.01)
        write(f'pop_{i+1:02d}', y * 0.55)

    # tink: glass tick
    for i, f0 in enumerate([2400, 3100]):
        n = int(SR * 0.14); t = np.arange(n) / SR
        y = (np.sin(2 * np.pi * f0 * t) + 0.4 * np.sin(2 * np.pi * f0 * 1.7 * t)) * env(n, 0.002, 0.03)
        write(f'tink_{i+1:02d}', y * 0.35)

    # thud: sub hit
    for i, f0 in enumerate([58, 66]):
        n = int(SR * 0.3); t = np.arange(n) / SR
        y = np.sin(2 * np.pi * f0 * t) * env(n, 0.005, 0.09)
        write(f'thud_{i+1:02d}', np.tanh(y * 1.8) * 0.7)

    # riser
    for i, dur in enumerate([0.7, 0.9]):
        n = int(SR * dur); x = noise(n); y = np.zeros(n); acc = 0.0
        for k in range(n):
            a = np.exp(-2 * np.pi * (500 + 4000 * (k / n) ** 2) / SR)
            acc = (1 - a) * x[k] + a * acc
            y[k] = x[k] - acc
        write(f'riser_{i+1:02d}', y * np.linspace(0.05, 0.5, n) * 0.6)

    # chime: two rising notes
    for i, base in enumerate([784, 880]):
        n = int(SR * 0.55); t = np.arange(n) / SR
        y = np.zeros(n)
        for k, mult in enumerate([1, 1.5]):
            start = int(k * 0.12 * SR)
            seg = np.sin(2 * np.pi * base * mult * t[: n - start]) * env(n - start, 0.004, 0.12)
            y[start:] += seg
        write(f'chime_{i+1:02d}', y * 0.32)

    # misc
    n = int(SR * 0.22); t = np.arange(n) / SR
    write('buzz_01', np.sign(np.sin(2 * np.pi * 120 * t)) * env(n, 0.004, 0.06) * 0.18)
    n = int(SR * 0.2); x = noise(n)
    write('sweep_01', highpass(x, 3000) * env(n, 0.01, 0.05) * 0.4)
    n = int(SR * 0.09); t = np.arange(n) / SR
    write('blip_01', np.sin(2 * np.pi * 1500 * t) * env(n, 0.002, 0.02) * 0.3)
    n = int(SR * 0.03)
    write('click_01', noise(n) * env(n, 0.001, 0.006) * 0.35)
    n = int(SR * 0.25); x = noise(n)
    write('lock_01', lowpass(x, 900) * env(n, 0.002, 0.05) * 0.5)
    n = int(SR * 0.35); t = np.arange(n) / SR
    write('impact_01', np.sin(2 * np.pi * 48 * t) * env(n, 0.003, 0.1) * 0.65)


def make_bed(duration):
    bpm = 90.0
    beat = 60 / bpm
    bar = beat * 4
    bars = int(np.ceil(duration / bar)) + 2
    total = int(bars * bar * SR)
    out = np.zeros(total)
    chords = [(110.0, [1, 1.5, 2.0]), (87.31, [1, 1.5, 2.0]), (130.81, [1, 1.5, 2.0]), (98.0, [1, 1.5, 2.0])]
    for b in range(bars):
        root, mults = chords[b % 4]
        start = int(b * bar * SR)
        n = min(int(bar * SR), total - start)
        if n <= 0:
            break
        t = np.arange(n) / SR
        pad = np.zeros(n)
        for m in mults:
            pad += np.sin(2 * np.pi * root * m * t + rng.uniform(0, 6)) * 0.16
            pad += np.sin(2 * np.pi * root * m * 1.003 * t) * 0.12
        pad = lowpass(pad, 900) * np.minimum(1, t / 0.4) * np.exp(-t / (bar * 1.6))
        out[start:start + n] += pad
        # sub
        sub = np.sin(2 * np.pi * (root / 2) * t) * np.minimum(1, t / 0.02) * np.exp(-t / (beat * 0.9))
        out[start:start + n] += sub * 0.22
        # hats + ticks
        for k in range(8):
            hs = start + int(k * beat / 2 * SR)
            hn = int(0.04 * SR)
            if hs + hn < total:
                out[hs:hs + hn] += highpass(noise(hn), 6000) * env(hn, 0.001, 0.008) * (0.05 if k % 2 else 0.08)
    # seamless loop: crossfade last bar into head
    fade = int(bar * SR)
    head = out[:fade].copy()
    out = out[:int(duration * SR)]
    out[:fade] = out[:fade] * np.linspace(0, 1, fade) + head * np.linspace(1, 0, fade)
    return out


def read_wav(path):
    with wave.open(str(path)) as w:
        n = w.getnframes(); ch = w.getnchannels()
        d = np.frombuffer(w.readframes(n), dtype=np.int16).astype(np.float32) / 32768
    if ch == 2:
        d = d.reshape(-1, 2).mean(1)
    return d


def main():
    video = json.loads((PUB / 'video-data.json').read_text())
    fps = video['fps']
    dur = video['durationInFrames'] / fps
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(PUB / 'voiceover.mp3'), '-ac', '1', '-ar', str(SR), '/tmp/vo.wav'], check=True)
    vo = read_wav('/tmp/vo.wav')
    n = int(dur * SR)
    vo = np.pad(vo, (0, max(0, n - len(vo))))[:n]

    make_sfx()
    bed = make_bed(dur)
    bed = np.pad(bed, (0, max(0, n - len(bed))))[:n]

    # voice activity envelope for ducking
    frame_len = int(0.02 * SR)
    rms = np.array([np.sqrt(np.mean(vo[i:i + frame_len] ** 2)) for i in range(0, n, frame_len)])
    act = np.clip(rms / (np.percentile(rms, 95) + 1e-9), 0, 1)
    # attack/release smoothing
    sm = np.zeros_like(act); acc = 0.0
    for i, v in enumerate(act):
        a = 0.25 if v > acc else 0.02
        acc = acc + a * (v - acc); sm[i] = acc
    duck = np.repeat(sm, frame_len)[:n]
    duck_gain = 1 - 0.62 * duck  # ~-8 dB while speaking

    mix = vo * 1.0 + bed * 0.20 * duck_gain

    # SFX schedule from scene timeline
    events = []
    scenes = video['scenes']
    for idx, sc in enumerate(scenes):
        start = sc['startFrame'] / fps
        length = (sc['endFrame'] - sc['startFrame']) / fps
        plan = [
            ('whoosh_0%d' % (idx % 3 + 1), 0.02, -0.35),
            ('pop_0%d' % (idx % 3 + 1), 0.28, 0.2),
            ('tink_0%d' % (idx % 2 + 1), 0.62, 0.35),
            ('sweep_01', 0.46, 0.0),
            ('blip_01', min(0.9, length * 0.4), -0.2),
        ]
        if idx > 0:
            plan.append(('riser_0%d' % (idx % 2 + 1), -0.55, 0.0))
            plan.append(('thud_0%d' % (idx % 2 + 1), 0.0, 0.0))
        for name, off, pan in plan:
            t = start + off
            if 0 <= t < dur:
                events.append({'name': name, 't': round(t, 3), 'pan': pan, 'scene': sc['id']})

    for ev in events:
        d = read_wav(SFX / f"{ev['name']}.wav")
        s = int(ev['t'] * SR)
        if s >= n:
            continue
        seg = d[: n - s]
        l = np.clip(1 - max(0, ev['pan']), 0, 1) ** 0.5
        r = np.clip(1 + min(0, ev['pan']), 0, 1) ** 0.5
        gain = 10 ** (-18 / 20)
        mix[s:s + len(seg)] += seg * gain * l * 0.5 + seg * gain * r * 0.5

    # loudness: measure and normalise to -14 LUFS, limit to -1 dBTP
    tmp = '/tmp/kinetic_pre.wav'
    st = np.stack([mix, mix], 1)
    with wave.open(tmp, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(st, -1, 1) * 32767).astype(np.int16).tobytes())
    out = subprocess.run(['ffmpeg', '-hide_banner', '-i', tmp, '-af', 'loudnorm=I=-14:TP=-1:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    measured = json.loads(out[out.rindex('{'):out.rindex('}') + 1])
    gain_db = -14 - float(measured['input_i'])
    mix = mix * (10 ** (gain_db / 20))
    peak = np.abs(mix).max()
    if peak > 10 ** (-1 / 20):
        mix = np.tanh(mix * 1.05) * (10 ** (-1 / 20)) / max(np.abs(np.tanh(mix * 1.05)).max(), 1e-9)
        # the limiter compresses peaks and lifts integrated loudness; correct it back to target
        for _ in range(2):
            with wave.open(tmp, 'wb') as w:
                w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
                w.writeframes((np.clip(np.stack([mix, mix], 1), -1, 1) * 32767).astype(np.int16).tobytes())
            out = subprocess.run(['ffmpeg', '-hide_banner', '-i', tmp, '-af', 'loudnorm=I=-14:TP=-1:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
            m = json.loads(out[out.rindex('{'):out.rindex('}') + 1])
            delta = -14 - float(m['input_i'])
            if abs(delta) < 0.2:
                break
            mix = mix * (10 ** (delta / 20))
            if np.abs(mix).max() > 10 ** (-1 / 20):
                mix = mix * (10 ** (-1 / 20)) / np.abs(mix).max()
    st = np.stack([mix, mix], 1)
    with wave.open(str(PUB / 'kinetic_mix.wav'), 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(st, -1, 1) * 32767).astype(np.int16).tobytes())
    (PUB / 'kinetic_events.json').write_text(json.dumps({'events': events, 'gain_db': round(gain_db, 2), 'lufs_before': float(measured['input_i'])}, indent=2))
    print(f'mix written: {dur:.2f}s, gain {gain_db:+.2f} dB, events {len(events)}')


if __name__ == '__main__':
    main()
