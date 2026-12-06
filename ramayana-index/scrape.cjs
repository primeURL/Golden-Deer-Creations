const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto(process.argv[2], { waitUntil: 'networkidle' });
  const out = await p.evaluate(async () => {
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    const tree = document.querySelector('[role=tree]');
    const lab = li => li.querySelector(':scope > .MuiTreeItem-content').innerText.split('\n').map(s => s.trim()).filter(Boolean);
    const res = [];
    for (const li0 of [...tree.children]) {
      const name = lab(li0)[0];
      let li = [...tree.children].find(x => lab(x)[0] === name);
      li.querySelector(':scope > .MuiTreeItem-content .MuiTreeItem-iconContainer').dispatchEvent(new MouseEvent('click', { bubbles: true }));
      await sleep(900); li = [...tree.children].find(x => lab(x)[0] === name);
      const kids = [...li.querySelectorAll('[role=group] .MuiTreeItem-label')].map(e => e.innerText.split('\n').map(s => s.trim()).filter(Boolean));
      res.push({ name, page: +lab(li)[1], children: kids.map(k => ({ title: k[0], page: +k[k.length - 1] })) });
    }
    return res;
  });
  require('fs').writeFileSync('tree.json', JSON.stringify(out, null, 1));
  console.log(out.map(s => s.name + ' ' + s.children.length).join('\n'));
  await b.close();
})();
