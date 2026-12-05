#!/usr/bin/env python3
"""Build the Chatbot vs Agent soundtrack and Remotion data.

Generates three F5-TTS voices (narrator, chatbot, agent), synthesizes every
SFX and a 92 BPM pulse bed, ducks the bed under speech, and writes a single
48 kHz mix plus public/cva-data.json for the Remotion composition.
"""
from __future__ import annotations

import json
import math
import subprocess
import wave
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
STORY = ROOT / "input" / "chatbot_vs_agent_storyboard.json"
OUT_AUDIO = ROOT / "public" / "audio" / "cva-mix.wav"
OUT_DATA = ROOT / "public" / "cva-data.json"
VOICE_DIR = ROOT / "public" / "cva" / "voice"
SFX_DIR = ROOT / "public" / "cva" / "sfx"
SR = 48_000
FPS = 60

REF = {
    "narrator": (ROOT / "input" / "ref" / "ref_prabowo_voice.wav", "Selamat pagi, salam sejahtera bagi kita sekalian.", 1.0),
    "agent": (ROOT / "input" / "ref" / "ref_prabowo_voice.wav", "Selamat pagi, salam sejahtera bagi kita sekalian.", 1.02),
    "chatbot": (ROOT / "input" / "ref" / "ref_windah_voice.wav", "Eh, guys, gua udah sampai nih di hotel di hari kedua lagi ngerjain beberapa hal, lagi upload-upload video YouTube.", 1.02),
}


def log(msg: str) -> None:
    print(f"[cva] {msg}", flush=True)


def read_wav(path: Path) -> tuple[np.ndarray, int]:
    with wave.open(str(path), "rb") as f:
        channels = f.getnchannels()
        width = f.getsampwidth()
        rate = f.getframerate()
        raw = f.readframes(f.getnframes())
    if width != 2:
        raise RuntimeError(f"{path}: expected 16-bit PCM, got {width * 8}-bit")
    data = np.frombuffer(raw, dtype="<i2").astype(np.float32) / 32768.0
    if channels > 1:
        data = data.reshape(-1, channels).mean(axis=1)
    return data, rate


def write_wav(path: Path, data: np.ndarray, sr: int = SR) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    if data.ndim == 1:
        data = np.stack([data, data], axis=1)
    pcm = np.clip(data, -1.0, 1.0)
    pcm = (pcm * 32767.0).astype("<i2")
    with wave.open(str(path), "wb") as f:
        f.setnchannels(2)
        f.setsampwidth(2)
        f.setframerate(sr)
        f.writeframes(pcm.tobytes())


def trim(data: np.ndarray, sr: int, threshold: float = 0.008) -> np.ndarray:
    idx = np.where(np.abs(data) > threshold)[0]
    if not len(idx):
        return data
    start = max(0, idx[0] - int(0.04 * sr))
    end = min(len(data), idx[-1] + int(0.12 * sr))
    return data[start:end]


def ffmpeg_filter(src: Path, dst: Path, af: str) -> None:
    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-i", str(src), "-af", af, "-ar", str(SR), "-ac", "2", str(dst)],
        check=True,
    )


def generate_voice(index: int, line: dict, f5) -> Path:
    out = VOICE_DIR / f"line_{index:02d}.wav"
    ref, ref_text, speed = REF[line["speaker"]]
    if out.exists() and out.stat().st_size > 1000:
        log(f"reuse {out.name}")
        return out
    out.parent.mkdir(parents=True, exist_ok=True)
    log(f"TTS {index:02d} [{line['speaker']}] {line['tts'][:60]}")
    f5.infer(
        ref_file=str(ref),
        ref_text=ref_text,
        gen_text=line["tts"],
        nfe_step=20,
        speed=speed,
        seed=20261205,
        file_wave=str(out),
        show_info=lambda *a, **k: None,
    )
    return out


def shape_voice(path: Path, speaker: str) -> Path:
    shaped = path.with_name(path.stem + "_shaped.wav")
    if speaker == "chatbot":
        af = "highpass=f=190,acompressor=threshold=0.08:ratio=5:attack=5:release=120,aecho=0.7:0.6:18:0.18,equalizer=f=2600:t=q:w=1.4:g=3"
    elif speaker == "agent":
        af = "highpass=f=90,equalizer=f=3000:t=q:w=1.2:g=2.2,acompressor=threshold=0.12:ratio=3:attack=8:release=180"
    else:
        af = "highpass=f=75,equalizer=f=170:t=q:w=1.0:g=1.8,equalizer=f=3200:t=q:w=1.1:g=1.4,acompressor=threshold=0.12:ratio=2.2:attack=10:release=200"
    ffmpeg_filter(path, shaped, af)
    return shaped


def fit_clip(data: np.ndarray, slot: float) -> np.ndarray:
    dur = len(data) / SR
    if dur <= slot or slot <= 0:
        return data
    tempo = min(1.15, dur / slot)
    tmp = SFX_DIR / "_fit.wav"
    write_wav(tmp, data)
    out = SFX_DIR / "_fit_out.wav"
    ffmpeg_filter(tmp, out, f"atempo={tempo:.4f}")
    result, _ = read_wav(out)
    return result


def envelope(n: int, attack: float = 0.005, release: float = 0.12) -> np.ndarray:
    a = min(n, max(1, int(attack * SR)))
    r = min(n, max(1, int(release * SR)))
    env = np.ones(n, dtype=np.float32)
    env[:a] = np.linspace(0, 1, a)
    env[-r:] *= np.linspace(1, 0, r)
    return env


def tone(freq: float, dur: float, amp: float = 0.5, kind: str = "sine") -> np.ndarray:
    t = np.arange(int(dur * SR), dtype=np.float32) / SR
    if kind == "sine":
        wave_data = np.sin(2 * np.pi * freq * t)
    elif kind == "saw":
        wave_data = 2 * ((t * freq) % 1.0) - 1
    else:
        wave_data = np.sign(np.sin(2 * np.pi * freq * t))
    return (amp * wave_data * envelope(len(t))).astype(np.float32)


def noise_burst(dur: float, amp: float = 0.3) -> np.ndarray:
    n = int(dur * SR)
    return (amp * np.random.default_rng(7).standard_normal(n) * envelope(n)).astype(np.float32)


def add(*parts: np.ndarray) -> np.ndarray:
    n = max(len(p) for p in parts)
    out = np.zeros(n, dtype=np.float32)
    for part in parts:
        out[: len(part)] += part
    return out


def sweep(f0: float, f1: float, dur: float, amp: float = 0.3) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    freq = np.linspace(f0, f1, n)
    phase = 2 * np.pi * np.cumsum(freq) / SR
    return (amp * np.sin(phase) * envelope(n, 0.01, 0.15)).astype(np.float32)


def make_sfx(name: str) -> np.ndarray:
    rng = np.random.default_rng(11)
    if name.startswith("whoosh"):
        n = int(0.42 * SR)
        t = np.arange(n) / SR
        src = rng.standard_normal(n).astype(np.float32)
        # simple one-pole low-pass with a moving cutoff
        out = np.zeros(n, dtype=np.float32)
        cutoff = np.linspace(300, 3200, n)
        alpha = 1 - np.exp(-2 * np.pi * cutoff / SR)
        prev = 0.0
        for i in range(n):
            prev += alpha[i] * (src[i] - prev)
            out[i] = prev
        out *= np.sin(np.pi * np.linspace(0, 1, n)) ** 1.5
        return (0.22 * out).astype(np.float32)
    if name == "impact_hit":
        return add(tone(55, 0.5, 0.65), noise_burst(0.12, 0.22))
    if name == "card_drop":
        return add(tone(110, 0.18, 0.5), tone(220, 0.06, 0.2))
    if name == "tick":
        return tone(1800, 0.035, 0.28, "square")
    if name == "typing_fast":
        out = np.zeros(int(0.55 * SR), dtype=np.float32)
        for i in range(9):
            click = tone(1400 + i * 40, 0.018, 0.22, "square")
            at = int((0.02 + i * 0.055) * SR)
            out[at : at + len(click)] += click[: len(out) - at]
        return out
    if name == "send_pop":
        return tone(760, 0.16, 0.4)
    if name == "flat_blip":
        return np.concatenate([tone(620, 0.09, 0.3), tone(430, 0.12, 0.3)])
    if name == "file_open":
        return add(sweep(400, 1400, 0.22, 0.18), tone(900, 0.04, 0.2))
    if name == "terminal_keys":
        out = np.zeros(int(0.7 * SR), dtype=np.float32)
        for i in range(14):
            click = tone(1600 + (i % 3) * 120, 0.012, 0.2, "square")
            at = int((0.01 + i * 0.045) * SR)
            out[at : at + len(click)] += click[: len(out) - at]
        return out
    if name == "success_chime":
        return np.concatenate([tone(660, 0.16, 0.32), tone(880, 0.16, 0.3), tone(1320, 0.32, 0.28)])
    if name == "power_up":
        return sweep(180, 1200, 0.55, 0.26)
    if name == "plug_in":
        return add(tone(180, 0.08, 0.4), noise_burst(0.04, 0.12))
    if name == "loop_tick":
        return tone(1050, 0.05, 0.26, "square")
    if name == "ui_blip":
        return tone(1250, 0.06, 0.24)
    if name == "error_buzz":
        return add(tone(110, 0.28, 0.3, "saw"), tone(220, 0.28, 0.16, "saw"))
    if name == "card_flip":
        return sweep(900, 300, 0.18, 0.2)
    if name == "score_tick":
        return tone(1650, 0.04, 0.26, "square")
    if name == "riser":
        return sweep(220, 1800, 1.4, 0.2)
    if name == "final_hit":
        return add(tone(48, 0.8, 0.7), noise_burst(0.2, 0.2))
    if name == "room_tone":
        n = int(45 * SR)
        src = rng.standard_normal(n).astype(np.float32)
        out = np.zeros(n, dtype=np.float32)
        alpha = 1 - np.exp(-2 * np.pi * 180 / SR)
        prev = 0.0
        for i in range(n):
            prev += alpha * (src[i] - prev)
            out[i] = prev
        return (0.006 * out).astype(np.float32)
    return np.zeros(int(0.1 * SR), dtype=np.float32)


def make_bgm(duration: float) -> np.ndarray:
    n = int(duration * SR)
    out = np.zeros(n, dtype=np.float32)
    bpm = 92
    beat = 60.0 / bpm
    bar = beat * 4
    # kick on every beat
    t = 0.0
    while t < duration:
        start = int(t * SR)
        kick = tone(52, 0.16, 0.5)
        end = min(n, start + len(kick))
        out[start:end] += kick[: end - start]
        t += beat
    # hat on offbeats
    t = beat / 2
    while t < duration:
        start = int(t * SR)
        hat = noise_burst(0.03, 0.06)
        end = min(n, start + len(hat))
        out[start:end] += hat[: end - start]
        t += beat
    # bass note per bar
    t = 0.0
    bass_notes = [55.0, 65.41, 49.0, 58.27]
    idx = 0
    while t < duration:
        start = int(t * SR)
        note = tone(bass_notes[idx % len(bass_notes)], min(bar * 0.9, 1.6), 0.12)
        end = min(n, start + len(note))
        out[start:end] += note[: end - start]
        idx += 1
        t += bar
    return out


def main() -> None:
    story = json.loads(STORY.read_text())
    duration = float(story["meta"]["durationSeconds"])
    total = int(duration * SR)

    from f5_tts.api import F5TTS

    log("loading F5-TTS")
    f5 = F5TTS(
        model="F5TTS_v1_Base",
        ckpt_file=str(ROOT / "models" / "F5-TTS-INDO-FINETUNE-V2" / "f5_tts_indo_v2.pt"),
        vocab_file=str(ROOT / "models" / "F5-TTS-INDO-FINETUNE-V2" / "vocab.txt"),
        device="cpu",
    )

    voice = np.zeros((total, 2), dtype=np.float32)
    captions = []
    lines = story["lines"]
    for i, line in enumerate(lines):
        raw = generate_voice(i, line, f5)
        shaped = shape_voice(raw, line["speaker"])
        data, _ = read_wav(shaped)
        data = trim(data, SR)
        next_start = lines[i + 1]["start"] if i + 1 < len(lines) else duration
        slot = max(0.4, next_start - line["start"] - 0.08)
        data = fit_clip(data, slot)
        start = int(line["start"] * SR)
        end = min(total, start + len(data))
        voice[start:end, 0] += data[: end - start]
        voice[start:end, 1] += data[: end - start]
        dur = (end - start) / SR
        words = line["text"].split()
        chunk_words = []
        for w, word in enumerate(words):
            ws = line["start"] + dur * w / max(1, len(words))
            we = line["start"] + dur * (w + 1) / max(1, len(words))
            chunk_words.append({"text": word, "startFrame": round(ws * FPS), "endFrame": round(we * FPS)})
        captions.append({
            "startFrame": round(line["start"] * FPS),
            "endFrame": round((line["start"] + dur) * FPS),
            "words": chunk_words,
        })
        log(f"placed {i:02d} at {line['start']:.2f}s ({dur:.2f}s)")

    # SFX cues
    sfx_cues = [
        (0.2, "whoosh_left", -14), (1.6, "whoosh_right", -14), (3.2, "impact_hit", -10),
        (4.4, "card_drop", -16), (5.2, "tick", -18), (6.6, "typing_fast", -18),
        (8.8, "send_pop", -14), (9.8, "flat_blip", -14), (11.2, "file_open", -16),
        (12.4, "terminal_keys", -18), (14.2, "success_chime", -14), (17.4, "power_up", -12),
        (19.0, "plug_in", -14), (19.8, "plug_in", -14), (20.6, "plug_in", -14),
        (23.2, "loop_tick", -16), (25.2, "ui_blip", -16), (26.2, "error_buzz", -14),
        (27.4, "success_chime", -14), (31.2, "card_flip", -16), (33.2, "card_flip", -16),
        (35.2, "score_tick", -14), (36.2, "score_tick", -14), (37.2, "riser", -18),
        (38.6, "impact_hit", -10), (40.4, "success_chime", -14), (41.4, "final_hit", -10),
    ]
    sfx_track = np.zeros((total, 2), dtype=np.float32)
    cache: dict[str, np.ndarray] = {}
    for at, name, gain_db in sfx_cues:
        if name not in cache:
            cache[name] = make_sfx(name)
            write_wav(SFX_DIR / f"{name}.wav", cache[name])
        clip = cache[name]
        amp = 10 ** (gain_db / 20.0)
        start = int(at * SR)
        end = min(total, start + len(clip))
        pan = -0.65 if name == "whoosh_left" else 0.65 if name == "whoosh_right" else 0.0
        left = amp * (1 - max(0, pan))
        right = amp * (1 + min(0, pan))
        sfx_track[start:end, 0] += clip[: end - start] * left
        sfx_track[start:end, 1] += clip[: end - start] * right

    bgm = make_bgm(duration)
    bgm_volume = float(story["meta"].get("bgmVolume", 0.2))
    bgm_track = np.stack([bgm, bgm], axis=1) * bgm_volume

    # Duck the bed under speech, with a 120 ms smoothing window.
    env = np.abs(voice).mean(axis=1)
    win = max(1, int(0.12 * SR))
    csum = np.cumsum(np.concatenate([np.zeros(1, dtype=np.float32), env]))
    smooth = (csum[win:] - csum[:-win]) / win
    env = np.concatenate([np.full(win // 2, smooth[0], dtype=np.float32), smooth, np.full(len(env) - len(smooth) - win // 2, smooth[-1], dtype=np.float32)])[: len(env)]
    duck = np.clip(env / 0.02, 0, 1)
    duck = 1.0 - 0.5 * duck
    bgm_track *= duck[:, None]

    room = make_sfx("room_tone")
    room_track = np.stack([room[:total], room[:total]], axis=1)
    mix = voice + sfx_track + bgm_track + room_track
    peak = float(np.max(np.abs(mix)))
    if peak > 0.98:
        mix *= 0.98 / peak
    write_wav(OUT_AUDIO, mix)

    # Loudness normalize to the social target.
    norm = OUT_AUDIO.with_name("cva-mix-norm.wav")
    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-i", str(OUT_AUDIO), "-af", "loudnorm=I=-14:TP=-1.0:LRA=11", "-ar", str(SR), "-ac", "2", str(norm)],
        check=True,
    )
    norm.replace(OUT_AUDIO)

    data = {
        "fps": FPS,
        "width": int(story["meta"]["width"]),
        "height": int(story["meta"]["height"]),
        "durationInFrames": int(duration * FPS),
        "audio": story["meta"]["audio"],
        "hasLogo": True,
        "captions": {"chunks": captions},
        "scenes": [
            {
                "id": scene["id"],
                "component": scene["component"],
                "startFrame": round(scene["start"] * FPS),
                "endFrame": round(scene["end"] * FPS),
                "cues": {},
                "props": scene["props"],
            }
            for scene in story["scenes"]
        ],
    }
    OUT_DATA.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n")
    log(f"wrote {OUT_AUDIO.relative_to(ROOT)} and {OUT_DATA.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
