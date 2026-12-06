"""python3 sheet.py out_dir first_line last_line [fraction]: one still per narration line, 3 columns."""
import json, os, subprocess, sys, glob, shutil
L = json.loads(open('data.js').read().split('=', 1)[1].rstrip(';\n'))
out, a, b = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); f = float(sys.argv[4]) if len(sys.argv) > 4 else .8
shutil.rmtree(out, ignore_errors=True)
times = [f"{L[n]['s'] + (L[n]['e'] - L[n]['s']) * f:.2f}" for n in range(a, b + 1)]
env = dict(os.environ, NODE_PATH=subprocess.check_output(['npm', 'root', '-g'], text=True).strip())
r = subprocess.run(['node', os.path.expanduser('~/.claude/skills/phad-katha/scripts/still.cjs'), 'scene.html', out, *times], capture_output=True, text=True, env=env)
errs = [l for l in (r.stdout + r.stderr).splitlines() if 'ERROR' in l or 'error' in l]
print('\n'.join(errs[:8]))
files = sorted(glob.glob(out + '/still_*.png'))
for i, p in enumerate(files): os.rename(p, f'{out}/n{i:03d}.png')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{out}/n%03d.png', '-vf', f'scale=640:-1,tile=3x{(len(files) + 2) // 3}:padding=6:color=black', '-frames:v', '1', f'{out}/sheet.png'], check=True)
print(len(files), 'stills')
