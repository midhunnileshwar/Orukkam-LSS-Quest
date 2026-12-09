"""Build small Indian English MP3s for the published Listen buttons."""
import hashlib
import json
from pathlib import Path
import subprocess
import sys
import tempfile
from urllib.request import urlretrieve
import wave

from piper import PiperVoice, SynthesisConfig

# NavGurukul Foundation, Indian English Piper voice. Only recordings ship to learners.
MODEL_REPO = 'https://huggingface.co/navgurukul-ai-labs/text-to-speech-en-IN-piper'
REVISION = '19eeb5adc69494c31f8d28337734e752962406f2'
MODEL = 'en_IN-dataset=spicor-english-base=ljspeech-epochs=1089.onnx'

prompts = json.loads(Path(sys.argv[1]).read_text())
out = Path('public/narration')
out.mkdir(parents=True, exist_ok=True)
manifest = {text: hashlib.sha256(text.encode()).hexdigest()[:24] for text in prompts}
with tempfile.TemporaryDirectory() as work:
    root = Path(work)
    voice = None
    for text, key in manifest.items():
        clip = out / f'{key}.mp3'
        if clip.exists() and clip.stat().st_size > 0:
            continue
        if voice is None:
            for suffix in ('', '.json'):
                urlretrieve(f'{MODEL_REPO}/resolve/{REVISION}/{MODEL}{suffix}', root / ('voice.onnx' + suffix))
            voice = PiperVoice.load(root / 'voice.onnx')
        wav = root / 'speech.wav'
        with wave.open(str(wav), 'wb') as stream:
            voice.synthesize_wav(text, stream, syn_config=SynthesisConfig(length_scale=1.06))
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(wav), '-codec:a', 'libmp3lame',
                        '-b:a', '48k', str(out / 'pending.mp3')], check=True)
        (out / 'pending.mp3').replace(clip)

for clip in out.glob('*.mp3'):
    if clip.stem not in manifest.values():
        clip.unlink()
(out / 'index.json').write_text(json.dumps(manifest, ensure_ascii=False))
print(f'{len(manifest)} English narration clips ready.')
