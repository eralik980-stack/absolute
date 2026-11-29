"""Voice-over for the BoviID film with Silero TTS (open model, runs locally).

python make_vo.py [speaker]   ->  voiceover_<speaker>.wav / .mp3
"""
import re
import subprocess
import sys
from pathlib import Path

import torch

HERE = Path(__file__).parent
SPEAKER = sys.argv[1] if len(sys.argv) > 1 else "aidar"
SR = 48000

text = (HERE.parents[1] / "docs" / "voiceover.txt").read_text(encoding="utf-8")
SAY = {"BoviID": "Бови-ай-ди", "Excel": "Эксель", "ИНЖ": "И-эн-жэ", "«": "", "»": ""}
for k, v in SAY.items():
    text = text.replace(k, v)

model = torch.package.PackageImporter(str(HERE / "v4_ru.pt")).load_pickle("tts_models", "model")
model.to("cpu")

chunks = []
# [pause] -> a longer gap; any other [tag] -> start of a new phrase with a short gap
for part in re.split(r"(\[[^\]]+\])", text):
    part = part.strip()
    if not part:
        continue
    if part.startswith("["):
        chunks.append(torch.zeros(int(SR * (0.7 if part == "[pause]" else 0.25))))
        continue
    for sent in re.split(r"(?<=[.?!])\s+", part):
        if sent.strip():
            audio = model.apply_tts(text=sent.strip(), speaker=SPEAKER, sample_rate=SR, put_accent=True, put_yo=True)
            chunks += [audio, torch.zeros(int(SR * 0.3))]

wav = torch.cat(chunks).numpy()
import wave

out = HERE / f"voiceover_{SPEAKER}.wav"
with wave.open(str(out), "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((wav.clip(-1, 1) * 32767).astype("int16").tobytes())
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(out), "-b:a", "192k", str(out.with_suffix(".mp3"))], check=True)
print(f"{out.with_suffix('.mp3').name}: {len(wav) / SR:.1f} s")
