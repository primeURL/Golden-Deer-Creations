"""Narrate lines with ElevenLabs. Key is read from Golden_Deer_Creations/.env and never printed.
python3 eleven.py cold-open-eleven.json lines-eleven [voice_id] [line_id ...]   (line ids = redo only those)"""
import json, pathlib, re, subprocess, sys, urllib.request, urllib.error

SHARDUL = '6EphsklDopDQ6eRkwNHT'
root = pathlib.Path(__file__).resolve().parents[1]
KEY = re.search(r'^\s*(?:export\s+)?ELEVENLABS_API_KEY\s*=\s*["\']?([^"\'\s]+)', (root / '.env').read_text(encoding='utf-8-sig'), re.M).group(1)
L = json.load(open(sys.argv[1]))
out = pathlib.Path(sys.argv[2]); out.mkdir(exist_ok=True)
voice = sys.argv[3] if len(sys.argv) > 3 else SHARDUL
only = set(sys.argv[4:])
chars = 0
for l in L:
    if only and l['id'] not in only:
        continue
    body = json.dumps({'text': l['text'], 'model_id': 'eleven_v3', 'language_code': 'hi'}).encode()
    req = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{l.get("voice", voice)}?output_format=mp3_44100_128',
                                 data=body, headers={'xi-api-key': KEY, 'content-type': 'application/json'})
    try:
        audio = urllib.request.urlopen(req, timeout=180).read()
    except urllib.error.HTTPError as e:
        sys.exit(f"{l['id']} failed: HTTP {e.code} {e.read().decode()[:400]}")
    (out / f"{l['id']}.mp3").write_bytes(audio)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(out / f"{l['id']}.mp3"), str(out / f"{l['id']}.wav")], check=True)
    chars += len(l['text']); print('ok', l['id'])
print('characters sent:', chars)
