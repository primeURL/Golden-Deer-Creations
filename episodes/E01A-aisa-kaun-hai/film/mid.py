import json, os, subprocess, sys, glob, shutil
L = json.loads(open('data.js').read().split('=', 1)[1].rstrip(';\n'))
out = sys.argv[1]; pairs = [(int(a.split(':')[0]), float(a.split(':')[1])) for a in sys.argv[2:]]
shutil.rmtree(out, ignore_errors=True)
env = dict(os.environ, NODE_PATH=subprocess.check_output(['npm', 'root', '-g'], text=True).strip())
r = subprocess.run(['node', os.path.expanduser('~/.claude/skills/phad-katha/scripts/still.cjs'), 'scene.html', out] + [f"{L[n]['s'] + d:.2f}" for n, d in pairs], capture_output=True, text=True, env=env)
print('\n'.join([l for l in (r.stdout + r.stderr).splitlines() if 'rror' in l][:8]))
files = sorted(glob.glob(out + '/still_*.png'))
for i, p in enumerate(files): os.rename(p, f'{out}/n{i:03d}.png')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{out}/n%03d.png', '-vf', f'scale=640:-1,tile=3x{(len(files) + 2) // 3}:padding=6:color=black', '-frames:v', '1', f'{out}/sheet.png'], check=True)
