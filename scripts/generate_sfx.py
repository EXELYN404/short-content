#!/usr/bin/env python3
"""Procedurally synthesize every SFX and the dark ambient bed.

No external audio assets are required: the whole soundtrack is generated with
numpy, so a fresh clone can always render the video.
"""
from __future__ import annotations

import json
import wave
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
SR = 48_000
SFX_DIR = ROOT / "public" / "sfx"
BGM_PATH = ROOT / "public" / "audio" / "bgm.wav"


def log(message: str) -> None:
    print(f"[sfx] {message}", flush=True)


def write_wav(path: Path, data: np.ndarray) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    peak = float(np.max(np.abs(data))) or 1.0
    if peak > 1.0:
        data = data / peak
    pcm = np.clip(data, -1.0, 1.0)
    pcm = (pcm * 32767.0).astype("<i2")
    with wave.open(str(path), "wb") as handle:
        handle.setnchannels(2)
        handle.setsampwidth(2)
        handle.setframerate(SR)
        handle.writeframes(pcm.tobytes())
    log(f"wrote {path.relative_to(ROOT)} ({data.shape[0] / SR:.2f}s)")


def stereo(signal: np.ndarray, width: float = 0.0, delay_ms: float = 0.0) -> np.ndarray:
    left = signal.copy()
    right = signal.copy()
    if delay_ms > 0:
        samples = int(SR * delay_ms / 1000)
        right = np.concatenate([np.zeros(samples), signal[:-samples]])
    if width > 0:
        mid = 0.5 * (left + right)
        left = mid + (left - mid) * (1 + width)
        right = mid + (right - mid) * (1 + width)
    return np.stack([left, right], axis=1)


def normalize(signal: np.ndarray, peak: float = 0.9) -> np.ndarray:
    current = float(np.max(np.abs(signal))) or 1.0
    return signal / current * peak


def lowpass_fft(signal: np.ndarray, cutoff: float, order: int = 2) -> np.ndarray:
    spectrum = np.fft.rfft(signal)
    freqs = np.fft.rfftfreq(len(signal), 1 / SR)
    response = 1.0 / np.sqrt(1.0 + (freqs / cutoff) ** (2 * order))
    return np.fft.irfft(spectrum * response, n=len(signal))


def bass_impact() -> np.ndarray:
    duration = 1.25
    t = np.arange(int(SR * duration)) / SR
    freq = 34 + 96 * np.exp(-5.2 * t)
    phase = 2 * np.pi * np.cumsum(freq) / SR
    body = np.sin(phase) * np.exp(-3.4 * t)
    sub = np.sin(2 * np.pi * 44 * t) * np.exp(-2.4 * t) * 0.55
    rng = np.random.default_rng(7)
    click = lowpass_fft(rng.standard_normal(len(t)), 1800) * np.exp(-38 * t) * 0.35
    signal = normalize(body * 0.8 + sub + click, 0.92)
    return stereo(signal, width=0.25, delay_ms=5)


def brand_whoosh() -> np.ndarray:
    duration = 1.45
    t = np.arange(int(SR * duration)) / SR
    rng = np.random.default_rng(11)
    noise = rng.standard_normal(len(t))
    band = lowpass_fft(noise, 2600, 1) - lowpass_fft(noise, 380, 1)
    envelope = np.sin(np.pi * np.clip(t / duration, 0, 1)) ** 2.2
    sweep_freq = 160 + 820 * (t / duration) ** 1.6
    sweep = np.sin(2 * np.pi * np.cumsum(sweep_freq) / SR) * 0.18
    signal = normalize((band * 0.7 + sweep) * envelope, 0.85)
    left = signal * np.linspace(1.1, 0.35, len(t))
    right = signal * np.linspace(0.35, 1.1, len(t))
    return np.stack([left, right], axis=1)


def ui_pop() -> np.ndarray:
    duration = 0.3
    t = np.arange(int(SR * duration)) / SR
    freq = 620 + 980 * np.exp(-26 * t)
    tone = np.sin(2 * np.pi * np.cumsum(freq) / SR) * np.exp(-15 * t)
    sparkle = np.sin(2 * np.pi * 2100 * t) * np.exp(-42 * t) * 0.35
    signal = normalize(tone + sparkle, 0.82)
    return stereo(signal, width=0.35, delay_ms=3)


def typing_fast() -> np.ndarray:
    duration = 1.65
    length = int(SR * duration)
    out = np.zeros(length)
    rng = np.random.default_rng(23)
    cursor = 0.02
    while cursor < duration - 0.05:
        start = int(cursor * SR)
        click_len = int(0.012 * SR)
        burst = rng.standard_normal(click_len) * np.exp(-np.linspace(0, 9, click_len))
        ping = np.sin(2 * np.pi * rng.uniform(1450, 2300) * np.arange(click_len) / SR) * 0.45
        chunk = normalize(burst * 0.8 + ping, 0.65)
        end = min(length, start + click_len)
        out[start:end] += chunk[: end - start]
        cursor += float(rng.uniform(0.045, 0.085))
    out = lowpass_fft(out, 5200, 1)
    out = normalize(out, 0.7)
    left = out.copy()
    right = np.concatenate([np.zeros(11), out[:-11]])
    return np.stack([left, right], axis=1)


def success_chime() -> np.ndarray:
    duration = 1.75
    t = np.arange(int(SR * duration)) / SR
    notes = [(0.0, 880.0), (0.11, 1108.73), (0.22, 1318.51), (0.36, 1760.0)]
    signal = np.zeros(len(t))
    for start, freq in notes:
        local = t - start
        env = np.where(local >= 0, np.exp(-2.6 * np.maximum(local, 0)), 0.0)
        tone = (
            np.sin(2 * np.pi * freq * local)
            + 0.32 * np.sin(2 * np.pi * freq * 2 * local)
            + 0.12 * np.sin(2 * np.pi * freq * 3 * local)
        )
        signal += tone * env
    signal = normalize(signal, 0.72)
    return stereo(signal, width=0.4, delay_ms=7)


def glitch_error_soft() -> np.ndarray:
    duration = 0.58
    t = np.arange(int(SR * duration)) / SR
    rng = np.random.default_rng(41)
    noise = rng.standard_normal(len(t))
    band = lowpass_fft(noise, 3400, 1) - lowpass_fft(noise, 900, 1)
    envelope = np.exp(-9 * t) * (0.55 + 0.45 * np.sign(np.sin(2 * np.pi * 23 * t)))
    bit = np.round(band * 6) / 6
    freq = 240 * np.exp(-3.2 * t) + 70
    square = np.sign(np.sin(2 * np.pi * np.cumsum(freq) / SR)) * 0.22
    blip = np.sin(2 * np.pi * 1500 * t) * np.exp(-34 * t) * 0.3
    signal = normalize((bit * 0.7 + square + blip) * envelope, 0.62)
    return stereo(signal, width=0.3, delay_ms=2)


def card_snap(index: int) -> np.ndarray:
    duration = 0.24
    t = np.arange(int(SR * duration)) / SR
    rng = np.random.default_rng(50 + index)
    click = rng.standard_normal(len(t)) * np.exp(-70 * t)
    click = lowpass_fft(click, 4800, 1)
    freq = 170 + index * 58
    body = np.sin(2 * np.pi * freq * t) * np.exp(-28 * t)
    metal = np.sin(2 * np.pi * freq * 2.37 * t) * np.exp(-38 * t) * 0.35
    signal = normalize(click * 0.75 + body * 0.8 + metal, 0.7)
    return stereo(signal, width=0.22, delay_ms=3 + index)


def ambient_bed(duration: float) -> np.ndarray:
    """Slow lo-fi tech bed: chord pad + soft arpeggio + light pulse."""
    length = int(SR * duration)
    t = np.arange(length) / SR
    rng = np.random.default_rng(31)

    chords = [
        (110.00, 164.81, 220.00, 261.63),  # Am
        (87.31, 130.81, 174.61, 220.00),   # F
        (130.81, 164.81, 196.00, 261.63),  # C
        (98.00, 146.83, 196.00, 246.94),   # G
    ]
    bar = 4.0
    left = np.zeros(length)
    right = np.zeros(length)

    for start in np.arange(0, duration + bar, bar):
        chord = chords[int(start / bar) % len(chords)]
        idx = int(start * SR)
        count = min(int((bar + 0.9) * SR), length - idx)
        if count <= 0:
            continue
        local = np.arange(count) / SR
        env = np.minimum(local / 0.7, 1.0) * np.minimum((bar + 0.9 - local) / 0.9, 1.0)
        env = np.clip(env, 0, 1) ** 1.2
        for v, freq in enumerate(chord):
            amp = 0.16 / (1 + v * 0.35)
            detune = 1 + 0.002 * np.sin(2 * np.pi * 0.07 * local + v)
            left[idx:idx + count] += amp * env * np.sin(2 * np.pi * freq * local)
            right[idx:idx + count] += amp * env * np.sin(2 * np.pi * freq * detune * local + 0.6)

        for step in range(int(bar / 0.5)):
            off = int((start + step * 0.5) * SR)
            if off >= length:
                break
            pluck_f = chord[(step + 1) % len(chord)] * 2
            n = min(int(0.42 * SR), length - off)
            lt = np.arange(n) / SR
            pluck = np.sin(2 * np.pi * pluck_f * lt) * np.exp(-9 * lt) * 0.055
            left[off:off + n] += pluck
            right[off:off + n] += pluck * 0.86

    for start in np.arange(0.9, duration, 2.0):
        idx = int(start * SR)
        n = min(int(0.5 * SR), length - idx)
        lt = np.arange(n) / SR
        kick = np.sin(2 * np.pi * (52 - 18 * lt) * lt) * np.exp(-6 * lt) * 0.13
        left[idx:idx + n] += kick
        right[idx:idx + n] += kick

    for start in np.arange(0.65, duration, 1.0):
        idx = int(start * SR)
        n = min(int(0.09 * SR), length - idx)
        hat = rng.standard_normal(n) * np.exp(-28 * np.arange(n) / SR) * 0.05
        hat = lowpass_fft(hat, 9000, 1)
        left[idx:idx + n] += hat
        right[idx:idx + n] += hat * 0.8

    noise = lowpass_fft(rng.standard_normal(length), 300, 2) * 0.03
    left += noise
    right += np.concatenate([np.zeros(300), noise[:-300]])

    fade_in = np.clip(t / 2.0, 0, 1) ** 1.4
    fade_out = np.clip((duration - t) / 2.4, 0, 1) ** 1.3
    signal = np.stack([left, right], axis=1) * (fade_in * fade_out)[:, None]
    peak = float(np.max(np.abs(signal))) or 1.0
    return signal / peak * 0.62



def transition_whoosh() -> np.ndarray:
    length = int(SR * 0.55)
    t = np.arange(length) / SR
    rng = np.random.default_rng(77)
    noise = rng.standard_normal(length)
    sweep = np.sin(2 * np.pi * (400 + 1400 * t / 0.55) * t)
    out = (noise * 0.5 + sweep * 0.25) * np.exp(-3.4 * t) * (1 - np.exp(-26 * t))
    out = lowpass_fft(out, 7000, 1)
    return normalize(stereo(out, width=0.6), 0.75)


def ui_tick() -> np.ndarray:
    length = int(SR * 0.06)
    t = np.arange(length) / SR
    out = np.sin(2 * np.pi * 1900 * t) * np.exp(-60 * t) * 0.6
    return normalize(stereo(out, width=0.2), 0.6)


def riser_short() -> np.ndarray:
    length = int(SR * 0.9)
    t = np.arange(length) / SR
    rng = np.random.default_rng(91)
    tone = np.sin(2 * np.pi * (280 + 900 * (t / 0.9) ** 1.6) * t)
    noise = lowpass_fft(rng.standard_normal(length), 4200, 1) * 0.35
    env = (t / 0.9) ** 1.8
    out = (tone * 0.3 + noise) * env
    return normalize(stereo(out, width=0.5), 0.7)


def sub_drop() -> np.ndarray:
    length = int(SR * 0.8)
    t = np.arange(length) / SR
    out = np.sin(2 * np.pi * (85 - 45 * t / 0.8) * t) * np.exp(-3.2 * t)
    return normalize(stereo(out, width=0.1), 0.8)


def paper_slide() -> np.ndarray:
    length = int(SR * 0.35)
    t = np.arange(length) / SR
    rng = np.random.default_rng(55)
    out = lowpass_fft(rng.standard_normal(length), 5200, 1) * np.exp(-7 * t)
    out *= (1 - np.exp(-30 * t))
    return normalize(stereo(out, width=0.7), 0.5)

def main() -> None:
    SFX_DIR.mkdir(parents=True, exist_ok=True)
    generators = {
        "bass_impact_soft.wav": bass_impact,
        "brand_whoosh.wav": brand_whoosh,
        "ui_pop.wav": ui_pop,
        "typing_fast.wav": typing_fast,
        "success_chime.wav": success_chime,
        "glitch_error_soft.wav": glitch_error_soft,
        "card_snap_1.wav": lambda: card_snap(1),
        "card_snap_2.wav": lambda: card_snap(2),
        "card_snap_3.wav": lambda: card_snap(3),
        "transition_whoosh.wav": transition_whoosh,
        "ui_tick.wav": ui_tick,
        "riser_short.wav": riser_short,
        "sub_drop.wav": sub_drop,
        "paper_slide.wav": paper_slide,
    }
    for name, generator in generators.items():
        write_wav(SFX_DIR / name, generator())

    timeline_path = ROOT / "public" / "timeline.json"
    duration = 60.0
    if timeline_path.exists():
        duration = float(json.loads(timeline_path.read_text(encoding="utf-8"))["totalDuration"])
    write_wav(BGM_PATH, ambient_bed(duration + 0.4))


if __name__ == "__main__":
    main()
