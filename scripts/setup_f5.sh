#!/usr/bin/env bash
# Download the Indonesian F5-TTS checkpoint and prepare a 24 kHz reference voice.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
MODEL_DIR="$ROOT/models/F5-TTS-INDO-FINETUNE-V2"
REF_DIR="$ROOT/input/ref"
BASE="https://huggingface.co/Eempostor/F5-TTS-INDO-FINETUNE-V2/resolve/main"

mkdir -p "$MODEL_DIR" "$REF_DIR"

if [ ! -f "$MODEL_DIR/f5_tts_indo_v2.pt" ]; then
  echo "Downloading F5-TTS Indonesian checkpoint (1.3 GB)..."
  curl -L --fail --retry 3 -o "$MODEL_DIR/f5_tts_indo_v2.pt" "$BASE/f5_tts_indo_v2.pt"
fi
if [ ! -f "$MODEL_DIR/vocab.txt" ]; then
  curl -L --fail -o "$MODEL_DIR/vocab.txt" "$BASE/vocab.txt"
fi
if [ ! -f "$REF_DIR/ref_windah.mp3" ]; then
  curl -L --fail -o "$REF_DIR/ref_windah.mp3" "$BASE/ref_windah.mp3"
fi
if [ ! -f "$REF_DIR/ref_prabowo.mp3" ]; then
  curl -L --fail -o "$REF_DIR/ref_prabowo.mp3" "$BASE/ref_prabowo.mp3"
fi

# Clean formal male reference from the model card; denoise and normalize to 24 kHz.
for name in windah prabowo; do
  ffmpeg -y -v error -i "$REF_DIR/ref_${name}.mp3" \
    -af "highpass=f=80,afftdn=nf=-25,acompressor=threshold=0.12:ratio=2:attack=10:release=200,alimiter=limit=0.95,loudnorm=I=-18:TP=-2:LRA=7" \
    -ar 24000 -ac 1 "$REF_DIR/ref_${name}_voice.wav"
done
cp "$REF_DIR/ref_windah_voice.wav" "$REF_DIR/ref_voice.wav"

echo "Ready: $MODEL_DIR/f5_tts_indo_v2.pt"
echo "References: $REF_DIR/ref_prabowo_voice.wav (default), $REF_DIR/ref_windah_voice.wav"
