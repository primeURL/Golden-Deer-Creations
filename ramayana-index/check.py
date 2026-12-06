import re, json, glob
tree = {s['name']: s for s in json.load(open('tree.json'))}
kands = [('kand-1-bal.md','बालकाण्ड'),('kand-2-ayodhya.md','अयोध्याकाण्ड'),('kand-3-aranya.md','अरण्यकाण्ड'),
 ('kand-4-kishkindha.md','किष्किन्धाकाण्ड'),('kand-5-sundar.md','सुन्दरकाण्ड'),('kand-6-yuddh.md','युद्धकाण्ड'),('kand-7-uttar.md','उत्तरकाण्ड')]
eps = []; ok = True
for f, k in kands:
    txt = open(f).read(); n = len(tree[k]['children'])
    heads = re.findall(r'^### (E\d+[AB]?) · (.+?) · (?:sargas? ([\d-]+)(?: \+ prakshipt)?|prakshipt[^·]*) · p', txt, re.M)
    covered = []
    for e, t, r in heads:
        if r:
            a, b = (r.split('-') + [r])[:2]; rng = list(range(int(a), int(b) + 1)); covered += rng
        else: rng = []
        # every sarga line present
        for s in rng:
            if not re.search(rf'^- {s} \(p', txt, re.M): print('missing line', f, e, s); ok = False
        eps.append((e, t, k, r or 'prakshipt', len(rng)))
    miss = sorted(set(range(1, n + 1)) - set(covered)); dup = sorted({x for x in covered if covered.count(x) > 1})
    print(f'{k}: {n} sargas, {len(heads)} episodes, missing {miss}, duplicate {dup}')
    ok &= not miss and not dup
ids = [e[0] for e in eps]
nums = sorted({int(re.sub(r'\D', '', i)) for i in ids})
print('episodes', len(eps), 'numbering ok' if nums == list(range(1, len(nums) + 1)) and len(set(ids)) == len(ids) else ('BAD numbering', nums))
print('ALL OK' if ok else 'PROBLEMS')
json.dump([dict(id=e, title=t, kand=k, sargas=r, count=c) for e, t, k, r, c in eps], open('episodes.json', 'w'), ensure_ascii=False, indent=1)
