"""Narrate lines in the user's own cloned voice via IndicF5 on the user's Modal app (reel-gpu.indic_speak)."""
import json, sys, pathlib, modal
REF = pathlib.Path.home() / "Desktop/utkarSh_voice.wav"
REF_TEXT = "क्या आप जानते हैं कि यही मणि आगे चलकर उसके जीवन का सबसे बड़ा दुख बन गई? आज की कहानी उसी मणि से शुरू होती है।"
lines = json.load(open(sys.argv[1]))
fn = modal.Function.from_name("reel-gpu", "indic_speak")
ref = REF.read_bytes()
outs = fn.remote([{"text": l["text"], "ref_wav": ref, "ref_text": REF_TEXT} for l in lines])
out = pathlib.Path(sys.argv[2]); out.mkdir(exist_ok=True)
for l, b in zip(lines, outs):
    (out / f"{l['id']}.wav").write_bytes(b)
print("wrote", len(outs), "lines to", out)
