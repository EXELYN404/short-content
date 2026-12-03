#!/usr/bin/env bash
# One-command production pipeline: TTS -> procedural SFX -> mix -> Remotion render.
set -euo pipefail
cd "$(dirname "$0")"

SLUG="${SLUG:-exelyn_role_prompting_motion}"
SCRIPT="${SCRIPT:-input/role_prompting_script.txt}"
STORYBOARD="${STORYBOARD:-input/role_prompting_storyboard.json}"
BROWSER_EXECUTABLE="${BROWSER_EXECUTABLE:-/usr/bin/chromium}"
CONCURRENCY="${CONCURRENCY:-4}"
TTS_PYTHON="${TTS_PYTHON:-.venv-tts/bin/python}"
CRF="${CRF:-18}"

for bin in python3 ffmpeg ffprobe node npx; do
  if ! command -v "$bin" >/dev/null 2>&1; then
    echo "ERROR: '$bin' is required but not installed." >&2
    exit 1
  fi
done

mkdir -p output public/audio public/sfx

if [ ! -x "$TTS_PYTHON" ]; then
  echo "ERROR: $TTS_PYTHON not found. Run: uv venv --python 3.11 .venv-tts && uv pip install --python .venv-tts/bin/python -r requirements-tts.txt" >&2
  exit 1
fi

echo "==> [1/4] Generating F5-TTS voiceover + Whisper word timestamps"
AUDIO_ARGS=""
if [ "${F5_REUSE:-0}" = "1" ]; then AUDIO_ARGS="--reuse"; fi
"$TTS_PYTHON" scripts/generate_audio.py --script "$SCRIPT" --storyboard "$STORYBOARD" $AUDIO_ARGS

echo "==> [2/4] Synthesizing SFX + ambient bed"
python3 scripts/generate_sfx.py

echo "==> [3/4] Mixing narration, BGM and SFX"
python3 scripts/mix_audio.py

echo "==> [4/4] Rendering 1080x1920 @ 60fps -> output/${SLUG}.mp4"
npx remotion render src/index.ts ExelynAIAgent "output/${SLUG}.mp4" \
  --browser-executable="$BROWSER_EXECUTABLE" \
  --concurrency="$CONCURRENCY" \
  --codec=h264 \
  --crf="$CRF" \
  --overwrite

echo
echo "DONE: output/${SLUG}.mp4"
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,duration \
  -of default=noprint_wrappers=1 "output/${SLUG}.mp4"
ffprobe -v error -select_streams a:0 -show_entries stream=codec_name,sample_rate,channels \
  -of default=noprint_wrappers=1 "output/${SLUG}.mp4"
