# Audio production rules

These rules exist because long F5-TTS calls split text into internal batches,
crossfade the seams, and make words overlap or rush. Apply them to every new
EXELYN video.

## 1. One assembled master, generated in sentence groups

The deliverable is still one continuous `public/voiceover.mp3`. Generate it in
**sentence-group chunks** of at most ~190 characters so every F5 call stays
inside one internal batch. Never generate per word or per scene.

`scripts/generate_audio.py` does this automatically when `audioMode` is
`master`:

```json
"meta": {
  "audioMode": "master",
  "ttsScript": "input/<video>_tts.txt"
}
```

The display script stays in `input/<video>_script.txt`; the spoken script can
use phonetic spellings such as `websait`, `brif`, `Ekselin Ei` while the
display text remains `website`, `brief`, `EXELYN AI`.

## 2. Use a clean reference voice

Use the clean formal male reference from the model card
(`input/ref/ref_prabowo_voice.wav`). Noisy vlog references make F5 imitate a
casual, mumbly delivery and unstable tempo.

## 3. Join chunks with fixed pauses

Join chunks with a 0.22 s silence (`F5_MASTER_GAP`). Do not crossfade speech
chunks; a crossfade is what makes two words sound stacked. Each chunk gets a
10–15 ms fade at its edges only.

## 4. Never trim word tails

Do not compress silences inside the master. F5 word tails are soft; an RMS
gate cuts them and makes the next word sound early. If a pause is too long,
shorten the sentence or add punctuation in the script instead.

## 5. One global speed

Use one speed for the whole take (`F5_SPEED`, typically 0.96–1.02). Do not
stretch or compress individual scenes.

## 6. Align captions on the display script

Whisper alignment runs on the final master voiceover against the **display
script**, not the phonetic TTS text. Scene cut points come from the resulting
timestamps. The video follows the audio.

## 7. Validate before rendering

- Render a 20–30 s sample MP3 first and get approval before the full take.
- No silence gap longer than 1.1 s inside a sentence (natural comma/list breaths are fine).
- No overlapping words and no audible seam at chunk boundaries.
- The last word ends at least 0.7 s before the video ends.
- `ffprobe` confirms the intended duration and sample rate.
- Listen to the intro, every topic transition, and the CTA once with headphones.

Run `python3 scripts/check_audio.py` before rendering.
