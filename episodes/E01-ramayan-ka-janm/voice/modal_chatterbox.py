"""Narration in the user's own voice with Chatterbox Multilingual (MIT) on Modal.
Run (profile with credits):  MODAL_PROFILE=learngcputkarsh2908 modal run modal_chatterbox.py --lines cold-open.json --out lines-chatterbox
Ephemeral app: nothing stays deployed. Model weights are cached in the volume "ramayana-voice-models".
Only clone voices you have permission for."""
import io
import json
import pathlib
import time

import modal

app = modal.App("ramayana-voice")
vol = modal.Volume.from_name("ramayana-voice-models", create_if_missing=True)
image = (
    modal.Image.debian_slim(python_version="3.11")
    .apt_install("ffmpeg", "libsndfile1")
    .pip_install("chatterbox-tts==0.1.7", "setuptools<81")
    .env({"HF_HOME": "/models/hf"})
)


@app.function(image=image, gpu="A10G", volumes={"/models": vol}, timeout=1200, scaledown_window=20)
def speak(lines: list[dict], ref: bytes, exaggeration: float, cfg_weight: float, temperature: float) -> dict:
    import inspect

    import soundfile as sf
    import torch
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS

    t0 = time.time()
    kw = {"t3_model": "v3"} if "t3_model" in inspect.signature(ChatterboxMultilingualTTS.from_pretrained).parameters else {}
    model = ChatterboxMultilingualTTS.from_pretrained(device="cuda", **kw)
    vol.commit()
    load_s = time.time() - t0
    pathlib.Path("/tmp/ref.wav").write_bytes(ref)
    out, t1 = [], time.time()
    for i, ln in enumerate(lines):
        torch.manual_seed(100 + i)
        wav = model.generate(ln["text"], language_id="hi", audio_prompt_path="/tmp/ref.wav",
                             exaggeration=exaggeration, cfg_weight=cfg_weight, temperature=temperature)
        buf = io.BytesIO()
        sf.write(buf, wav.squeeze().cpu().numpy(), model.sr, format="WAV")
        out.append(buf.getvalue())
    return {"wavs": out, "load_s": load_s, "gen_s": time.time() - t1, "model": kw.get("t3_model", "default")}


@app.local_entrypoint()
def main(lines: str = "cold-open.json", out: str = "lines-chatterbox",
         ref: str = "~/Desktop/utkarSh_voice.wav",
         exaggeration: float = 0.5, cfg_weight: float = 0.5, temperature: float = 0.8):
    L = json.load(open(lines))
    r = speak.remote(L, pathlib.Path(ref).expanduser().read_bytes(), exaggeration, cfg_weight, temperature)
    d = pathlib.Path(out)
    d.mkdir(exist_ok=True)
    for ln, b in zip(L, r["wavs"]):
        (d / f"{ln['id']}.wav").write_bytes(b)
    print(f"RESULT model={r['model']} load_s={r['load_s']:.0f} gen_s={r['gen_s']:.0f} lines={len(L)}")
