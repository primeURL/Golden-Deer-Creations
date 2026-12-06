"""join.py lines_dir out.wav [cold-open.json] : concatenate the line files with their pauses, -16 LUFS."""
import json, subprocess, sys
d, out = sys.argv[1], sys.argv[2]
L = json.load(open(sys.argv[3] if len(sys.argv) > 3 else 'cold-open.json'))
inp = []
for l in L:
    inp += ['-i', f"{d}/{l['id']}.wav"]
f = ''.join(f"[{i}:a]aresample=44100,apad=pad_dur={l['pause']}[a{i}];" for i, l in enumerate(L))
f += ''.join(f"[a{i}]" for i in range(len(L))) + f"concat=n={len(L)}:v=0:a=1,loudnorm=I=-16:TP=-1.5[o]"
subprocess.run(['ffmpeg', '-v', 'error', '-y', *inp, '-filter_complex', f, '-map', '[o]', '-ar', '44100', out], check=True)
for l in L:
    s = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f"{d}/{l['id']}.wav"], capture_output=True, text=True).stdout.strip()
    print(l['id'], f"{float(s):.1f}s")
s = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out], capture_output=True, text=True).stdout.strip()
print('total', f"{float(s):.1f}s")
